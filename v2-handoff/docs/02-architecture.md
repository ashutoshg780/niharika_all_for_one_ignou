# 02. Architecture

## System context

```mermaid
flowchart LR
    subgraph Clients
        AND[Android app Compose]
        IOS[iOS app SwiftUI later]
        WEB[Web admin React TS]
    end
    CP[Customer portal separate repo]
    AND & IOS & WEB -->|HTTPS JSON, OpenAPI| CF[Cloudflare Tunnel]
    CF --> API[Ktor API in Docker]
    API --> PG[(PostgreSQL 16)]
    API --> OBJ[(MinIO files)]
    API --> PUSH[FCM / APNs]
    CP -->|own service, read-only role| PGRO[(portal views)]
    PGRO --- PG
```

## Server (Ktor)
Layers: `routes` (HTTP, auth, validation) -> `services` (rules, workflow engine, permissions) -> `repositories` (SQL, tenant-aware) -> PostgreSQL.
- **Tenant resolution:** from the JWT claim `cid` only, never from client parameters. A request filter opens a transaction and sets `search_path` to `c_<id>, platform` (SET LOCAL).
- **Config service:** resolves effective config (platform default, company, brand, role) and returns it versioned.
- **Workflow engine:** statuses, transitions, role permissions as data (see 04).
- **Sync module:** change feed pull, idempotent push (see 07).
- **Jobs/background:** notifications, media post-processing, nightly backups trigger, tenant provisioning.
- **Modules** are Gradle subprojects, enabled per company by flags: `jobs`, `customers`, `spare_parts`, `billing`, `users_approvals`, `reports`, `payouts`, `attendance`, `notifications`, `statistics`, `archives`, `warranty`, `mail`.

## Mobile (Android first, iOS later)
```
:shared (KMP)
  domain/    models, use cases
  data/      SQLDelight DB, API client (Ktor client), repositories, sync engine, outbox
  mvi/       State, Intent, Effect base + feature stores
:androidApp  Compose UI, navigation, platform services (camera, mic, speech, push, WorkManager)
:iosApp      SwiftUI UI, platform services (later)
```
MVI per screen: `Intent` (user/system event) -> `Store` reduces to `State` -> UI renders; one-off `Effect` (navigate, toast). Stores read from SQLDelight `Flow`s, so the UI works offline; writes go to the DB and the outbox in one transaction.

## Web admin
React + TypeScript UI over the shared Kotlin module compiled to JS (API client, DTOs, validation), created with the KMP wizard Web target "Do not share UI (React)". `api-contract/openapi.yaml` stays the source of truth. Online only, no offline DB. Tables with server-side filter/sort/paging, saved views, keyboard shortcuts, print/PDF/CSV exports. Platform console routes are separate, visible to TGB admins only.

## Config-driven UI
`GET /config` returns: enabled modules, terminology overrides, statuses/transitions, custom field definitions, role permissions, dashboard layout, theme tokens, languages. Cached in SQLDelight for offline. Clients render dashboards and forms from this config; screens for specific modules ship in the app and are shown only if enabled.

## Cross-cutting
- i18n: `strings` keys, hi and en, server also returns bilingual labels for config entities.
- Observability: structured logs, request id, Prometheus metrics, health endpoints; crash reporting on clients (default: Firebase Crashlytics in the apps only, no personal data in reports).
- Audit: append-only `audit_log` per tenant for sensitive actions.
- Files: upload via API to MinIO, path `data/{companyId}/{entity}/{id}/...`, signed URL downloads, size/type limits, thumbnails.
- Time: store UTC `timestamptz`; display in company time zone (default Asia/Kolkata).

## Environments
`dev` (laptop/IDE + local Docker), `uat` (server 1002), `prod` (server 1002 initially, separate compose project and database). Config via env and Docker secrets, never committed.
