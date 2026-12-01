# 24. Bottom navigation (final)

One bar style on every top-level mobile screen. Slots 2, 3 and 4 can be changed by Admin and Super Admin; slot 1 (Home) and slot 5 (Profile) stay in place. Detail screens, forms and dialogs hide the bar and keep their back arrow. Screens in `design/`: bars on 91, 120, 140, 170, 180 (Home), 77, 121, 50 (Jobs), 80 (Stock and Parts), 92 (Reports), 190 (Attendance), 197 (Manage), 28 (Approvals) and the four Profile roots 193 to 196; Navigation settings is 198; leave screens are 191, 192 and 199.

| Role | Tabs | Access |
|---|---|---|
| Engineer (Field) | Home, Jobs, Parts, Attendance, Profile | own jobs, stock, own attendance and leave, own payslips |
| Engineer (Workshop) | Home, Jobs, Parts, Attendance, Profile | same as Field, plus New job inside Jobs |
| Manager | Home, Jobs, Stock, Reports, Profile | all jobs, stock, reports; Profile holds alerts, send reminder, leave requests, attendance, my payslips |
| Admin | Home, Jobs, Stock, Reports, Profile | everything the Manager has; Profile also holds customers, archives, warranty, write mail, approve new IDs, navigation settings |
| Owner | Home, Jobs, Stock, Reports, Profile | everything the Admin has, plus approvals and roles and config; no payroll, logins or push. Home is the Owner dashboard (230); Profile holds approve new IDs, customers, write mail, leave requests, attendance, navigation settings (231) |
| Super Admin | Home, Jobs, Manage, Approvals, Profile | everything the Admin has; Manage holds payroll, users and roles, customers, stock, audit; Profile holds logins, push, reports, navigation settings, security |

Access ladder: Engineer (Field) = Engineer (Workshop) < Manager < Admin (includes everything the Manager has) < Owner (includes everything the Admin has) < Super Admin (includes everything the Owner has). Owner stays a role: oversight and approvals, but never payroll. Payroll stays Super Admin only.

Configurable bar: a slot only offers tabs that role may open; removed tabs stay reachable from Profile; Reset to default; every change goes to the audit log. Admin sets the bars of Field, Workshop, Manager and Admin; Super Admin sets every role.

Attendance tab: history with in and out times, apply for leave, my leave requests. Leave requests go to the Manager, Admin or Super Admin (screen 199). The Attendance app has no leave feature, so leave is new.

See also: capture and notifications (18, parts 6e and 6f), profile, Owner, Super Admin configuration and the platform console (23, parts 3a to 3d).
