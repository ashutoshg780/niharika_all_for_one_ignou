# TGB Multi-Platform Management (TGB MPM)

Multi-company, white-label business management platform owned by TGB. First tenant and brand: **Niharika All For One 2.0** (Niharika Enterprises). Covers service tickets (jobs), spare-parts stock and orders, billing, and the user/role lifecycle, with Hindi and English support and offline mobile use.

**Status:** pre-code. The design is complete in [`docs/`](docs/README.md); implementation starts at Phase 0 in [`docs/14-roadmap.md`](docs/14-roadmap.md).

## Stack (decided)
| Layer | Choice |
|---|---|
| Backend | Kotlin + Ktor, PostgreSQL 16, Flyway, Docker |
| Tenancy | `platform` schema + one schema per company |
| Android | Jetpack Compose over a shared KMP data layer (SQLDelight + outbox sync), MVI |
| Web admin | React UI over shared Kotlin logic (Kotlin/JS), online-only, includes the TGB tenant console |
| iOS | SwiftUI over the shared KMP data layer (later) |
| Customer portal | Separate repository, read-only views |
| Hosting | TGB home servers, Cloudflare Tunnel, Tailscale for admin |

## Where to start
1. [`CLAUDE.md`](CLAUDE.md): rules and settled decisions for AI-assisted work.
2. [`docs/README.md`](docs/README.md): index of all documentation.
3. [`docs/01-decisions.md`](docs/01-decisions.md) and [`docs/02-architecture.md`](docs/02-architecture.md).

## Repository layout (planned)
```
server/        Ktor API
shared/        KMP data layer
androidApp/    Android app
iosApp/        iOS app (later)
webApp/        React UI over shared Kotlin (Kotlin/JS)
api-contract/  OpenAPI contract
infra/         Docker, tunnel, backup scripts
docs/          Documentation
```

## Notes
- UI/UX design is not specified in the docs; it is decided by the implementer.
- No secrets, keys or `.env` files in git.
- Private repository, all rights reserved.
