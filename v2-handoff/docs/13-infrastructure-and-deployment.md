# 13. Infrastructure and deployment

Hardware, OS and existing services are in `infra/TGBServerServices.md` (two Debian 13 home servers, Tailscale, Cockpit, Caddy, Portainer, Docker on 1002 only). Summary:
- `tgb-server-1002` (8 GB, 2 cores, Docker): main node. LAN `192.168.1.201`.
- `tgb-server-1001` (3.8 GB, no Docker): light services and backup target. LAN `192.168.1.200`.
- Dynamic public IP, no port forwarding, ISP router locked. Admin access over Tailscale only.

## Target topology
```mermaid
flowchart LR
    DEV[Staff apps / web admin] -->|HTTPS| CF[Cloudflare edge + WAF]
    CF -->|Cloudflare Tunnel| CD[cloudflared on 1002]
    CD --> API[ktor-api]
    API --> PG[(postgres:16)]
    API --> MINIO[(minio)]
    PORTAL[portal service] --> PG
    PG -->|nightly dump| BK[backup job]
    BK --> L1001[(laptop 1001 restic repo)]
    BK --> OFF[(off-site object storage)]
    ADM[Admin over Tailscale] --> Cockpit & Portainer
```

## Server roles
- **1002 (processing):** Postgres, Ktor API (sync, workflow, files), MinIO, cloudflared, portal later.
- **1001 (hosting + backup):** light services only: static hosting of the web admin build and brand assets (via Caddy), backup repository, monitoring. It has 3.8 GB RAM and no Docker, so no database or API there. Optional later: a native PostgreSQL read replica on 1001 as warm standby.

## Compose projects (on 1002, under `/opt/tgb-stack/`)
Separate projects for `uat` and `prod` with separate databases and volumes.
Services: `postgres` (16), `ktor-api`, `minio`, `cloudflared`, `backup`, later `portal`. Existing Caddy remains for private Tailscale names.

Indicative memory budget on 8 GB: Postgres ~1.5 GB (`shared_buffers` ~512 MB), Ktor ~512 MB heap cap (`-Xmx384m`), MinIO ~300 MB, cloudflared ~50 MB, OS and Docker/Portainer ~1 GB, headroom for UAT and the portal. Verify with load tests; the CPUs are old 2-core Pentiums (AVX not verified: matters for any future ML/face service).

## Exposure
- Cloudflare Tunnel publishes only the API hostname(s) (e.g. `api.<tgb-domain>`). No inbound ports opened.
- Keep Tailscale for admin tools; do not expose Cockpit/Portainer publicly.
- Public hostnames per environment: `api-uat`, `api`. Brand domains map to the same API via host header, resolved in `platform.brands`.
- Check Tailscale plan user limits; staff should not need Tailscale.

## Domains (decided)
| Case | Website (admin + public page) | API |
|---|---|---|
| Now (Niharika, on TGB domain) | `niharika.tgbagupta.com` | `api-niharika.tgbagupta.com` |
| New client, no domain yet | `<client>.tgbagupta.com` | `api-<client>.tgbagupta.com` |
| Client with their own domain | `workspace.<clientdomain>` | `api.<clientdomain>` |

- Each hostname is stored in `platform.brands.domain` (and an `api_domain` column); the API resolves the brand/company from the request host.
- Existing records on `tgbagupta.com` (`admin.`, `app.`, `uat.`, `*.server.1001`, `*.server.1002`) must not be shadowed. Explicit records win over a wildcard.
- A client's own domain only works through the tunnel if the domain (or the two hostnames) is served by TGB's Cloudflare account, for example the client delegates DNS or uses Cloudflare custom hostnames (verify current plan limits). A plain CNAME to a tunnel from an unrelated account does not work reliably.
- Keep the **customer portal on its own hostname** (not the admin hostname) so its cookies, CORS and failures stay isolated from staff sessions (see 12).
- Staff reach the system through the Cloudflare Tunnel; Tailscale is for admin tools only.

## Backups and recovery
| What | How | Frequency | Where |
|---|---|---|---|
| PostgreSQL, **daily** | `pg_dump -Fc` per database (and per tenant schema for fast single-tenant restore) | nightly, keep 14 | 1001 |
| PostgreSQL, **monthly full** (owner's existing 30-day routine) | full dump archived and copied to a second physical place (USB disk or encrypted cloud) | every 30 days, keep 12 | 1001 + second place |
| Files (MinIO) | `restic` / `mc mirror` | nightly | 1001 |
- A **30-day-only** backup means up to 30 days of data can be lost. With real customers this is too long, so daily dumps are added and the monthly full backup is kept as the long-term archive. WAL archiving can reduce loss to minutes later.
- Everything on 1001/1002 sits in one building. At least the monthly copy must live somewhere else.
| Config/secrets | encrypted copy | on change | off-site |
- Encrypt with restic; keep keys separately. Retention e.g. 7 daily, 4 weekly, 6 monthly.
- **Restore drills** monthly into a scratch database; record RTO/RPO. A backup not restored is not a backup.

## Reliability risks (accepted, with mitigations)
Single machine, home power and one ISP. Mitigate: UPS, disk health monitoring (SMART), uptime monitoring from outside (e.g. an external ping), alerting to phone, documented move-to-VPS runbook (Docker makes this a compose copy plus restore). Do not promise SLAs to customers until a hosting decision is made.

## CI/CD
- Repo CI (GitHub Actions or self-hosted runner): build, test, lint, migration check, Docker image build, push to a registry (GHCR or a local one).
- Deploy: `docker compose pull && docker compose up -d` via SSH over Tailscale or Portainer webhook; Flyway migrations run on start (platform once, then each tenant schema), with a pre-deploy backup.
- Blue/green not required initially; keep migrations backward compatible (expand, then contract).
- Android: signed APK/AAB via CI; distribute through Firebase App Distribution, Play internal track or direct download.

## Monitoring
Health endpoints, Prometheus + Grafana (light) or Uptime Kuma, Postgres stats, disk and memory alerts, log rotation.

## Secrets
Not in git. Docker secrets / `.env` files with restricted permissions on the server. Rotation checklist in the runbook.
