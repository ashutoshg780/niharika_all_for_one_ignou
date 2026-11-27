# Roles, lifecycles and data fetches

For the three service cycles (on-site repair, workshop repair, on-site that cannot be repaired) and the ticket, stock and user cycles explained step by step, see [three-lifecycles.md](three-lifecycles.md). This file keeps the per-role lists and the per-screen data fetch and write lists; section 6 shows who does what in each service cycle.

Derived from `Dashboard.kt`, `Jobs_List_Activity`, `Job_Status_Activity`, `Update_Job_*`, `Spare_Parts_*`, `New_Job_Activity`, `Edit_Job_Activity`, `Detailed_Bill_Activity`.
Legend: R = Firestore read, W = write/update, S = Storage, (stub) = screen exists but has no feature logic yet.

## 1. Role access matrix (Dashboard)

| Dashboard item | Eng. Workshop | Eng. Field | Manager | Admin | Owner | Super Admin |
|---|---|---|---|---|---|---|
| Pending / Completed count cards | Y | Y | Y (completed + new job card) | Y | Y | **not handled** |
| Jobs list | Y | Y | Y (working/pending/completed buttons) | Y | Y | see gotcha |
| New job | Y | - | Y | Y | Y | |
| Spare parts bag / workshop | Y | workshop only | - | - | - | |
| Spare parts (stock) / order spare parts | - | - | stock | stock + order | stock + order | |
| Start/End day | Y | Y | Y | Y | - | |
| Send reminder, Generate report | - | - | Y | Y | Y | |
| Archives, Warranty status, Write mail, Statistics | - | - | - | Y | Y | |
| Attendance | - | - | - | Y | Y | |
| Customer list | - | - | - | Y | - | |
| Payouts, Approve new ID | - | - | - | - | Y | |

**Gotcha:** `Dashboard.kt` has no `"Super Admin"` branch, so a Super Admin hits the `else` branch ("Invalid Role"), is signed out and sent to Start screen. Jobs list and job screens do treat Super Admin as an admin role.

Job visibility (`canViewJob`): Manager, Admin, Super Admin, Owner see all jobs. Engineers see only jobs where `assignedEngineer == their name` and `complaintType` matches their type (Workshop/Field). `Jobs_List_Activity` has **no real type check**: its helper only tests that the job id starts with `JID`, which is always true, so an engineer's list shows every job assigned to their name whatever its type. (The dashboard counts use the real `complaintType`.)

## 2. Common lifecycle (all roles)

1. **Launch** - `Splash_Activity`: R `FirebaseAuth.currentUser`, prefs `isLogin`/`status`.
2. **Sign up** - `Sign_up_Activity`: R `Users/+91phone` (duplicate check), W `Users/+91phone` {fullName, phoneNumber, password, role}. No `status` is written.
3. **Sign in** - `Sign_in_Activity`: R `Users/+91phone`; password compare; prefs saved {phone, name, role, email, status}.
4. **Dashboard** - `Dashboard`: role from prefs, R all `Jobs` (counts filtered by `canViewJob`).
5. **Every screen** - re-reads `Users/<prefs phone>` to confirm the user (R `Users`).
6. **Forgot password** - `Forget_Password_Activity`: Firebase phone OTP, R `Users/phone`, W `Users/phone.password`.
7. **Logout** - `HeaderManager`: signOut + clear prefs.

## 3. Job lifecycle (shared state machine)

```mermaid
stateDiagram-v2
    [*] --> New: New_Job_Activity (Eng.Workshop/Manager/Admin/Owner)
    New --> Pending: admin sets status (Job_Status)
    New --> Completed: engineer taps Complete
    Pending --> Completed: engineer Complete / admin sets Completed
    Completed --> Ended: admin End
    Completed --> Pending: Manager+ sets Pending again (v1 way to reopen)
    Ended --> Pending: Manager+ sets Pending again (v1 way to reopen)
    Ended --> [*]
```

Notes from code:
- Created with status `New`, completion date = today + 7 days, `payment = "0"`.
- Dashboard counts: `new`/`pending` -> Pending card; `completed`/`ended` -> Completed card.
- Engineer "Complete" sets `status=Completed`, `completedBy`, and **clears `assignedEngineer` and `complaintType`**, so the job disappears from that engineer's list.
- **Reopen** only opens `Edit_Job_Activity`. That screen **never writes `status`** (checked: it saves details and `lastUpdatedBy`/`lastUpdatedAt` only), so there is no Reopened status in v1. To work on a closed job again a Manager+ must also use Update Repair Status -> Pending.
- Only the four values New, Pending, Completed, Ended exist.

## 4. Per-role lifecycles

### 4.1 Engineer (Workshop)
Lifecycle: sign in -> Dashboard -> Jobs list (own Workshop jobs) -> Job status -> Update repair -> Parts used -> Complete.

| Step | Screen | Fetches / writes |
|---|---|---|
| Dashboard counts | Dashboard | R `Jobs` (all, filtered client-side) |
| See assigned jobs | Jobs_List_Activity | R `Users/phone`; R `Jobs` ordered by `createdAtTimestamp` desc |
| Open job | Job_Status_Activity | R `Users/phone`; R `Jobs/job.<id>` |
| Create job (allowed) | New_Job_Activity | R `Users` where role = Field/Workshop (engineer picker); transaction `Counters/<doc>`; S job photos/audio; W `Jobs/job.<id>`, W `Customers/customer.<id>` |
| Update repair | Update_Job_Engineer_Workshop_Activity | R `Jobs/job.<id>`; S nine photo cards + voice note; W `Jobs/job.<id>/updates/<name>` {description, make, serialNumber, sparePartsUsed, nextDayRepair, needAnotherEngineer, issues, roleName, timestamp} (the Workshop form has no Workshop Repair or Expense); R `Users` where role in Manager, Admin, Super Admin, Owner (fcmToken) for the notification (only logged, not sent) |
| Record parts used | Spare_Parts_Used_Activity | R `Spare_Parts_Stock`; R/W `Jobs/job.<id>/Spare_Parts_Used/<engineerName>`; W final bill doc; R/W `Spare_Parts_Stock/<code>` (decrement) |
| Complete job | Job_Status_Activity | W `Jobs/job.<id>` {status=Completed, completedBy, assignedEngineer="", complaintType=""} |
| Spare parts bag / workshop | Spare_Parts_Stock_Activity | R `Spare_Parts_Stock`, R `Spare_Parts_Orders` |
| Start/End day | Dashboard | button present, no logic found |

Requirements: camera, microphone (RECORD_AUDIO), speech recognizer, Storage write, internet.

### 4.2 Engineer (Field)
Same as Workshop except: no New Job button, uses `Update_Job_Engineer_Field_Activity`, and additionally sees **WhatsApp notify** and **Call customer** icons on Job_Status (`wa.me/91<contractNo>`, `tel:+91<contractNo>`; message "Please share your location for service").

| Step | Screen | Fetches / writes |
|---|---|---|
| Counts, list, open job | Dashboard, Jobs_List, Job_Status | as 4.1 |
| Contact customer | Job_Status | intent only (WhatsApp / dialer) using `contractNo` from job doc |
| Update repair | Update_Job_Engineer_Field_Activity | same data as 4.1 plus **workshopRepair** (Needed / Not-Needed) and **expense**, and a Site Overview photo card |
| Parts used / Complete | as 4.1 | as 4.1 |

### 4.3 Manager
Lifecycle: monitor and create jobs, edit/reassign, status, parts, reminders, reports.

| Step | Screen | Fetches / writes |
|---|---|---|
| Counts + all jobs | Dashboard, Jobs_List | R `Jobs` (all) |
| Create job | New_Job_Activity | as 4.1 |
| Edit / reassign job | Edit_Job_Activity | R `Jobs/job.<id>`; R `Users` where role = chosen engineer type; S list `Jobs/job.<id>/images`; R `Jobs/job.<id>/updates`; W `Jobs/job.<id>` |
| Set status | Job_Status | W `Jobs/job.<id>.status` = Pending / Completed |
| End / Reopen | Job_Status | W status=Ended, or open Edit_Job |
| Notify / call customer | Job_Status | WhatsApp / dialer intents |
| Spare parts for a job | Spare_Parts_Job_Activity | R `Spare_Parts_Stock`; R/W `Jobs/job.<id>/Spare_Parts_Used/Spare_Parts_final_bill`; W `Spare_Parts_Stock/<code>` |
| Detailed bill | Detailed_Bill_Activity | R `Spare_Parts_Prices`; R `Spare_Parts_Used/Spare_Parts_final_bill`; replace `Jobs/job.<id>/detailedBill` items (delete + add); export file via ACTION_CREATE_DOCUMENT |
| Stock view | Spare_Parts_Stock_Activity | R/W `Spare_Parts_Stock` (`master.stockList` update path) |
| Report | Report_Generation_Activity | (stub) |

### 4.4 Admin
Everything Manager has, plus: Archives, Attendance (stub), Warranty status, Order spare parts, Write mail, Statistics, Customer list (stub).

| Step | Screen | Fetches / writes |
|---|---|---|
| Order spare parts | Spare_Parts_Order_Activity (opened from the Stock or Price screens; the dashboard button is only a message) | R `Spare_Parts_Prices`; W `Spare_Parts_Orders/SPODR.<ddMMyy>.<HHmm>` {orderedBy, orderedOn, status = Pending, orderedParts} |
| Receive an order | Spare_Parts_Stock_Activity + OrderCardAdapter | W `Spare_Parts_Orders` status, stock quantities, a history line |
| Order history | Spare_Parts_Order_History_Activity | R `Spare_Parts_Order_History` (the logs are stored in nested paths and with other field names, so the screen shows nothing useful, E.5 and E.15) |
| Price list | Spare_Parts_Price_Activity | R/W `Spare_Parts_Prices/<code>` {itemName, price, lastUpdatedBy, lastUpdatedOn}; W a history line named `<code>_SPH_<dd/MM/yyyy hh:mm a>` (the `/` makes it a nested path, fault E.15) |
| Price history | Spare_Parts_Price_History_Activity | R `Spare_Parts_Price_History` |
| Customers | Customer_List_Activity | (stub; data exists in `Customers`) |
| Write mail / Warranty / Statistics | Dashboard | open external view intent (Write mail) or no logic yet |

### 4.5 Owner
Manager + Admin features minus Customer list and Start/End day, plus **Payouts** (stub) and **Approve new ID** (stub, `Approvals_Activity`). Owner is the only role intended to activate pending users (`status` -> `Active`); that write does not exist yet. Owner and Super Admin cannot be chosen at sign up (the role list is Manager, Engineer (Workshop), Engineer (Field), Admin), so they are created directly in the database.

### 4.6 Super Admin
Treated as admin in job screens (list, status, edit), but cannot reach a dashboard (see gotcha in section 1).

## 5. Spare-parts lifecycle

```mermaid
flowchart LR
    A[Admin/Owner: set price list] -->|W Spare_Parts_Prices + history| B[Order parts]
    B -->|W Spare_Parts_Orders| C[Order History]
    C -->|received| D[Stock updated]
    D -->|R/W Spare_Parts_Stock| E[Engineer records parts used on job]
    E -->|W Jobs/job/Spare_Parts_Used| F[Manager+ final bill]
    F -->|W Jobs/job/detailedBill| G[Export bill]
```

## 6. Who does what in each service cycle

Rows are the steps of the cycles in [three-lifecycles.md](three-lifecycles.md) part A. A dash means the app does not support the step.

| Step | Cycle | Role that does it | Screen | Fetches / writes |
|---|---|---|---|---|
| Customer calls or brings the pump, job created | 1, 2, 3 | Manager, Admin, Owner; Workshop engineer | New_Job_Activity | R `Users` (engineers), txn `Counters`, W `Jobs`, W `Customers`, S images and audio |
| Engineer chosen | 1, 2, 3 | same person | New_Job_Activity | R `Users` where role = Engineer (Field) or Engineer (Workshop) |
| Contact before the visit | 1, 3 | Field engineer, Manager+ | Job_Status_Activity | WhatsApp or dial intent (no write) |
| Visit and diagnose | 1, 3 | Field engineer | Update_Job_Engineer_Field_Activity | W `updates`, S |
| Needs the workshop | 3 | Field engineer | same, Workshop Repair = Needed | W `updates` (flag); notification only logged |
| Move to Workshop (and back to Field) | 3 | Manager, Admin, Owner | Edit_Job_Activity | R `updates`, R `Users`, W `Jobs` (complaintType, assignedEngineer) |
| Pump received, overhaul | 2, 3 | Workshop engineer | Update_Job_Engineer_Workshop_Activity | W `updates`, S (Pump Received photo, faulty and spare part photos) |
| Parts used | 1, 2, 3 | engineers, Manager+ | Spare_Parts_Used_Activity, Spare_Parts_Job_Activity | W `Spare_Parts_Used`, W `Spare_Parts_Stock` |
| Quote, approval, test result | 1, 2, 3 | - | - | not in the app |
| Install and wire, commission | 3 | Field engineer | Update_Job_Engineer_Field_Activity | W `updates` (just another update) |
| Pump back to customer | 2, 3 | workshop or field engineer | update form, Pump Handover photo | S only |
| Complete | 1, 2, 3 | engineer (or Manager+) | Job_Status_Activity | W `Jobs` status, completedBy; clears assignedEngineer and complaintType |
| Bill | 1, 2, 3 | Manager, Admin, Owner | Detailed_Bill_Activity | R `Spare_Parts_Prices`, R final list, W `detailedBill`; PDF |
| Payment recorded | 1, 2, 3 | - | - | not in the app (payment stays "0") |
| Close | 1, 2, 3 | Manager, Admin, Owner | Job_Status_Activity (End) | W `Jobs` status = Ended |
| After-sales call, linked ticket | all | - | - | not in the app |
