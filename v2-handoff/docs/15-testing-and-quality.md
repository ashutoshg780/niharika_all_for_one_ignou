# 15. Testing and quality

| Level | What | Tools (proposed) |
|---|---|---|
| Unit (server) | workflow engine, permission evaluation, config resolution, ID generation, sync conflict rules | JUnit 5, Kotest |
| Integration (server) | routes + real PostgreSQL | Testcontainers (Postgres 16), Ktor test host |
| **Tenant isolation** | for every endpoint: user of company A can never read/write company B (ids, files, sync, search); schema switching leak tests; portal role cannot read base tables | automated suite run in CI on every change |
| Migration | apply platform + tenant migrations to a fresh and an upgraded schema; rollback plan | Flyway + CI |
| Contract | OpenAPI validated; generated clients compile; backward compatibility check | openapi-diff |
| Shared KMP | sync engine, outbox, repositories with in-memory SQLDelight | kotlin.test, Turbine |
| Sync scenarios | duplicate push, reorder, offline days, reassign while offline, two devices, crash mid-push, clock skew | scenario suite against a real server |
| Android | UI flows per role, offline, Hindi/English, font scale | Compose UI tests, instrumented tests on an emulator and a real low-end phone |
| Web | role flows, large tables, Hindi input, exports | Playwright |
| Security | auth abuse, token reuse, IDOR, rate limits, dependency scan, secrets scan | OWASP ZAP baseline, gitleaks, Dependabot |
| Performance | list endpoints with 100k jobs per tenant; sync pull with large cursors; home-server limits | k6 |
| Backup/restore | monthly restore drill with checksum of row counts | scripted |

## Role test matrix
Generate from the template permissions (04): for each role x endpoint, assert allow/deny. Include the v1 regression cases: Super Admin (now `tgb_*`) reaches the right console; engineers see only assigned jobs of their type; completion no longer loses assignment history.

## Quality gates (CI)
Build, unit + integration tests, tenant isolation suite, migration check, lint (ktlint/detekt, ESLint), dependency and secret scans, OpenAPI diff. No merge on red.

## Definition of done
Feature spec referenced, permissions defined, Hindi/English strings added, offline behaviour defined (if mobile), audit events added, docs updated, tests added.
