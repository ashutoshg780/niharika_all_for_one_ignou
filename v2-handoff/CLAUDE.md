# CLAUDE.md

Project: **TGB Multi-Platform Management (TGB MPM)**, first tenant/brand **Niharika All For One 2.0**. Multi-company, white-label business management platform owned by TGB. Staff-only apps; end customers use a separate portal project.

**Status:** pre-code. Everything is specified in `docs/`; nothing is implemented yet. Read `docs/README.md`, then `00`, `01`, `02` before writing code. Screen designs: `design/README.md`.

## Settled decisions (do not re-debate; see docs/01-decisions.md)
- Native UI per platform, shared KMP **data layer** only: Android = Jetpack Compose (first), Web admin = React UI over the shared Kotlin logic compiled to JS, in the `webApp` Gradle module (second, online-only), iOS = SwiftUI (third), desktop optional/later. No Compose Multiplatform UI.
- Client architecture: **MVI** (State, Intent, Effect) in shared Kotlin.
- Backend: **Kotlin + Ktor**, PostgreSQL 16, Flyway, Docker, on TGB home servers (Debian 13). API exposed via Cloudflare Tunnel.
- Tenancy: `platform` schema + **schema per company** (`c_<shortid>`); files `data/{companyId}/`, brand assets `web/{companyId}/` (UUIDs, not names).
- Customisation by **configuration** (workflow, roles/permissions, custom fields, layouts, terminology, modules), never per-customer forks.
- Offline (mobile only): **SQLDelight + own outbox sync**, server-authoritative stock via movement ledger. No CRDT. PowerSync only as a possible later swap for downloads.
- Start clean: no Firestore data migration.
- Hindi and English from day one.
- Customer portal (React Native) is a separate repo/service reading **read-only views**.

## Hard rules
1. **UI/UX and visual design are the owner's call.** The approved screens are in `design/` (Android, iOS, web, light and dark; generator in `design/src`) and described in `docs/11`, `18` to `24`. Follow them: ivory, ink and brass style, floating bottom bar, Hindi first with English. Do not invent layouts, colours or navigation that are not drawn; ask. Keep UI replaceable.
2. Tenant id comes from the JWT only, never from request parameters. Every endpoint is permission-checked on the server. Add/maintain cross-tenant leak tests.
3. No plaintext passwords or secrets anywhere (code, logs, git, docs). Argon2id for passwords.
4. API-first: change `api-contract/openapi.yaml`, regenerate clients, then implement.
5. Flyway migrations only; never edit applied ones; expand-then-contract.
6. All user-facing strings via keys (hi + en). Money is `numeric`/decimal. Times UTC.
7. Write mutations idempotent (client-generated UUIDs, `op_id`).
8. Update the relevant `docs/` file in the same change as the code; record new decisions as ADRs.
9. Features and role rules come from `docs/v1-reference/` (approved). The v1 stub items (approvals, customer list, reports, payouts, attendance, start/end day, statistics, archives, warranty, mail) are **features inside the user, ticket and stock lifecycles**: see `docs/10-feature-lifecycles.md`. Items marked "to confirm" use the defaults in `docs/17-decisions-log-and-defaults.md`; personal details (GST, legal, commercial) are handled by the owner outside the product.
10. Bills are issued in the company's name on its letterhead as server-generated PDF; tax is an optional per-company setting.

## Where things go
See `docs/16-repo-structure-and-conventions.md` for the monorepo layout (`server/`, `shared/`, `androidApp/`, `iosApp/`, `webApp/`, `api-contract/`, `infra/`).

## Commands
Not defined yet (no code). Phase 0 creates them; add them here when they exist (Gradle build/test, Flyway migrate, `docker compose up`, web `npm run dev/test`).

## Infrastructure
Servers and services: `docs/infra/TGBServerServices.md` (access over Tailscale only; no secrets stored there). `tgb-server-1002` is the main Docker node; `tgb-server-1001` has no Docker and is the backup target.

## First tasks (Phase 0, see docs/14-roadmap.md)
1. Create the monorepo, CI, `api-contract/`, and the Docker stack (Postgres 16, Ktor skeleton, MinIO, cloudflared) on server 1002.
2. Flyway platform and tenant migration sets from `docs/05-database-schema.md`; tenant provisioning script; cross-tenant test harness.
3. Spikes: SQLDelight outbox sync prototype, web admin skeleton with generated client + Hindi input check, Exposed vs jOOQ, Hindi voice quality, home-server load test. Record outcomes as ADRs.
4. Nothing is open. Use the defaults in `docs/17-decisions-log-and-defaults.md`; if a case is not covered, state the assumption, make it configurable, and record it there.

## Working style
Ask before assuming on product behaviour; state assumptions; keep changes small and tested; report what was verified and what was not.
