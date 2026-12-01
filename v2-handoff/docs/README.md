# TGB Multi-Platform Management (TGB MPM): docs index

Start with `00`, `01`, `02`. Then read the file for the area you are working on. v1 facts live in `v1-reference/`.

| File | Contents |
|---|---|
| [00-vision-and-scope.md](00-vision-and-scope.md) | what and why, parties, goals, non-goals, surfaces |
| [01-decisions.md](01-decisions.md) | ADRs: stack, tenancy, sync, hosting, auth (accepted decisions) |
| [02-architecture.md](02-architecture.md) | system, server layers, mobile modules, MVI, config-driven clients |
| [03-tenancy-and-white-label.md](03-tenancy-and-white-label.md) | companies, brands, modules, provisioning, isolation |
| [04-workflow-and-permissions.md](04-workflow-and-permissions.md) | workflow engine, permissions, default "Service Business" template |
| [05-database-schema.md](05-database-schema.md) | PostgreSQL 16 schema design (platform + tenant) |
| [06-api-spec.md](06-api-spec.md) | REST API outline and conventions |
| [07-offline-sync-design.md](07-offline-sync-design.md) | SQLDelight + outbox sync, conflict rules |
| [08-security-and-auth.md](08-security-and-auth.md) | auth, authorisation, data protection |
| [09-user-needs.md](09-user-needs.md) | users, languages, input and robustness constraints (no visual design) |
| [11-design-auth-screens.md](11-design-auth-screens.md) | auth and onboarding screens, including the error states |
| [11a-design-direction.md](11a-design-direction.md) | visual direction: ivory, ink and brass, platform styles |
| [18-job-cycle-screens.md](18-job-cycle-screens.md) | **the real job form, the three service cycles, role buttons, the job screens, capture (photo, scan, voice), notifications and list states** |
| [19-stock-cycle-screens.md](19-stock-cycle-screens.md) | the real stock cycle (price, order, receive, stock, used on a job) and the stock screens drawn |
| [20-analytics-screens.md](20-analytics-screens.md) | dashboards, statistics and reports: screens, every metric, its source and whether v1 can give it |
| [21-attendance-admin-screens.md](21-attendance-admin-screens.md) | the Attendance project's manager and admin side (dashboard, employees, calendar, reports, logins, push) placed in our Admin and Super Admin |
| [22-payroll-screens.md](22-payroll-screens.md) | payroll: every task, the Super Admin-only rule, the screens drawn, how pay is calculated |
| [23-admin-superadmin-screens.md](23-admin-superadmin-screens.md) | Admin, Owner and Super Admin: every screen, profile and settings, Super Admin configuration, TGB platform console |
| [24-bottom-navigation.md](24-bottom-navigation.md) | the mobile bottom bar: tabs per role, what each tab is and the screens it leads to |
| [10-feature-lifecycles.md](10-feature-lifecycles.md) | user, ticket and stock lifecycles with every feature placed in them; billing and letterhead |
| [12-customer-portal.md](12-customer-portal.md) | separate customer-facing project: data contract |
| [13-infrastructure-and-deployment.md](13-infrastructure-and-deployment.md) | servers, Docker, tunnel, backups, CI/CD |
| [14-roadmap.md](14-roadmap.md) | phases 0 to 8 |
| [15-testing-and-quality.md](15-testing-and-quality.md) | test levels, tenant isolation, gates |
| [16-repo-structure-and-conventions.md](16-repo-structure-and-conventions.md) | monorepo layout and conventions |
| [17-decisions-log-and-defaults.md](17-decisions-log-and-defaults.md) | decisions log and defaults (nothing open) |
| [infra/TGBServerServices.md](infra/TGBServerServices.md) | home server hardware, software, service links (no secrets) |
| [v1-reference/](v1-reference/) | approved v1 features: roles, use cases, requirements, data model, DFDs, workflows |

The drawn screens live in `../design/` (see `../design/README.md`). Docs 11 and 18 to 24 describe them screen by screen, with ids.

## v1-reference notes
Features and role rules there are **approved**. Anything about v1's Firebase, plaintext-password auth, or client-side filtering is **rejected**; v2 replaces them (see 01, 05, 08). `v1-reference/screens.md` and `role-wise-screens.md` describe what v1 does screen by screen and are kept as **behaviour evidence** (every form field, every button per role); they are not a visual design to copy. The v1 faults listed in `three-lifecycles.md` part E must not be carried into v2.
