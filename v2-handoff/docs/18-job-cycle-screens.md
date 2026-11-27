# 18. Job (ticket) cycles and screens, from the real v1 forms

This file replaces the earlier invented ticket screens. Everything below was read from the v1 code and layouts (see `v1-reference/three-lifecycles.md`, `v1-reference/role-wise-screens.md`). The screens in `design/` ids 50-65 (mobile) and 30-34 (web) show exactly this scope and nothing else.

Scope rule: only the job (ticket) cycle. Customer list, warranty list, reports, statistics, archives, attendance, payouts, mail and reminders are **not** part of these screens (they stay features described in `10-feature-lifecycles.md`).

## 1. The three service cycles of a pump job

| # | Cycle | Steps |
|---|---|---|
| 1 | **On site** | complaint -> Field engineer visits -> repairs on site -> test -> bill -> handover |
| 2 | **Workshop** | customer brings the pump (Walk-in) -> Workshop engineer receives it -> repair -> test -> customer takes the pump back -> bill |
| 3 | **On site, cannot repair** | complaint -> Field engineer visits, cannot repair -> pump taken to the workshop -> overhaul and test in the workshop -> back to site to install and wire -> commission and test -> handover and bill |

How the app (and so v2 default template) models them: **one job record**. There is no separate object per cycle. Two fields decide who works on it: **Complaint Type** (Field or Workshop) and **Assigned engineer**. The history of what happened is the list of engineer **updates**. Cycle 3 is a manager changing Complaint Type and engineer with **Edit job** (Field -> Workshop -> Field) and setting the status back to Pending. The statuses are only **New, Pending, Completed, Ended**.

Gaps that v1 never covered and that v2 may add later as workflow config (not drawn in these screens): quotation and customer approval, test result record, payment record, follow-up/warranty call-back, a status for "pump is at the workshop".

## 2. Job form (create and edit), every field

| Field | Type | Notes |
|---|---|---|
| Customer name | text | required |
| Contract no. | text | the customer's mobile number |
| Customer type | Regular or VIP | |
| Complaint method | Online, By Mobile Call, Walk-in, Other | |
| Complaint type | Field or Workshop | decides the engineer pick list |
| Assigned to | pick from users with the matching role | |
| Make | text | camera text reading |
| SL No | text | camera text reading |
| Purchase date | date | |
| Warranty status | In Warranty or Out of Warranty | |
| Problem or issue in pump | six checkboxes | Turning on, Water not pumping, Low pressure, High pressure, Auto turn off, Start takes time |
| Issue description | text or voice | |
| Photos | six cards | Pump (Initial), Pump (Close-up), Meter Reading, Bill Copy, Extra Equipment, Other |

Job id: `JID` + running number + month and year (for example `JID0421126`). Creating roles: Manager, Admin, Owner, Engineer (Workshop). Editing: Manager, Admin, Owner (and Super Admin in code).

## 3. Engineer update form

Workshop engineer: purchase date, warranty status update, problems ticked, comments (voice), make and SL No, spare parts used (voice), Next-Day Repair (Needed or Not-Needed), Need Another Engineer (Needed or Not-Needed), nine photo cards (Pump Received, Accessories with Pump, Faulty Part #1 and #2, Spare Part Used #1 to #3, Other / Optional, Pump Handover).

Field engineer: the same, plus **Workshop Repair** (Needed or Not-Needed), **Expense**, and a **Site Overview** photo card. Choosing Needed on the three choices should notify managers (v1 only logs it).

Spare parts used (engineer): code, item, quantity rows; saving changes stock by the difference; removing a row returns stock. Manager screen shows the combined final list and refuses a save that takes stock below zero.

## 4. Job screen buttons by role

| Control | Engineer (Workshop) | Engineer (Field) | Manager, Admin, Owner |
|---|---|---|---|
| See job in list | own jobs | own jobs | all jobs |
| Edit | - | - | yes |
| WhatsApp and Call | - | yes | yes |
| Spare parts used | engineer screen | engineer screen | final list screen |
| Update repair status | Workshop form | Field form | dialog Pending or Completed |
| Complete | yes (clears engineer and type) | yes | - |
| Detailed bill | - | - | yes |
| End / Reopen | - | - | End = Ended, Reopen = open Edit job |

## 5. Detailed bill

Table: item code, item, quantity, cost, total per line; a manual "mismatch" line; discount; Update Bill; Finalize Bill (saves and makes a PDF). **v1 does not save the discount**; v2 should save discount, final amount and an invoice number (see Billing in `10-feature-lifecycles.md`).

## 6. Screens drawn

Mobile (Android and iOS share the markup):

| Id | Screen |
|---|---|
| 50 | Jobs list with status tabs |
| 51-54 | New job in four short steps: customer and complaint, pump and problem, description and photos, engineer and create |
| 55 | Job status (Manager) with Edit, WhatsApp, Call, parts, bill, update status, End / Reopen |
| 56, 57 | The two dialogs: Update Status, End or Reopen |
| 58 | Edit job (change type and engineer to move a job between field and workshop) |
| 59 | Job status (Engineer) |
| 60-62 | Engineer update in three steps: findings, next steps (Field), nine photos |
| 63 | Spare parts used (engineer) |
| 64 | Final parts list (manager) |
| 65 | Detailed bill |

Web (staff pages for Manager, Admin, Owner; engineers fill their forms on the phone): 30 jobs table with status panel, 31 new job form, 32 job detail with the update history (cycle 3 shown), 33 edit job panel, 34 detailed bill and letterhead preview, 35 manager alert (workshop repair needed), 36 new job for a walk-in pump (cycle 2), 37 the Update Status and End / Reopen dialogs, 38 edit job to send the pump back to the site (cycle 3), 39 an engineer update as the manager reads it (nine photos), 40 final parts list, 41 completed jobs waiting for the bill.

Rebuild: `node design/src/build.mjs`, render with `bash design/shoot-tickets.sh`; PNGs land in `design/stitch-approvals/tickets/<platform>/<theme>/`.

## 6a. Added screens: what differs per cycle (mobile ids 66-77)

Most screens are the same in all three cycles. Only these differ:

| Id | Screen | Used in |
|---|---|---|
| 66, 67 | New job for a walk-in pump (Walk-in, Workshop) and the Select Engineer (Workshop) dialog | cycle 2 |
| 68, 69, 70 | **Workshop engineer update** in three steps: findings, next steps (no Workshop Repair, no Expense), nine photos with Pump Received and Pump Handover | cycles 2 and 3 |
| 71 | Update saved: the status does not change by itself | all |
| 72 | Complete pressed: status Completed, engineer and type cleared, job leaves the engineer list | all |
| 73 | Manager alert when an engineer ticks Needed (v1 only logs it) | cycle 3 |
| 74 | Manager job status with the full update history | cycle 3 |
| 75 | Edit job to send the pump back to the site (Workshop to Field, then set Pending) | cycle 3 |
| 76 | Field update at the site: install, wiring, commissioning and test | cycle 3 |
| 77 | Engineer jobs list: only own jobs | all engineer flows |

**Where the engineer updates the status:** Job status (59) -> Update Repair Status -> update form (60-62 for Field, 68-70 for Workshop) -> Update Job -> Update saved (71) -> Complete (72). The engineer never picks a status name: saving an update keeps the job Pending, and Complete sets Completed. Only Manager, Admin and Owner pick Pending or Completed from the dialog (56) and End or Reopen (57).

Screen order per cycle is drawn in `design/job-cycle-flow.png` (generated from `design/job-cycle-flow.html`).

Cycle 1: 50, 51-54, 77, 59, 60-62, 63, 71, 72, 64, 65, 57.
Cycle 2: 66, 52, 53, 67, 77, 59, 68-70, 63, 71, 72, 64, 65, 57.
Cycle 3: 51, 54, 59, 61-62 (Workshop Repair Needed), 73, 58 (to Workshop), 68-70 (overhaul and test), 74, 75 (back to Field, Pending), 76 (install, wiring, test), 72, 65, 57.

The last two steps of cycle 3 (commission and test, handover and bill) are drawn as screen 76, 72, 65 and 57. They are still to be confirmed by the owner.

## 7. What changed compared with the earlier docs

- `04-workflow-and-permissions.md` said v1 had a Reopened status. It did not: v1 has four statuses and Reopen only opens Edit job. v2 may add Reopened as configuration.
- The earlier ticket screens (customers, warranty, stock overview, reports, statistics, archives, attendance, payouts, mail, reminder) were outside the job cycle and were removed.
- v1 faults found while reading the code (list ignores type, history stored under wrong paths, discount not saved, Super Admin signed out, and others) are listed in `v1-reference/three-lifecycles.md` part E. They must not be copied into v2.
