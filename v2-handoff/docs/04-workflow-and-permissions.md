# 04. Workflow engine, permissions and layouts

v1 hardcoded statuses (New, Pending, Completed, Ended) and role checks in every Activity. v2 stores them as data per company.

## Permissions
String keys, checked on the server on every request and mirrored in config for UI hiding. Pattern `module.resource.action[.scope]`.

| Key | Meaning |
|---|---|
| `jobs.create` | create jobs |
| `jobs.view.all` / `jobs.view.assigned` | see all / only assigned (and matching type) |
| `jobs.edit` | edit job details, reassign |
| `jobs.transition.<transitionKey>` | perform a workflow transition |
| `jobs.update.add` | add engineer repair update |
| `jobs.contact` | WhatsApp / call customer |
| `parts.stock.view` / `parts.stock.edit` | stock |
| `parts.used.record` | record parts used on a job |
| `parts.price.edit`, `parts.order.create`, `parts.order.view` | prices, orders |
| `billing.view`, `billing.edit`, `billing.export` | bills |
| `users.verify` | view and review onboarding documents (Admin, Owner; TGB super admin through the console) |
| `users.approve` | approve, reject or request changes on a submitted account |
| `users.manage` | user admin, reset passwords, disable users |
| `customers.view`, `reports.view`, `reports.generate`, `attendance.manage` | others |
| `payouts.manage` | all payroll tasks. **Held only by Super Admin**; no other role template may be given it (see `22-payroll-screens.md`). Every employee may read their own payslips (`payslips.view.own`) |
| `config.edit` | change workflow/layout/terminology |

## Default template: "Service Business" (reproduces v1 approved behaviour)

### Roles
| Role | Permissions (summary) |
|---|---|
| Owner | everything except platform and payroll; `users.verify`, `users.approve`, `config.edit` (no `payouts.manage`) |
| Admin | manager set + `users.verify`, `users.approve`, prices, orders, customers, attendance, statistics, archives, warranty, mail |
| Manager | `jobs.view.all`, `jobs.create`, `jobs.edit`, all transitions, `jobs.contact`, parts for job, billing, reports, reminders |
| Engineer (Workshop) | `jobs.view.assigned` (type Workshop), `jobs.create`, `jobs.update.add`, `parts.used.record`, transition `complete`, stock view |
| Engineer (Field) | `jobs.view.assigned` (type Field), `jobs.update.add`, `parts.used.record`, transition `complete`, `jobs.contact`, stock view |

### Statuses
| key | hi | en | counts as | terminal |
|---|---|---|---|---|
| new | नया | New | pending | no |
| pending | लंबित | Pending | pending | no |
| in_progress | जारी | In progress | pending | no |
| completed | पूरा | Completed | completed | no |
| ended | बंद | Ended | completed | yes |
| reopened | फिर खुला | Reopened | pending | no |

v1 had only new, pending, completed, ended. `in_progress` and `reopened` are **v2 additions**: in v1 "Reopen" just opened Edit job and left the status unchanged. The three service cycles (on site, workshop, on site then workshop and back) are not statuses: see `18-job-cycle-screens.md`.

`counts_as` drives dashboard cards (pending/completed) instead of string matching.

### Transitions
| key | from | to | roles | requires |
|---|---|---|---|---|
| set_pending | new, in_progress, reopened | pending | admin roles | - |
| start | new, pending, reopened | in_progress | engineers, admin roles | - |
| complete | new, pending, in_progress, reopened | completed | engineers, admin roles | at least one update (configurable) |
| end | completed | ended | admin roles | - |
| reopen | completed, ended | reopened | admin roles | reason |

Side effects (configurable, ordered): `record_completed_by`, `notify_roles(manager,admin)`, `unassign_engineer` (v1 behaviour, but **v2 keeps `assigned_engineer` in history** via `job_assignments`; the job just leaves the engineer's active list because it is no longer in an active status).

### Job visibility
`jobs.view.assigned` = job has an active assignment to the user AND job type matches the role's allowed types. Evaluated server-side in SQL, not by downloading everything. (v1 downloaded the whole collection.)

## Custom fields
`custom_field_defs(entity, key, type, labels, required, options, role_visibility)` with types text, number, date, select, multiselect, bool, photo. Values stored in `jobs.custom jsonb` (and for customers/parts similarly). Forms render from definitions.

## Layouts (dashboard and lists)
`ui_layouts(role, surface, kind, json)`:
- **dashboard**: ordered list of tiles `{type: count_card|action_button|list, label_key, target, permission, counts_as}`.
- **list columns**, **form sections** per entity.
Default dashboards per role come from the template; companies edit them in settings.

## Counters / IDs
Per-tenant `counters(key, value)` with `UPDATE ... RETURNING` in a transaction. Job code `JID-000123` pattern configurable (prefix, padding). Public job id is a UUID; the human code is for display and search.

## Config change safety
Config is versioned. Publishing validates: every status reachable, every transition's roles exist, no orphaned jobs in removed statuses (must map). Changes are audited.
