# 07. Offline and sync design (mobile)

Scope: Android (then iOS). Web is online-only. Stack: SQLDelight (SQLite) + own outbox sync + Ktor client, in the shared KMP module.

## Principles
1. The UI reads **only** from the local DB (Flows). Network never blocks the screen.
2. Every write goes to the local DB **and** the outbox in one transaction.
3. The server is authoritative; clients converge on the server's version.
4. All pushed operations are idempotent (client-generated UUID op ids and entity ids).
5. Prefer append-only records over updates (job updates, stock movements, media).

## Local DB
Mirrors the syncable tables of the tenant schema (subset visible to the user), plus:
```
sync_state(table_name pk, cursor bigint)
outbox(op_id pk, seq autoinc, entity, entity_id, kind, payload json, base_version, created_at, attempts, last_error, state)  -- pending|sending|done|failed
media_queue(id pk, local_path, job_id, update_id, kind, state, attempts, remote_path)
config_cache(version, json)
```
Encrypted at rest where possible (SQLCipher or OS file protection); wiped on logout.

## Pull (server to device)
- Every syncable row has `version bigint` from the tenant `change_seq` and `deleted_at`.
- `GET /sync/pull?cursor=<lastVersion>&limit=500` returns rows with `version > cursor` that the user may see (scope applied in SQL: assigned jobs, own updates, stock, config), grouped by table, plus tombstones and `nextCursor`, `hasMore`.
- Client applies in a transaction, advances cursor. Repeats until `hasMore=false`. Triggered at start, on push success, on FCM silent push, and periodically.
- Scope changes (job reassigned away): server emits tombstone/"unscoped" so the client deletes the local copy.

## Push (device to server)
```json
POST /sync/push
{ "deviceId": "...", "ops": [
  {"opId":"uuid","entity":"job_update","kind":"create","entityId":"uuid","payload":{...}},
  {"opId":"uuid","entity":"job","kind":"transition","entityId":"uuid","payload":{"key":"complete"},"baseVersion":42},
  {"opId":"uuid","entity":"stock_movement","kind":"create","entityId":"uuid","payload":{"partId":"...","qty":-2,"reason":"job_used","jobId":"..."}} ]}
```
- Server applies ops **in order**, each in its own savepoint; records `op_log(op_id)`; a repeated `opId` returns the stored result (idempotent).
- Response per op: `applied | duplicate | rejected(code, message) | conflict(serverRow)`.
- Client marks `done`, removes, or surfaces `rejected` to the user with a clear action.
- Backoff with jitter; WorkManager (Android) / BGTaskScheduler (iOS) for background; runs when network returns.

## Conflict rules
| Data | Rule |
|---|---|
| `job_updates`, `job_media`, `stock_movements`, `job_parts_used` | append-only, never conflict |
| Job fields edited by admin | last-write-wins per field; server returns the winner; `baseVersion` mismatch on a **transition** returns `conflict` (e.g. someone already ended the job) |
| Transitions | validated against **current** server status; illegal now -> `rejected` with reason |
| Stock | quantity never sent; only movements. On-hand = sum on server |
| Assignments | server decides; client changes are requests |
| Config | read-only on device |

## Media
Photos and audio saved to app storage, row in `media_queue`. Upload in background with resume (chunk or pre-signed URL), then a `job_media` create op references the remote path. Compress images (max ~1600 px, JPEG ~80%) before queueing. Show per-item upload state.

## UX contract
- Persistent small indicator: online, offline, syncing, N pending, error.
- Save always succeeds locally and says "saved, will sync".
- Items not yet synced are marked (clock icon). Failed ops get a review screen.
- Dashboard counts computed locally from synced jobs and labelled with "last synced" time.

## Why not PowerSync / CRDT now
See ADR-6. Keep write endpoints (`/sync/push`) idempotent so the **download** side can be swapped for PowerSync later without changing writes.

## Testing
Property/scenario tests: duplicate push, reordered ops, offline for days, reassign while offline, two devices same user, server restart mid-push, clock skew (never trust device time for ordering; server `version` orders).
