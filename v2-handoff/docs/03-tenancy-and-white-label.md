# 03. Tenancy, brands and modules

## Hierarchy
```
TGB (platform)
 └─ Company (tenant)  -- own schema c_<id>, own files data/<id>/
     └─ Brand(s)      -- white-label identity, web/<id>/ assets
         └─ Users with roles
```
A company has at least one brand. A brand can be shared by several companies only if TGB resells it (rare; model supports `brand.company_id` as owner).

## How a screen shows the company's own logo
- **Splash is always TGB MPM** (the platform). Every screen after it carries the company's logo and name.
- **Where the logo comes from:** the company's brand record (`platform.brands`: name, `logo_path` under `web/{companyId}/`, colours, languages). It is uploaded by TGB in the master console (or by the company owner in settings) and served as a public brand asset.
- **How the app finds it before login:**
  1. *Generic app (Play Store / App Store)*: the first screen after the splash is **Find your company**. The user types the company code; the app calls `GET /public/brand?code=...`, shows the company name and logo ("Company found"), then applies that brand to all following screens. The code and brand are saved on the device, so the next launch skips this screen and goes splash, then the company-branded login.
  2. *Company web address* (`<client>.tgbagupta.com` or `workspace.<clientdomain>`): the host identifies the company, so there is no company-code screen; the brand loads from the host.
  3. *White-label app build*: the company is fixed in the build, so the brand is bundled and also refreshed from the API.
- Sign-up therefore has no company-code step: the company is already known.
- The brand response is cached on the device so offline launches still show the logo.

## Isolation layers
| Layer | Mechanism |
|---|---|
| Database | schema per company; app role has no cross-schema queries except `platform`; `SET LOCAL search_path` per transaction |
| Auth | JWT carries `cid` (company id), `uid`, `roles`; tenant never taken from request params |
| Files | `data/{companyId}/...`, signed URLs, per-company path checked against `cid` |
| Brand assets | `web/{companyId}/...` public read-only assets (logo, theme json, manifest) |
| Portal | separate service and DB role on views only |
| Tests | automated cross-tenant leak tests (see 15) |

## Provisioning a company (idempotent script)
1. Insert `platform.companies` (uuid id, short id, status).
2. `CREATE SCHEMA c_<shortid>`; run Flyway tenant migrations into it (`tenant` migration set).
3. Seed defaults from a **template** (e.g. "Service Business"): roles, statuses, transitions, counters, dashboard layout.
4. Create brand row + assets folder `web/<id>/`, files folder `data/<id>/`.
5. Enable modules; create the first Owner identity and send invite.
6. Create portal views (`portal` schema inside tenant) and grant read role.
Tenant migrations run for every schema on deploy, tracked per schema (`flyway_schema_history` in each).

## Brand configuration (white-label)
| Item | Examples |
|---|---|
| Identity | display name, short name, logo (light/dark), app icon, splash |
| Theme tokens | primary, accent, surface, status colours, corner radius, font family |
| Domain | `app.<brand>.com`, customer portal domain, e-mail sender |
| Language | default and allowed (hi, en) |
| Mail sender | sender address and display name (default `noreply@tgbagupta.com`; own domain e.g. `noreply@niharikaenterprises.com` once DNS records are verified), reply-to, per-brand mail provider override |
| Terminology | rename entities: Job -> Complaint / Ticket, Engineer -> Technician |
| Modules | which are on, plus brand-specific modules |
| Workflow | statuses, transitions, required fields per transition |
| Screens | dashboard layout per role (cards, buttons, order), form layouts, list columns |
| Custom fields | extra fields on jobs, customers, parts |

## Customisation levels
1. **Theme and brand**: data only.
2. **Configuration**: workflows, roles/permissions, custom fields, layouts, terminology: data, edited in the web admin settings, versioned, takes effect without a release.
3. **Modules**: catalogue entries toggled per company/brand by TGB.
4. **Brand-specific modules**: extra code in the same repo behind a module flag (e.g. `brand_acme_inspection`). Never a fork.

## Module catalogue (initial)
| Key | Contents | v1 equivalent |
|---|---|---|
| `core` | auth, users, roles, config, profile | Sign in/up, Profile |
| `jobs` | create/list/status/edit/update/media | Job screens |
| `customers` | customer list/detail | Customer_List (stub) |
| `spare_parts` | stock, prices, orders, used | Spare_Parts_* |
| `billing` | parts bill, detailed bill, export | Detailed_Bill |
| `users_approvals` | approve new IDs | Approvals (stub) |
| `reports` | generate report, statistics | Report (stub), Statistics |
| `payouts` | payouts bookkeeping | Payouts (stub) |
| `attendance` | start/end day, attendance | Attendance (stub) |
| `notifications` | push, reminders, WhatsApp templates | Send reminder, notifications |
| `archives` | archived jobs | Archives |
| `warranty` | warranty status views | Warranty status |
| `mail` | write mail | Write mail |

Module dependency: `billing` needs `spare_parts` and `jobs`; `spare_parts` needs `core`; etc. Declared in `platform.modules.depends_on`.

## Config resolution order
`platform default` < `company` < `brand` < `role`. The effective config JSON is cached and versioned (`config_version`), clients send `If-None-Match`.

## Platform console (TGB admins)
Create company, create/edit brand, toggle modules, view health/usage, suspend company, impersonate-with-audit (read-only support mode), run migrations status, manage licences/plans.

## Roles
- Platform level: `tgb_superadmin`, `tgb_support` (the TGB master console). These are not the company's Super Admin.
- Company level: the **Super Admin** is the top account of a company (the v1 role that had a broken dashboard, now with its own dashboard): payroll, logins and push, users and roles, workflow, company and bill template, audit, security. See `23-admin-superadmin-screens.md`.
- Company level: data-defined roles. Default template roles: Owner, Admin, Manager, Engineer (Field), Engineer (Workshop). Companies can add or rename roles.
