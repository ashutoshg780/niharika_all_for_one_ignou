# 23. Admin and Super Admin: the screens that were left

## 1. What each role owns

| Area | Admin | Super Admin |
|---|---|---|
| Jobs, parts, bill, stock, prices, orders, reports, statistics | yes (same as Manager, plus prices and orders) | yes |
| Customers, Archives, Warranty, Write mail | **yes** | yes |
| Attendance pages (dashboard, employees, calendar, reports, change password) | yes | yes |
| Approve new IDs | yes (verify and approve, not their own) | yes |
| Users and roles (change role, temporary password reset, disable) | reset staff passwords (`users.manage`) | full |
| Roles and permissions, workflow statuses, company and bill template (`config.edit`) | no | yes (Owner also has `config.edit`) |
| Logins, Push notifications | no | **yes** |
| Payroll (`payouts.manage`) | **no** | **only the Super Admin** |
| Audit log, security (sessions, sign-in rules) | no | yes |

The Super Admin here is the **company's top account** (the v1 role whose dashboard was broken, fault E.7). The TGB **master console** (`tgb_superadmin`, `tgb_support`, companies, brands, modules) is a different, platform-level thing and was drawn in the platform set.

## 2. What v1 had for these two roles

- Admin dashboard buttons: Archives, Warranty Status, Order Spare Parts, Write Mail, Statistics are messages only; Customer List opens an empty screen; Attendance and Start / End Day open the separate Attendance app.
- Super Admin: sign in works, then "Invalid Role" and sign out.

So the screens below are new design, using the behaviour in `10-feature-lifecycles.md`, `04-workflow-and-permissions.md`, `08-security-and-auth.md` and the Attendance project (see 21).

## 3. Screens drawn

Admin, mobile (Android and iOS): 170 dashboard with every v1 button, 171 customer list, 172 customer detail with their jobs, 173 archives, 174 warranty status, 175 write mail.
Admin, web: 80 customers with a detail panel, 81 archives, 82 warranty, 83 write mail.

Super Admin, mobile: 180 dashboard, 181 users and roles, 182 audit log.
Super Admin, web: 90 company dashboard, 91 users and roles, 92 roles and permissions matrix, 93 workflow (statuses and transitions), 94 company profile, letterhead and bill template, 95 audit log, 96 security (sessions, sign-in rules).

Already drawn elsewhere for these roles: the attendance pages and Logins and Push (21), payroll (22), approvals (the admin and Super Admin queues), jobs, stock, analytics and reports.

## 4. Rules to keep

- Customer list reuses a customer instead of creating a new one per job (v1 fault); customer email is a new field.
- Archives are read only; Reopen is for Admin and Owner.
- Warranty "ending soon" needs a warranty period stored with the purchase date (v1 keeps only In or Out).
- Sent mail is logged on the job.
- `payouts.manage` is given to no role except Super Admin; the permission screen cannot grant it.
- A password reset makes a one-time temporary password, is audited and the user is notified. Nobody sees or chooses a permanent password.
- Workflow changes are validated before publishing: every status reachable, no job left in a removed status.
- Issued invoices are immutable; corrections are credit notes.
