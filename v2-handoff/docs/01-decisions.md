# 01. Architecture decision records

Status: **Accepted** unless noted. Date: Nov 2026.

## ADR-1 UI approach: KMP shared data layer, native UI per platform
- Context: CMP draws its own UI on iOS/web (not native widgets). Web (Wasm) is **Beta** through the 1.13 cycle, stable expected 2027 at the earliest. Owner dislikes CMP UI on iOS/web.
- Decision: Shared Kotlin Multiplatform module for mobile **data layer** (SQLDelight, sync, API client, MVI state holders, validation). UI is native: Jetpack Compose (Android), SwiftUI (iOS, later), React/TypeScript over the shared Kotlin logic compiled to JS (web, online-only; Kotlin/JS, not Wasm).
- Consequences: three UIs, one set of functional specs. Business rules live on the server so clients stay thin. API needs an OpenAPI contract.
- Rejected: KMP + CMP everywhere (Beta web, non-native iOS feel); CMP on mobile only.

## ADR-2 Platform order
Android, then web admin, then iOS, desktop optional. Internal staff only.

## ADR-3 Backend: Kotlin + Ktor on PostgreSQL 16, Docker
Options considered: Ktor, Spring Boot (Kotlin), Node/NestJS, Go. Ktor chosen for light memory on the 2-core home server, Kotlin shared with the mobile data layer (DTOs/validation via KMP), Docker-friendly. Flyway migrations, HikariCP, Exposed or jOOQ for queries (decide in spike). Client architecture is MVI; the backend is layered (route, service, repository). **Confirmed by owner:** Ktor, which serves the web admin as well as mobile: web is just another client of the same REST API (CORS, static hosting of the React build, WebSocket/SSE all supported). Maintained by the owner.

## ADR-4 Tenancy: platform schema + schema per company
- `platform` schema: companies, brands, modules, licences, identities, TGB admins.
- One schema per company `c_<shortid>` for operational data.
- Files: `data/{companyId}/...` ; brand assets: `web/{companyId}/...` (UUID, never the name).
- Rejected: shared tables with `company_id` (leak risk, fewer isolation guarantees); DB per company (ops cost). A large customer can be moved to its own database later.

## ADR-5 Customisation by configuration, not forks
Four levels: theme, configuration (workflow, roles, custom fields, layouts), modules, brand-specific modules. See 03 and 04. No per-customer branches.

## ADR-6 Offline: SQLDelight + own outbox sync (mobile only)
- SQLDelight over Room KMP: SQL-first, no package migration (Room 3.0 changes packages and is alpha, Room 2.x is maintenance).
- Own outbox sync over PowerSync: fits schema-per-company, no extra services on weak hardware. PowerSync SDK is stable 1.x now, so keep the write API idempotent to allow swapping the **download** side later; revisit if tenancy moves to shared tables and the FSL licence is acceptable.
- No CRDT. Stock is server-authoritative via movement ledger.
- Web is online-only.

## ADR-7 Customer portal is a separate project
Separate repo, own backend service, read-only DB role on views, code-based login. No shared code or tokens with staff apps. See 12.

## ADR-8 Languages
Hindi and English from day one. All strings externalised. Devanagari-capable fonts. Hindi voice input.

## ADR-9 Hosting
TGB home servers (Debian 13, Docker on `tgb-server-1002`, Tailscale for admin). Public API exposed through Cloudflare Tunnel, no port forwarding. Backups to laptop plus off-site. Docker keeps a later move to a rented server easy. See 13.

## ADR-10 Auth
Own auth service: Argon2id password hashes, short-lived JWT access tokens + rotating refresh tokens, email-code and admin-assisted password recovery (no SMS for staff). No plaintext passwords (v1 flaw). See 08.

## Superseded or rejected
Firebase backend, Firestore data migration, Compose Multiplatform for iOS/web, PowerSync now, CRDT/Couchbase.
