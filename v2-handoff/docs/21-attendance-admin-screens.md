# 21. Attendance module: the manager and admin side, in our Admin and Super Admin

Source: the Niharika Attendance project (`NiharikaAttendanceEnrolment`: Android app, website, API). Read from its code: `public/*.html`, `public/js/*.js`, `ui/navigation/AppNavigation.kt`, `docs/NAVIGATION.md`, `docs/STRUCTURE.md`. The face-scanning **kiosk** side (role `user`) is **not** included, by the owner's choice.

## 1. What the Attendance project has for managers and admins

| Area | Website page / Android screen | What it does |
|---|---|---|
| Login | `login.html`, Login screen | username and password; manager and admin go to Employees (app) or Dashboard (web) |
| Dashboard | `dashboard.html`, Analytics screen | cards: employees, today present, half day, absent, late (after a set time), week rate, month rate; lists of who is absent and on half day today (refresh each minute); bar chart present, half day and absent per day, week or month; entries vs exits; best attendance table. Ranges: 7 days, 30 days, this month, or from and to |
| Employees | `employees.html`, Employees screen | list with photo, name, ID, role, phone, today's status and times; search; role filter; "show switched-off"; actions **View**, **Mark today** (present with in and out times, or absent), **Switch off / on**, **Delete**; **Add employee** |
| Add / edit employee | modal, Enrollment screen | full name, phone (10 digits), Aadhaar (12 digits, stored encrypted), role or position (Engineer (Workshop), Engineer (Field), Manager, Admin), address, profile photo (face), ID photo. The server makes the employee ID and the face template. On edit, empty photo fields keep the old photos |
| Profile and calendar | `calendar.html`, Profile + Calendar | photo, ID, role, phone, address, Aadhaar masked with **Reveal** (asks for confirmation and is written to the audit log), enrolled date; Edit, Switch off, Delete; export this employee as CSV or PDF; month calendar coloured present, half day, absent; **Day details** with **Edit day** (status, in time, out time) and **Delete day** |
| Reports and Export | `reports.html`, Export screen | date range with shortcuts (week, month, last month, 30 days); pick employees (nobody picked = everyone); one row per day or one line per employee; **CSV** and **PDF**; monthly summary table (days, present, half day, absent, hours) with CSV |
| Settings | `settings.html` | **Change my password** (10+ characters); **About** (server version, built by TGB). **Admin only:** **Push notifications** (send on or off, reminder time, late-after time, send test to Admin phones or Kiosk phones, FCM status) and **Logins** (username, role, status, last login; New login with role user, manager or admin; Reset password, Disable / Enable, Delete) |

Roles in that project: `admin` sees everything; `manager` sees everything **except** the Logins and Push notification cards, and gets no push alerts; `user` is the kiosk phone.

## 2. How it fits our roles

| Attendance project | Our platform | What it means |
|---|---|---|
| Manager side | **Admin** (and Manager where the role template gives it) | Dashboard, Employees, add and edit employee, profile and calendar, mark and edit days, Reports and Export, change my password |
| Admin side, the extra parts | **Super Admin** | **Logins** and **Push notifications**, on top of everything the Admin sees |
| Kiosk (`user`) | not drawn | the Logins screen still lists a kiosk login, because the Super Admin creates it |

This module is the real design of the "Start / End day", "Attendance" and part of the "Payouts" stubs in `10-feature-lifecycles.md`: attendance is recorded by the kiosk, and Admin corrects it with a mark or an edited day. Corrections and Aadhaar reveals are audited.

## 3. Screens drawn

Mobile (Android and iOS, ids 100-110): 100 employees with today's status, 101 Mark today dialog, 102 and 103 add employee in two steps, 104 profile, 105 calendar with day details, 106 Edit day dialog, 107 analytics, 108 export, 109 Super Admin logins, 110 Super Admin push notifications.

Web (ids 60-68): 60 dashboard, 61 employees table, 62 add employee form, 63 profile and calendar, 64 reports and export, 65 settings as the Admin sees it (change password, About), 66 Super Admin logins, 67 Super Admin push notifications, 68 New login dialog.

## 4. Rules to keep in v2

- The server decides every permission; hiding the Logins and Push cards is only the display.
- Aadhaar is shown masked. Reveal needs a confirmation and writes an audit line.
- The employee photo, ID photo and Aadhaar are sensitive personal data, handled as in `08-security-and-auth.md`.
- "Late" is counted against the Late-after time set in Push settings.
- Employee ID and the face template are made by the server.
- The numbers on the screens are sample data.
