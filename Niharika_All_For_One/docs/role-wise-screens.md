# Role-wise screens and options

For each role: every screen the person can reach, and every option (button, field, dialog) on it. Everything was read from the code (`Dashboard.kt`, `Job_Status_Activity.kt`, `Jobs_List_Activity.kt` and the others). "Message only" means the button shows a short on-screen message and does nothing else. "Empty screen" means a screen with only the header.

Roles: **Engineer (Workshop)**, **Engineer (Field)**, **Manager**, **Admin**, **Owner**, **Super Admin**. The job steps are explained in [three-lifecycles.md](three-lifecycles.md); screen details are in [screens.md](screens.md).

## 0. Screens and options every role has

| Screen | Options |
|---|---|
| Splash | automatic, 2.5 seconds |
| Start | **Login**, **Sign up** |
| Sign up | Full name, Mobile, Password, Confirm password, **Role** (Manager, Engineer (Workshop), Engineer (Field), Admin), **Sign up** |
| Sign in | Mobile, Password, **Login**, **Forgot password**, **Sign up** |
| Forgot password | Mobile, **Get OTP** (becomes **Resend OTP**), OTP, **Verify**, New password, Confirm password, **Update password** |
| Header on every other screen | company name, "Role: Name", **back arrow**, **logout icon**. The profile picture opens the Profile screen (empty screen) |
| Job status (everyone who can open a job) | job details, the five-dot timeline |

## 1. Who can reach which screen

| Screen | Eng. Workshop | Eng. Field | Manager | Admin | Owner | Super Admin |
|---|---|---|---|---|---|---|
| Dashboard | yes | yes | yes | yes | yes | **no** (signed out with "Invalid Role") |
| New job | yes | no | yes | yes | yes | no |
| Jobs list | own jobs | own jobs | all jobs | all jobs | all jobs | all jobs (if opened) |
| Job status | yes | yes | yes | yes | yes | yes |
| Edit job | no | no | yes | yes | yes | yes |
| Update job (Workshop form) | yes | no | no | no | no | no |
| Update job (Field form) | no | yes | no | no | no | no |
| Spare parts used (engineer screen) | yes | yes | no | no | no | no |
| Spare parts for the job (manager screen) | no | no | yes | yes | yes | yes |
| Detailed bill | no | no | yes | yes | yes | yes |
| Stock screen | yes | yes | yes | yes | yes | no |
| Order, Price list, histories | reachable from the Stock screen and the job parts screens; **no role check** on them | | | | | |
| Reports | no | no | empty screen | empty screen | empty screen | no |
| Customer list | no | no | no | empty screen | no | no |
| Approvals | no | no | no | no | empty screen | no |
| Payouts button | no | no | no | no | opens Profile (empty) | no |
| Attendance and Start/End Day | Start/End Day (link) | Start/End Day (link) | Start/End Day (link) | both (links) | Attendance (link) | no |

The "link" opens the Google Play testing page of the separate **Niharika Attendance** app.

## 2. Engineer (Workshop)

**Dashboard options**
- Card **Pending jobs** (count) and card **Completed jobs** (count). Both open the Jobs list.
- Button **Jobs List**.
- Button **New Job**.
- Buttons **Spare Parts Bag** and **Spare Parts Workshop**. Both open the Stock screen.
- Button **Start / End Day** (opens the Attendance app page).

**Jobs list.** Only jobs whose "Assigned to" is the engineer's own name. Cards coloured by status and age. Tap a card to open the job.

**New job.** The full form (customer name, contract no., customer type, complaint method, complaint type with engineer pick, make, SL No with camera, purchase date, warranty, problems, description with voice, six photos) and **Create Job**. See three-lifecycles.md B.1.

**Job status screen**
- Details and the five-dot timeline.
- No Edit, WhatsApp, Call or Detailed Bill.
- **Spare Parts Used** (engineer screen).
- **Update Repair Status** (opens the Workshop update form).
- **Complete** (marks the job Completed and removes the engineer from it).

**Workshop update form.** Purchase date, Warranty Status Update, problems ticked, Issue Description (voice), Make and SL No (camera), Spare Parts Used (voice), Next-Day Repair (Needed or Not-Needed), Need Another Engineer (Needed or Not-Needed), 9 photo cards (Pump Received, Accessories with Pump, Faulty Part #1, #2, Spare Part Used #1 to #3, Other / Optional, Pump Handover), **Update Job**. No Workshop Repair, no Expense.

**Spare parts used (engineer screen).** Table of part, name, quantity. **Add / Remove** (edit mode), **Done** (save). Long press a row to remove it (quantity goes back to stock).

**Stock screen.** Stock table (code, item, quantity), **Add / Remove** edit mode, **Parts Order**, **Price List**, and order cards (**Arrived**, **Partial**, **Not Arrived**). There is no role check, so all of these are visible.

## 3. Engineer (Field)

**Dashboard options**
- Cards **Pending jobs** and **Completed jobs**.
- Button **Jobs List**.
- Button **Spare Parts Workshop** (opens the Stock screen).
- Button **Start / End Day**.
- **No New Job button.**

**Jobs list.** Own jobs only.

**Job status screen**
- **WhatsApp icon** (message "Please share your location for service. Complaint No: ...") and **Call icon**, both using the contract number.
- **Spare Parts Used** (engineer screen).
- **Update Repair Status** (opens the Field update form).
- **Complete**.
- No Edit, no Detailed Bill.

**Field update form.** Everything on the Workshop form, plus **Workshop Repair** (Needed or Not-Needed) and **Expense**, and a **Site Overview** photo card. Choosing Needed on Next-Day Repair, Another Engineer or Workshop Repair tries to notify managers (log only).

**Stock screen and spare parts used.** The same as the Workshop engineer.

## 4. Manager

**Dashboard options**
- Card **New Job** (opens the New job form) and card **Completed jobs** (count).
- Buttons **Working Jobs**, **Pending Jobs**, **Completed Jobs**. All three open the same Jobs list.
- Button **Spare Parts** (Stock screen).
- Button **Send Reminder** (opens the Jobs list, no reminder is sent).
- Button **Generate Report** (empty screen).
- Button **Start / End Day**.

**Jobs list.** All jobs.

**New job.** The full form.

**Job status screen**
- **Edit icon** (opens Edit job).
- **WhatsApp icon** (message "Job Update: Status, Complaint No") and **Call icon**.
- **Spare Parts Used** (opens the manager parts screen).
- **Update Repair Status**: a dialog with **Pending** or **Completed**.
- **Detailed Bill**.
- **End / Reopen**: a dialog with **End** (status Ended) or **Reopen** (opens Edit job; the status does not change).

**Edit job.** The create form filled in, plus Job ID. All fields can be changed, including **Complaint Type** and **Assigned engineer**. Shows each engineer's update below the form and the manager photos. **Update Job**.

**Spare parts for the job (manager screen).** The combined final parts list, **Add / Remove**, buttons to the **Price list** and the **Stock** screen. It will not save a change that would take stock below zero.

**Detailed bill.** Item Code, Item, Quantity, Cost, Total per line; **Mismatch** (edit mode and an empty row); **Discount**; **Update Bill**; **Finalize Bill** (saves and makes the PDF). The Total and Final Bill are shown at the bottom.

**Stock screen.** As above (all options visible).

## 5. Admin

Everything the Manager has, and on the dashboard also:
- Button **Archives** (message only).
- Button **Attendance** (Attendance app page).
- Button **Warranty Status** (message only).
- Button **Order Spare Parts** (message only; ordering is done from the Stock screen).
- Button **Write Mail** (message only).
- Button **Statistics** (message only).
- Button **Customer List** (empty screen).

**Prices, orders and histories.** From the Stock screen or the job parts screen:
- **Price list:** table of code, item, price; edit a price or add a part; **update**; buttons to **Order** and **Price history**.
- **Parts order:** rows of part and quantity, **Add / Remove** rows, **place order**; buttons to **Price list** and **Order history**.
- **Order history** and **Price history** (tables; they show nothing because of fault E.15).

## 6. Owner

Everything the Admin has, except **Customer List** and **Start / End Day**, and also:
- Button **Payouts** (opens the empty Profile screen).
- Button **Approve New ID** (empty Approvals screen).

All other buttons are the same as the Admin's.

## 7. Super Admin

- Can sign in, but the dashboard has no case for this role, so the app shows "Invalid Role", signs the person out and returns to the Start screen. No other screen can be reached through the app's menus.
- Inside the job screens the code treats Super Admin like Manager, Admin and Owner (sees all jobs, Edit, bill, End / Reopen), but these cannot be reached from the dashboard.

## 8. Options on the job screens, role by role

| Option | Eng. Workshop | Eng. Field | Manager | Admin | Owner | Super Admin |
|---|---|---|---|---|---|---|
| See the job in the list | own | own | all | all | all | all |
| Open Job status | yes | yes | yes | yes | yes | yes |
| Edit icon | - | - | yes | yes | yes | yes |
| WhatsApp icon | - | yes | yes | yes | yes | yes |
| Call icon | - | yes | yes | yes | yes | yes |
| Spare Parts Used screen | engineer | engineer | manager | manager | manager | manager |
| Update Repair Status | Workshop form | Field form | Pending or Completed | Pending or Completed | Pending or Completed | Pending or Completed |
| Complete | **Complete** | **Complete** | - | - | - | - |
| Detailed Bill | - | - | yes | yes | yes | yes |
| End / Reopen | - | - | yes | yes | yes | yes |
| Create a job | yes | - | yes | yes | yes | - |

## 9. Options inside each form, who can use them

| Form | Engineer (Workshop) | Engineer (Field) | Manager, Admin, Owner |
|---|---|---|---|
| New job | all 13 items | (no button) | all 13 items |
| Edit job | - | - | same items, plus Job ID; no required-field check |
| Update job | Workshop form (9 photo cards) | Field form (9 photo cards, plus Workshop Repair and Expense) | - |
| Camera reading of Make and SL No | New job, update | update | New job, Edit job |
| Voice typing | New job (complaint, issue), update | update (issue, spare parts) | New job, Edit job |
| Photos | 6 on New job, 9 on update | 9 on update | 6 on New job and Edit job |

## 10. Every dialog, pop-up and long-press (read from the Kotlin code)

The app has **no option menu, no pop-up menu and no context menu** in code. The only menu file, `res/menu/bottom_nav_menu.xml` (Home, Dashboard, Notifications), belongs to the unused template and no screen loads it. All choices are `AlertDialog`s or long-presses:

| Where | Trigger | Title and choices | Who | What it does |
|---|---|---|---|---|
| Job status | Update Repair Status | "Update Status": **Pending**, **Completed** | Manager, Admin, Owner, Super Admin | Writes `status` only. The dialog closes, the screen stays open. Unlike the engineer's Complete button it does not clear the assigned engineer or complaint type. |
| Job status | End / Reopen | "Choose Action": **End**, **Reopen** (no Cancel button, tap outside to dismiss) | same four roles | End: status `Ended`, toast, screen closes. Reopen: opens Edit job, status is not changed. |
| New job, Edit job | tap the engineer picker after choosing Complaint Type | "Select Engineer (Field)" or "Select Engineer (Workshop)": list of names from `Users` with that role, **Cancel** | roles that can open these forms | Sets "Assigned to". Toast "No ... found!" if nobody has that role. |
| Detailed bill | Discount | "Set Discount": number field, **Update**, **Cancel** | Manager, Admin, Owner, Super Admin | Changes the discount in the totals on screen only (not saved, fault E.13; it does appear in the PDF). |
| Stock screen, order card | **Partial** | "Partial Arrival Confirmation": one quantity box per ordered part ("Qty received (<= ordered)"), **Confirm**, **Cancel** | anyone who reaches Stock | Parts with a quantity above 0 are added to stock and the order becomes "Partially Arrived". Toast "No quantity entered." if all empty. |
| Stock screen, order card | **Arrived** | none | same | All parts go to stock, order "Completed". |
| Stock screen, order card | **Not Arrived** | none | same | Order status "Not Arrived" only. |
| Stock screen | long-press a row (edit mode only) | none | same | Removes the row on screen (saved with Done). |
| Parts order screen | long-press a row (edit mode only) | none | same | Removes the order row. |
| Spare parts used (engineer) | long-press a row | none | Engineers | Removes the row, stock is given back when saved. |
| Spare parts for the job (manager) | long-press a row | none | Manager, Admin, Owner, Super Admin | Removes the row. |
| Detailed bill | long-press a row (edit mode, more than the 5 fixed rows) | none | same four roles | Removes the bill line and recalculates. |

Not in code: no confirmation before deleting a row, no "are you sure" before End or Complete, no logout confirmation.

## 11. Phone permissions

- Camera: photos and reading text.
- Microphone: voice typing and the voice note.
- Internet: everything.
