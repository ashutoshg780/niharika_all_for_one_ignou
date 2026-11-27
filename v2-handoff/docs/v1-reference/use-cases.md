# Use cases

Status: **Done** = implemented in code, **Partial** = some logic, **Stub** = screen only.

## Actors
Engineer (Workshop), Engineer (Field), Manager, Admin, Owner, Super Admin, Customer (external, contacted via WhatsApp/phone), Firebase (system).

## Use case diagram

```mermaid
flowchart LR
    EW([Eng. Workshop]) --- UC1(Sign in) & UC3(View assigned jobs) & UC5(Update repair) & UC6(Record parts used) & UC7(Complete job) & UC2(Create job)
    EF([Eng. Field]) --- UC1 & UC3 & UC5 & UC6 & UC7 & UC9(Contact customer)
    MG([Manager]) --- UC1 & UC2 & UC4(View all jobs) & UC8(Edit/reassign job) & UC10(Set status/End/Reopen) & UC11(Job spare parts) & UC12(Detailed bill) & UC9
    AD([Admin]) --- MG_ALL[All Manager cases] & UC13(Manage prices) & UC14(Order parts) & UC15(Customer list)
    OW([Owner]) --- MG_ALL & UC13 & UC14 & UC16(Approve new ID) & UC17(Payouts) & UC18(Reports)
```

## Catalogue

| ID | Use case | Actors | Pre-condition | Main flow | Data | Status |
|---|---|---|---|---|---|---|
| UC-01 | Sign up | All | none | enter name, phone, password, role; duplicate check; save | W Users | Done (no approval status set) |
| UC-02 | Sign in | All | account exists | phone + password; save session; Dashboard | R Users | Done (does not check `status`) |
| UC-03 | Reset password | All | phone registered | OTP verify; set new password | Phone Auth, W Users | Done |
| UC-04 | View dashboard counts | All except Super Admin | signed in | load jobs; filter by role; show pending/completed | R Jobs | Done |
| UC-05 | Create job | Eng. Workshop, Manager, Admin, Owner | signed in | fill customer, make, serial, warranty, complaint type/method, issues; pick engineer; photos/voice; save | R Users, txn Counters, S, W Jobs, W Customers | Done |
| UC-06 | List jobs | All job roles | signed in | R jobs desc by creation; filter by role | R Jobs | Done |
| UC-07 | View job status | All job roles | job visible | open job; role-based buttons | R Jobs | Done |
| UC-08 | Edit / reassign / reopen job | Manager, Admin, Owner, Super Admin | job exists | edit the create form, choose another engineer, change Complaint Type (Field or Workshop), read the engineer updates; **the status is not changed** (a reopened job must then be set to Pending) | R/W Jobs, R Users, S | Done |
| UC-09 | Update repair | Engineers | job assigned | issues, description, parts text, next-day/other engineer/workshop flags, expense, media; save update; notify admins | W Jobs/updates, S, R Users | Partial (notification is logged only) |
| UC-10 | Record parts used | Engineers | job assigned | choose items and qty; save; decrement stock | R/W Stock, W Spare_Parts_Used | Done |
| UC-11 | Complete job | Engineers | job in progress | tap Complete | W Jobs | Done |
| UC-12 | Set status / End / Reopen | Manager+ | job visible | choose Pending/Completed, or End, or Reopen | W Jobs | Done |
| UC-13 | Contact customer | Field engineer, Manager+ | `contractNo` present | WhatsApp or dial | none | Done |
| UC-14 | Job spare parts (admin) | Manager+ | job visible | build final parts list; adjust stock | R/W Stock, W final bill | Done |
| UC-15 | Detailed bill | Manager+ | parts recorded | price items from Prices; save; export | R Prices, W detailedBill | Done |
| UC-16 | View/update stock and receive orders | Engineers, Manager, Admin, Owner (the dashboard decides who reaches it) | signed in | list stock; Add / Remove edit (saved to `master.stockList`, which nothing reads, E.4); order cards Arrived, Partial, Not Arrived (these do update stock) | R/W Stock, Orders | Partial |
| UC-17 | Manage prices | any role that reaches the screen | signed in | edit price or add a part; each save also writes a history line (no previous price is kept) | W Prices, W Price_History (nested path, E.15) | Partial |
| UC-18 | Order spare parts | Admin, Owner | prices exist | select items, qty; submit | R Prices, W Orders | Done |
| UC-19 | View order / price history | any role that reaches the screen | signed in | list history | R History | Partial (shows nothing, E.15 and E.5) |
| UC-20 | Approve new ID | Owner | pending users | list pending; activate | R/W Users | Stub |
| UC-21 | Customer list | Admin | signed in | list customers | R Customers | Stub |
| UC-22 | Generate report, Payouts, Attendance, Start/End day, Statistics, Archives, Warranty, Reminder | Manager+/Owner | | | | Stub / no logic |

## Role to use-case map

| Role | Use cases |
|---|---|
| Engineer (Workshop) | 01-03, 04-07, 05 (create), 09-11 |
| Engineer (Field) | 01-04, 06, 07, 09-11, 13 |
| Manager | 01-04, 05-08, 12-16, 22 (report, reminder) |
| Admin | Manager + 17-19, 21, 22 |
| Owner | Manager + 17-20, 22 |
| Super Admin | 01-03; job use cases 06-08, 12-15 reachable only via direct navigation (dashboard blocked) |

## Use cases of the three service cycles

These are the business flows (see [three-lifecycles.md](three-lifecycles.md) part A). Each is built from the use cases above.

| ID | Service cycle | Steps in the app | Gap |
|---|---|---|---|
| UC-S1 | 1. On-site repair | UC-05 create (Complaint Type Field, Field engineer) -> UC-13 contact -> UC-09 update (diagnose, repair) -> UC-10 parts -> UC-11 complete -> UC-15 bill -> UC-12 End | no quote, no test result, no sign-off, no payment |
| UC-S2 | 2. Workshop repair | UC-05 create (Complaint Type Workshop, Workshop engineer, Walk-in) -> UC-09 update (Pump Received photo, repair, Pump Handover photo) -> UC-10 -> UC-11 -> UC-15 -> UC-12 | no quote or approval, no test result, no delivery sign-off |
| UC-S3 | 3. Cannot repair on site | UC-05 create (Field) -> UC-09 Field update with Workshop Repair = Needed -> UC-08 Edit job: type Workshop, Workshop engineer -> UC-09 Workshop update -> UC-11 complete -> UC-12 set Pending -> UC-08 Edit job: type Field, Field engineer -> UC-09 install and wire update -> UC-11 -> UC-15 -> UC-12 | no status for the pump location; managers are not really notified (E.14); many manual steps |
