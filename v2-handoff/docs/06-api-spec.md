# 06. API specification (outline)

Source of truth will be `api-contract/openapi.yaml` (create in Phase 0); clients are generated from it. Base path `/api/v1`. JSON, UTF-8, camelCase. Times ISO-8601 UTC. IDs UUID. Auth: `Authorization: Bearer <access JWT>`.

## Conventions
- **Errors:** `{ "error": { "code": "JOB_INVALID_TRANSITION", "message": "...", "messageKey": "err.job.invalid_transition", "details": {} } }` with proper HTTP status (400, 401, 403, 404, 409, 422, 429).
- **Pagination:** `?limit=50&cursor=...`; response `{ items: [], nextCursor }`. Filters via query (`status`, `assignee`, `q`, `from`, `to`), sort `?sort=-createdAt`.
- **Idempotency:** mutating calls from clients accept `Idempotency-Key` (op id) or are only reachable via `/sync/push`.
- **Versioning:** `/api/v1`; additive changes only; deprecations announced in `Sunset` headers.
- **Rate limits:** per IP and per identity; stricter on auth endpoints.
- **Permissions:** each endpoint lists the required permission (server-enforced).

## Auth
| Method | Path | Purpose |
|---|---|---|
| GET | `/public/brand?code=NE-1024` (or resolved from the `Host` header) | **Unauthenticated, rate limited.** Returns only public brand fields: `{companyName, logoUrl, colours, defaultLang, langs, terminology}`. Same response shape and timing for unknown codes (404) to limit enumeration |
| POST | `/auth/login` | `{phone, password, companyCode|brandDomain, deviceId}` -> access + refresh |
| POST | `/auth/refresh` | rotate refresh token |
| POST | `/auth/logout` | revoke refresh token |
| POST | `/auth/register` | **Step 1.** `{companyCode or inviteToken, fullName, phone, email, password, requestedRoleKey, lang}` -> identity `pending` + user `draft`; returns a limited **onboarding token** |
| POST | `/auth/register/verify-email` | confirm the email code |
| GET | `/onboarding/requirements` | required document types for the requested role |
| POST | `/onboarding/documents` | **Step 2.** multipart upload `{typeKey}`; replace by uploading again |
| DELETE | `/onboarding/documents/{id}` | remove a document before submission |
| POST | `/onboarding/submit` | all required present -> user `submitted`; notifies verifiers (push + email) |
| GET | `/onboarding/status` | draft / submitted / changes requested / rejected (reason) / active |
| POST | `/auth/recovery/request`, `/auth/recovery/verify` | email code recovery |
| POST | `/auth/password/reset` | after verified recovery code or temporary password change |
| POST | `/users/{id}/reset-password` | Owner/Admin (`users.manage`): one-time temporary password, audited, email + push to user |
| POST | `/platform/companies/{id}/users/{uid}/reset-password` | master login only, MFA, audited, email + push to user |
| GET | `/me` | profile, roles, permissions, company, brand |
| PATCH | `/me` | profile, language, fcm token |

## Config
| GET | `/config` | effective config (modules, terminology, workflow, fields, layouts, theme, role permissions); ETag |
| PUT | `/config/...` | `config.edit`; validated, versioned |

## Jobs (`jobs`)
| Method | Path | Permission |
|---|---|---|
| GET | `/jobs` | `jobs.view.*` (scoped in SQL) |
| POST | `/jobs` | `jobs.create` |
| GET | `/jobs/{id}` | view |
| PATCH | `/jobs/{id}` | `jobs.edit` |
| POST | `/jobs/{id}/assign` | `jobs.edit` |
| POST | `/jobs/{id}/transitions/{key}` | `jobs.transition.{key}` |
| GET/POST | `/jobs/{id}/updates` | view / `jobs.update.add` |
| GET/POST | `/jobs/{id}/media` | multipart upload; signed download URLs |
| GET | `/jobs/counts` | dashboard counts by `counts_as` |
| GET | `/jobs/{id}/history` | status history |

## Customers, parts, billing
| `/customers` (GET, POST, GET/PATCH `/{id}`) | `customers.*` |
| `/parts` GET/POST/PATCH; `/parts/{id}/prices` GET/POST (history) | `parts.price.edit` |
| `/stock` GET levels; `/stock/movements` GET/POST adjustments | `parts.stock.*` |
| `/part-orders` GET/POST; `/part-orders/{id}/receive` POST; `/{id}/history` | `parts.order.*` |
| `/jobs/{id}/parts-used` GET/POST | `parts.used.record` |
| `/jobs/{id}/bill` GET/PUT; `/jobs/{id}/bill/export?format=pdf|xlsx` | `billing.*` |

## Admin
| `/users` GET (filter `status=submitted` for the verification queue) | `users.verify` |
| `/users/{id}/documents` GET; `/users/{id}/documents/{docId}/file` GET (signed URL, every view audited) | `users.verify` |
| `/users/{id}/documents/{docId}/review` POST `{decision: accept|reject, note}` | `users.verify` |
| `/users/{id}/approve` POST `{roleKey}`; `/users/{id}/request-changes` POST `{documents, note}`; `/users/{id}/reject` POST `{reason, resubmitAllowed}` | `users.approve` (not on your own account) |
| `/users/{id}/disable`, `/users/{id}/roles` | `users.manage` |
| `/platform/companies/{id}/users/{uid}/approve` (also `reject`, `request-changes`, documents) | TGB super admin, master console, MFA |
| `/reports/...`, `/statistics/...` | `reports.*` |
| `/attendance/start`, `/attendance/end`, `/attendance?from&to` | `attendance.*` |
| `/payouts` | `payouts.manage` |
| `/notifications` GET, `/notifications/{id}/read`, `/reminders` POST | `notifications.*` |

## Sync (mobile)
| GET | `/sync/pull?cursor=&tables=` | changes since cursor, see 07 |
| POST | `/sync/push` | batch of idempotent ops |
| POST | `/media/upload-url` | pre-signed upload for large media |

## Platform console (TGB admins only, separate JWT audience)
`/platform/companies` (CRUD, suspend), `/platform/companies/{id}/brand`, `/platform/companies/{id}/modules`, `/platform/companies/{id}/provision`, `/platform/health`, `/platform/audit`.

## Health
`GET /health/live`, `GET /health/ready` (db check), `GET /metrics` (internal network only).
