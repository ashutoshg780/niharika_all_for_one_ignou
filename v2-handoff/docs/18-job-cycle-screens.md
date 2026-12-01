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

## 6b. Engineer (Workshop): every screen of this role (mobile ids 120-125 plus shared ones)

| Step | Screen | Id |
|---|---|---|
| Dashboard | Pending and Completed cards, Jobs List, New Job, Spare Parts Bag, Spare Parts Workshop, Start / End Day | 120 |
| Own jobs | jobs list: only jobs assigned to this engineer | 121 |
| Create a job (walk-in) | New job steps 1 to 4 | 66, 52, 53, 67 |
| Open a job | job status with no Edit, WhatsApp, Call or bill | 122 |
| Parts | spare parts used and its edit mode | 63, 123 |
| Update | Workshop update in three steps, with the Needed alert variant and the Pump Handover step | 68, 69, 124, 70, 125 |
| Save and finish | update saved, Complete | 71, 72 |
| Stock | stock, price list, order, receive screens | 80 to 89 |

Dashboard 91 is now the Engineer (Field) dashboard (no New Job button). The Start / End Day button opens the separate Attendance app (see 21), so it has no screen of its own. The Completed count on an engineer's dashboard is not reliable in v1, because Complete clears the assigned engineer.

## 6c. Engineer (Field): every screen of this role

| Step | Screen | Id |
|---|---|---|
| Dashboard (no New Job, Spare Parts Workshop only) | Pending and Completed cards, Jobs List, Spare Parts Workshop, Start / End Day | 91 |
| Own jobs | jobs list: only jobs assigned to this engineer | 77 |
| Open a job | job status with WhatsApp, Call, Spare Parts Used, Update Repair Status, Complete | 59 |
| Ask for the location | the WhatsApp icon opens WhatsApp with "Please share your location for service. Complaint No: ..." | 130 |
| Call the customer | the Call icon opens the phone dialer with the Contract no. | 131 |
| Parts | spare parts used and its edit mode | 63, 123 |
| Update at the site | Field update in three steps: findings, next steps with Workshop Repair and Expense, nine photos with Site Overview | 60, 61, 62 |
| Needed ticked | Workshop Repair, Another Engineer or Next-Day Repair set to Needed, manager alerted | 132 |
| Cycle 3 return visit | install, wiring, commissioning and test | 76 |
| Save and finish | update saved, Complete | 71, 72 |

A Field engineer cannot create a job and has no Edit, bill or End.

## 6d. Manager: every screen of this role (mobile; the web pages are 30 to 41)

| Step | Screen | Id |
|---|---|---|
| Dashboard | New Job card, Completed count, Working / Pending / Completed Jobs, Spare Parts, Send Reminder, Generate Report, Start / End Day | 140 (v2 counts: 90) |
| All jobs | jobs list: every job | 50 |
| Create a job | New job steps 1 to 4 | 51 to 54 |
| Open a job | job status with Edit, WhatsApp, Call, parts, bill, Update Repair Status, End / Reopen | 55, 74 |
| Message and call | WhatsApp job update, dialer | 141, 131 |
| Status dialogs | Update Status (Pending or Completed), End or Reopen | 56, 57; result 142 |
| Edit a job | edit job, move between Field and Workshop, engineer updates and photos | 58, 75, 143 |
| Alerts | engineer ticked Needed | 73 |
| Reminder | send reminder (v2, v1 only opens the list) | 144 |
| Parts | final parts list, edit mode with the refused save | 64, 145 |
| Bill | detailed bill, Set Discount, edit mode with a mismatch row, finalized PDF | 65, 146, 147, 148 |
| Stock, reports, analytics | stock screens, Generate Report, dashboards | 80 to 89, 97, 98, 90 to 96 |

A Manager cannot see prices or orders hidden by role in v1: the Stock, Price and Order screens have no role check, so a Manager sees all their buttons.

## 6e. Capture: photo, nameplate scan, voice (mobile ids 200-210, web 110-112)

- Photo: the Android or iOS system camera opens (permission screen 200, live camera 201). One card per photo slot (pump initial, pump close-up, meter reading, bill copy, extra equipment, other); thumbnails show in the card (202). JPEG at quality 90. Photos upload when Create job is pressed, one by one with progress, a failed photo can be retried alone (203). Retaking replaces the old photo.
- Nameplate scan (OCR, 204-205): the camera reads the nameplate on the device with ML Kit. The whole recognised text fills Make and SL No as in v1; the user taps the right line to use it and can edit the field. No image is sent for OCR.
- Voice (206-208): the phone speech input types the issue into the description (language follows the phone setting); the same recording is also saved as a voice note (MediaRecorder, AAC) that the engineer can play on the job.
- Missing fields (209): the Create job button shows a message that names every empty required field, as v1 does with a toast.
- Permission denied (210): a plain screen explains why the camera or microphone is needed and opens Settings. Typing and gallery-free manual entry still work.
- Web (110-112): photo upload from files, OCR upload of a nameplate photo, and voice note upload; there is no live camera on web.

## 6f. Notifications (mobile 240-244, web 119-121)

- Push on the lock screen (240), in-app banner (242), inbox (241) with unread dots, admin inbox with approvals and alerts (243), empty inbox (244). Web has a bell with a dropdown (119), a notifications page (120) and an empty state (121).
- Events: a job is assigned to me, my job is edited or moved, a reminder from my manager, leave approved or rejected, a new ID waiting for approval (Admin and above).
- Each event type can be switched off in Profile, Notifications (225, web 116). Tapping a notification opens the job or request.

## 6g. States every list needs (mobile 250-257, web 130-134)

Empty jobs (250), no search results (251), loading skeleton (252), error with Retry (253), offline banner with the saved-on-phone note (254), sync queue showing waiting changes (255), session expired with Sign in again (256), empty customers (257). Web: empty, loading, error, connection lost, no results. These apply to every list in the app, not only jobs.


## 7. What changed compared with the earlier docs

- `04-workflow-and-permissions.md` said v1 had a Reopened status. It did not: v1 has four statuses and Reopen only opens Edit job. v2 may add Reopened as configuration.
- The earlier ticket screens (customers, warranty, stock overview, reports, statistics, archives, attendance, payouts, mail, reminder) were outside the job cycle and were removed.
- v1 faults found while reading the code (list ignores type, history stored under wrong paths, discount not saved, Super Admin signed out, and others) are listed in `v1-reference/three-lifecycles.md` part E. They must not be copied into v2.
