# 16. Repo structure and conventions

## Monorepo (staff platform)
```
tgb-platform/
  CLAUDE.md
  docs/                     this documentation
  api-contract/             openapi.yaml (source of truth) + generated client configs
  server/                   Ktor app (Gradle modules per feature)
    core/ auth/ tenancy/ config/ workflow/ sync/ jobs/ parts/ billing/ ...
    migrations/platform/    Flyway SQL
    migrations/tenant/      Flyway SQL, run per company schema
  shared/                   KMP data layer: domain, data (SQLDelight, API client, sync), mvi
  androidApp/               Jetpack Compose app
  iosApp/                   SwiftUI app (later)
  webApp/                   React + TypeScript UI over :shared (KMP wizard Web target, no shared UI); incl. platform console routes
  infra/                    docker-compose files, cloudflared config, backup scripts, runbooks
```
Customer portal: **separate repository** (see 12).

## Conventions
- Kotlin: official style, ktlint + detekt. Packages by feature, not by layer, inside modules. Sealed types for Intent/State/Effect. No Android imports in `shared/domain`.
- MVI: one `State` data class per screen, immutable; reducers pure; side effects in effect handlers; unidirectional flow.
- TypeScript: strict mode, ESLint + Prettier, generated API client, no `any` for API data.
- SQL: Flyway versioned (`V<n>__desc.sql`), never edit applied migrations, expand-then-contract, tenant migrations must be idempotent across schemas.
- API: change `openapi.yaml` first, regenerate, then implement. Additive changes only within `v1`.
- Naming: English identifiers; user-facing text only via string keys (hi/en). Avoid v1's underscored class names.
- Errors: typed error codes + message keys, never leak internals.
- Git: trunk-based with short branches, conventional commits, PR review, CI required. No secrets, no `google-services`-style configs, no binary dumps in git.
- Config: environment variables / Docker secrets; `.env.example` committed without values.
- Logging: structured JSON with request id and company id; never PII or secrets.
- Time: UTC in DB and API, localised at display. Money: `numeric`/decimal, never float.
- Docs: update the relevant file in `docs/` in the same PR as the code; record new decisions as ADRs in `01-decisions.md`.
