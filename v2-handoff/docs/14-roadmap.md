# 14. Roadmap (phases, size = relative effort S/M/L)

Dependencies flow downward. Each phase ends with a demo and updated docs.

## Phase 0: Foundations and spikes (M)
- Monorepo, CI, Docker stack on `tgb-server-1002` (Postgres 16, Ktor skeleton, MinIO, cloudflared), Flyway platform + tenant migration sets, `api-contract/openapi.yaml`.
- Tenant provisioning script; cross-tenant leak test harness.
- **Spikes (decide, then record in 01):**
  1. Sync prototype: SQLDelight + outbox + pull/push against Ktor, with airplane-mode scenarios.
  2. Web admin skeleton in React/TypeScript with generated client; Hindi input and large-table check.
  3. Exposed vs jOOQ.
  4. Hindi voice input quality on target phones; image compression and upload resume.
  5. Home-server load test (Postgres + Ktor on the 2-core node) and tunnel latency.

## Phase 1: Platform core (L)
Auth (Argon2id, JWT, refresh, email-code recovery, admin reset, MFA for master login), identities/memberships, onboarding flow (create account, upload documents, verification and approval by Admin/Owner or TGB super admin), roles and permissions, config service, workflow engine, counters, audit log, platform console basics (create company/brand, toggle modules), i18n plumbing. **Exit:** a company can be created, an Owner invited, users approved, config fetched by a client.

## Phase 2: Jobs (L)
Android: job list/detail/create/edit, transitions, assignment, updates with photos/voice, media queue, offline sync, dashboard counts. Web admin: job tables, edit, assign, history. Notifications (push). **Exit:** a field engineer completes a job offline end to end.

## Phase 3: Spare parts and billing (L)
Parts, prices with history, stock ledger, orders and receiving, parts used per job, final parts list, detailed bill, export (PDF/XLSX), tax/GST handling once specified. **Exit:** stock stays correct under concurrent offline use.

## Phase 4: Admin modules (M)
Customers, reports and statistics, payouts, attendance/start-end day, archives, warranty views, reminders/mail. Each is built as part of the user, ticket or stock lifecycle (10), using the defaults in 17.

## Phase 5: White-label and multi-company hardening (M)
Brand theming and terminology, per-brand modules/layouts, second company onboarding without code changes, company suspension, usage stats, backup/restore drills, security review, load test.

## Phase 6: Customer portal (M, separate repo)
Views, code-based login, status lookup, deployment, abuse protection.

## Phase 7: iOS (L)
SwiftUI over the shared KMP data layer, push (APNs), background tasks, store release.

## Phase 8: Optional
Desktop client (only if requested), face attendance (needs hardware/AVX check), WhatsApp Business API, analytics, PowerSync swap for downloads if justified.

## Release approach
UAT on server 1002 from Phase 1. First real tenant (Niharika) pilots after Phase 2 with a small group; production after Phase 3 and a restore drill. Version the API and app; keep migrations backward compatible.
