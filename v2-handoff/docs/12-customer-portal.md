# 12. Customer portal (separate project)

A company's **end customers** check the status of their own jobs. It is a **completely separate** project from the staff platform: separate repo, build, deployment and backend service. Public site is React Native (web) as decided. No shared code, tokens or API with the staff apps.

## Data access
- Shares the **same PostgreSQL data** but only through read-only **views** in each tenant's `portal` schema (see 05) using the DB role `portal_ro`.
- The portal service never gets write access and never queries base tables.
- Views expose only: job code, customer name, status label, dates, perhaps public notes. **Never** costs, part prices, engineer names/phones, internal notes, other customers.
- Tenant provisioning creates/updates the `portal` views and grants. Changing a base table must keep views compatible (tested in CI).

## Tenant routing
Brand domain or path -> company id (read from `platform.brands`). The portal resolves the tenant server-side and sets `search_path` to that tenant's `portal` schema only.

## Authentication
Default: job/complaint code + the customer phone number on the job, short-lived portal session token, rate limits per phone/IP/job, no passwords. An SMS or WhatsApp OTP provider can be plugged in per company if that company pays for one.

## Capabilities (initial)
- Look up my jobs, see status and expected completion, see simple timeline (status changes).
- Optional later: notifications (WhatsApp/SMS) when status changes, feedback/rating (needs a write path: separate narrow table + API, decided later).

## Deployment
Own container(s) and compose project; exposure through Cloudflare (WAF and rate limiting on). Because public traffic is riskiest, consider moving only the portal to a rented server with a read replica when volume grows.

## Brand
Uses the brand's name, logo and language settings from `web/<companyId>/` assets and `platform.brands`. Visual design is up to the portal implementer.

## Out of scope here
The portal's own repo structure, UI and design. Create a fresh `CLAUDE.md` and docs there; reuse only the view contracts from this file and 05.
