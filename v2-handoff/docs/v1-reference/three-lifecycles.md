# The cycles of Niharika All For One

Everything in this document was checked against the code (`app/src/main/java/com/example/niharika_all_for_one/`) and the layouts (`app/src/main/res/layout/`). Where the code and the business do not match, the page says so.

**How to read it.** Part A is the business: the **three service cycles** of a pump job (what the customer experiences). Part B shows how the app really carries a job from start to end, screen by screen, field by field. Parts C and D are the stock cycle and the user cycle. Part E lists the faults found while reading the code. Part F is what is not built.

Legend: **Built** = works in the code. **Partly** = some of it works. **Stub** = the screen or button exists but has no logic. **Not in app** = the business step has no screen or field.

---

## Part A. The three service cycles (the business)

![The three service cycles](images/three-service-cycles.png)

All three end the same way: **test, bill, close**. After closing, an After-Sales Support call a few days later can open a new ticket linked to the old one if the problem returns. Spare parts and preventive maintenance are steps inside a job, not cycles of their own.

### Cycle 1. On-site repair (shortest)
Customer calls -> Visit and diagnose -> Repair on site -> Test pump -> Close and bill.

### Cycle 2. Workshop repair
The **customer brings the pump to the workshop** -> Inspect and quote -> Repair / overhaul in the workshop -> Test pump -> Deliver the pump and bill.

### Cycle 3. On-site repair that could not be done (visit, workshop overhaul, back to site)
The engineer visits the site and **cannot repair it there** -> takes the pump to the workshop -> Overhaul in the workshop -> Test pump -> goes back to the site to **install and wire** -> Commission and test -> Handover and bill.

```mermaid
flowchart LR
  subgraph C1[1. On-site repair]
    a1[Customer calls] --> a2[Visit and diagnose] --> a3[Repair on site] --> a4[Test pump] --> a5[Close and bill]
  end
  subgraph C2[2. Workshop repair]
    b1[Customer brings the pump] --> b2[Inspect and quote] --> b3[Overhaul in workshop] --> b4[Test pump] --> b5[Deliver and bill]
  end
  subgraph C3[3. On site, cannot repair]
    c1[Visit on site] --> c2[Cannot repair, pump to workshop] --> c3[Overhaul in workshop] --> c4[Test pump] --> c5[Back to site: install and wire] --> c6[Commission and test] --> c7[Handover and bill]
  end
```

### A.1 What the app covers of each cycle

| Business step | Cycle | Covered by the app? | How |
|---|---|---|---|
| Customer calls or brings the pump | 1, 2, 3 | **Built** | `New_Job_Activity`: Complaint Method (Online / By Mobile Call / Walk-in / Other) and **Complaint Type**: **Field** (on site) or **Workshop** |
| Pick the engineer | 1, 2, 3 | **Built** | Selecting the Field or Workshop radio opens a list of engineers of that role; one is chosen as **Assigned to** |
| Contact the customer before the visit | 1, 3 | **Built** | WhatsApp and call icons on `Job_Status_Activity` |
| Visit and diagnose | 1, 3 | **Built** (as a form) | `Update_Job_Engineer_Field_Activity`: problems ticked, description, make and serial number, photos |
| Quote and customer approval | 2 | **Not in app** | no quote, no approval, no "declined" outcome |
| Pump received at the workshop | 2, 3 | **Partly** | only a **photo slot** named "Pump Received" on the update forms. There is no "Received" status and no date field |
| Repair or overhaul | 1, 2, 3 | **Built** (as notes) | description, **spare parts used** (text and a parts table), photos of faulty and used parts |
| Needs the workshop (cannot repair on site) | 3 | **Partly** | the Field update form has **Workshop Repair: Needed / Not-Needed**. Choosing Needed only tries to notify Manager, Admin, Super Admin and Owner, and in v1 that notification is **only written to the log**. The job does not move by itself |
| Move the job from Field to Workshop (and back) | 3 | **Partly, by hand** | a Manager, Admin or Owner opens **Edit job**, changes **Complaint Type** to Workshop and picks a Workshop engineer. The status does not change. See B.8 |
| Test pump | 1, 2, 3 | **Not in app** | no test result field and no test status |
| Install and wire at the site, commission | 3 | **Not in app** | nothing separate. It is just another engineer update on the job |
| Pump handed back to the customer | 2, 3 | **Partly** | only a photo slot named "Pump Handover" on the update forms. No customer sign-off |
| Bill | 1, 2, 3 | **Built** | `Detailed_Bill_Activity` (parts times price, discount, PDF) |
| Payment recorded | 1, 2, 3 | **Not in app** | the job stores `payment = "0"` at creation and nothing ever changes it |
| Close | 1, 2, 3 | **Built** | engineer taps **Complete**, then a Manager, Admin or Owner taps **End** |
| After-sales follow-up call, linked new ticket | all | **Not in app** | no follow-up and no link between tickets |

**Important:** "Pump Received" and "Pump Handover" are **photo slots**, not steps or statuses. Earlier notes in this project described them as a hand-off mechanism; they are not.

---

## Part B. How the app carries one job (verified)

A job is one document in Firestore: `Jobs/job.<jobId>`. It has a sub-collection `updates` (one document per engineer update), a sub-collection `Spare_Parts_Used` (one document per engineer plus a combined `Spare_Parts_final_bill`) and a sub-collection `detailedBill` (the bill lines). Photos and voice notes are in Firebase Storage under `Jobs/job.<jobId>/images/` and `Jobs/job.<jobId>/recordings/`.

### B.1 Create the job
- **Who:** Engineer (Workshop), Manager, Admin, Owner. Engineer (Field) has no New Job button on the dashboard. Super Admin cannot reach the dashboard at all (see E.7).
- **Screen:** `New_Job_Activity` (layout `activity_new_job`).
- **The form asks, in order:**
  1. **Customer Name** (required)
  2. **Contract No.** (required; this is the customer's mobile number, used later by WhatsApp and the call button)
  3. **Customer Type**: Regular or VIP (required)
  4. **Complaint Method**: Online, By Mobile Call, Walk-in, Other (required). Choosing **Other** unlocks a free text box (with a microphone icon for voice typing); for the other three the box is locked and cleared
  5. **Complaint Type**: Field or Workshop (required). Tapping either one opens the engineer list for that role
  6. **Assigned to** (required): shown after the engineer is chosen from the list (the list is every user whose role is exactly `Engineer (Field)` or `Engineer (Workshop)`)
  7. **Make** and **SL No** (both required). Each has a camera icon that reads the text from a photo with Google ML Kit text recognition and fills the box
  8. **Purchase Date** (required; a date picker; the placeholder 01-01-1974 means not chosen)
  9. **Warranty Status**: In Warranty or Out of Warranty (required)
  10. **Problem/Issue in Pump**: tick any of Turning on, Water not pumping, Low pressure, High pressure, Auto turn off, Start takes time
  11. **Issue Description** (required; microphone icon for voice typing, and the speech is also recorded as an audio file)
  12. **Upload Photos**: six photo cards: **Pump (Initial)**, **Pump (Close-up)**, **Meter Reading**, **Bill Copy**, **Extra Equipment**, **Other**
  13. **Create Job** button
- **Permissions asked:** camera (photos, OCR), microphone (voice).
- **If something is missing:** one message "Missing: ..." lists the empty required fields and nothing is saved.
- **What happens on Create Job (in this order):**
  1. The app takes the next job number and the next customer number from the `Counters` collection in a transaction. The number is `JID` plus 3 digits, for example `JID004`; the customer number is `CID` plus 3 digits.
  2. The **month and year** (MMyy) is added to both: job `JID004` created in November 2025 becomes **`JID0041125`**. This is the id used everywhere.
  3. Photos are uploaded to Storage as `Jobs/job.<id>/images/<Role.Name>.<date>.<time>.cardImg<1-6>.jpg`.
  4. The voice recording, if any, is uploaded as `Jobs/job.<id>/recordings/<Role.Name>.<date>.<time>.<complaint|issue>.mp3`.
  5. The job document is written with: jobId, customerId, customerName, contractNo, make, serialNumber, purchaseDate, warrantyStatus, complaintMethod, complaintText, complaintType, customerType, assignedEngineer, issues (the ticked list), description, createdByName, createdByRole, **status = New**, **payment = "0"**, createdDateTime, createdAtTimestamp, complaintDate (same as created), **completionDate = today + 7 days**.
  6. A customer document `Customers/customer.<CID...>` is written with customerId, name, contractNo, addedBy, createdDateTime. **A new customer record is created for every job**, even when the same person already exists (the form has no search of existing customers).
  7. The screen closes.
- **Status after:** **New**.

### B.2 The job list
- **Screen:** `Jobs_List_Activity`. One card per job: Complaint No, Assigned to, Complaint Date, Completion Date. Newest first.
- **Card colour** (`JobAdapter`): Completed = green; New = yellow; Pending = orange; New or Pending and complaint date more than 7 days old = **red**; anything else (Ended) = grey.
- **Who sees which job:** Manager, Admin, Super Admin, Owner see **all** jobs. An engineer sees only jobs whose **Assigned to** equals their own name. The code also tries to match the complaint type (Workshop or Field) to the role, but that check only tests that the job id starts with "JID", which is always true, so **the list does not filter by type** (the dashboard counts do; see E.1).
- The whole Jobs collection is downloaded and filtered on the phone.
- Tapping a card opens the job status screen.

### B.3 The job status screen
- **Screen:** `Job_Status_Activity`. It shows: Complaint Person, Complaint No, Assigned to, Complaint Date, Completion Date, Warranty Status, Complaint Method, Complaint Type, Make, Pump SL No, Description, Customer Type, Status. (The layout's sample text also mentions Payment, but the code does not fill it.)
- **Five-dot timeline** (no labels on the screen; meaning read from the code):

| Status | Dot 1 | Dot 2 | Dot 3 | Dot 4 | Dot 5 |
|---|---|---|---|---|---|
| New | green | yellow | grey | grey | grey |
| Pending | green | green | yellow | grey | grey |
| Completed, within 7 days of the completion date | green | green | green | yellow | grey |
| Completed, more than 7 days after the completion date | green | green | green | **red** | yellow |
| Ended | green | green | green | green | green |

  Meaning: 1 complaint registered, 2 assigned and being worked, 3 repair finished, 4 billing and payment, 5 closed. Red on dot 4 warns that a completed job has not been closed for more than 7 days after its completion date.
- **Buttons, by role:**

| Control | Manager, Admin, Super Admin, Owner | Engineer (Field) | Engineer (Workshop) |
|---|---|---|---|
| Edit icon (opens Edit job) | yes | no | no |
| WhatsApp icon | yes (message: "Job Update: Status, Complaint No") | yes (message: "Please share your location for service") | no |
| Call icon | yes | yes | no |
| Spare Parts Used | opens the manager version | opens the engineer version | opens the engineer version |
| Update Repair Status | dialog: **Pending** or **Completed** | opens the Field update form | opens the Workshop update form |
| Detailed Bill | yes | no | no |
| Last button | **End / Reopen** (dialog) | **Complete** | **Complete** |

  Both icons use the **Contract No.** as the phone number with +91 in front (`wa.me/91<number>` and `tel:+91<number>`).

### B.4 The engineer's update (visit, repair, workshop work)
- **Screens:** `Update_Job_Engineer_Field_Activity` (Field) and `Update_Job_Engineer_Workshop_Activity` (Workshop). The form is filled from the job.
- **Both forms ask:**
  - Customer name (read only), **Purchase Date**, **Warranty Status Update** (In or Out of Warranty)
  - **Pump Problem/Issue Update**: the same six tick boxes, and **Issue Description** (microphone)
  - **Make** and **SL No** (camera text reading)
  - **Spare Parts Used** description (microphone)
  - **Next-Day Repair**: Needed or Not-Needed
  - **Need Another Engineer**: Needed or Not-Needed
  - **Photos, nine cards.** Workshop form: Pump Received, Accessories with Pump, Faulty Part #1, Faulty Part #2, Spare Part Used #1, #2, #3, Other / Optional, Pump Handover. Field form: Pump Received, Accessories with Pump, Site Overview, one faulty-part card (labelled "Faulty Part #2" on the live screen, probably a label slip), Spare Part Used #1, #2, #3, Other / Optional, Pump Handover
  - **Update Job** button
- **Only the Field form also asks:** **Workshop Repair**: Needed or Not-Needed, and **Expense** (a number box).
- **Choosing "Needed"** on Next-Day Repair, Need Another Engineer or Workshop Repair immediately tries to notify the Manager, Admin, Super Admin and Owner. The notification is **only a log line** in v1.
- **What Update Job does:** photos are uploaded to `Jobs/job.<id>/images/` with the same naming, the voice recording to `.../recordings/`, and one new document is written to `Jobs/job.<id>/updates/<Role.Name>.<date>.<time>` with: description, make, serialNumber, sparePartsUsed (text), nextDayRepair, needAnotherEngineer, workshopRepair (Field only: the Workshop form does not save it), expense (Field only), issues, roleName and timestamp.
- **The job status does not change.** Several updates from several engineers can be added. Updates are never edited, only added.

### B.5 Spare parts used on a job
- **Engineer:** `Spare_Parts_Used_Activity`. A table with a part picker (from the stock list), the name, and a quantity. **Add / Remove** switches to edit mode and **Done** saves. A long press on a row removes it and puts its quantity back in stock.
- **Save logic:** the engineer's list is saved to `Jobs/job.<id>/Spare_Parts_Used/<Role: Name>` (parts with itemCode, itemName, quantity). The app compares with what was saved before and changes stock only by the **difference**; stock never goes below 0. Then all engineers' lists are **added together** into `Spare_Parts_final_bill`.
- **Manager, Admin, Owner:** `Spare_Parts_Job_Activity` edits the final list directly. It refuses a change that would take stock below zero (it does not save that change). It also has buttons to the **Price list** and the **Stock** screens.

### B.6 Edit job (also used to "Reopen")
- **Who:** Manager, Admin, Super Admin, Owner (the Edit icon, or the **Reopen** choice in the End / Reopen dialog).
- **Screen:** `Edit_Job_Activity`. It is the same form as Create Job, filled from the job, plus the **Job ID**, with **Update Job** at the bottom. There is no required-field check.
- **It also shows what the engineers did:** below the form, one block per engineer update, in the layout of the Field or Workshop update form (read from `updates`; the block type is chosen by whether the update's name contains "Field" or "Workshop"). It shows the engineer's role and name and the date and time. The **handover** date and time shown are simply the same as the received date and time.
- **Photos:** the six job photo cards show the photos uploaded by Manager, Admin, Super Admin or Owner (file names starting with the role). Engineer photos are not shown here.
- **Saves:** customerName, contractNo, purchaseDate, warrantyStatus, complaintMethod, complaintText, complaintType, customerType, **assignedEngineer**, make, serialNumber, description, issues, and lastUpdatedBy, lastUpdatedAt, lastUpdatedTimestamp.
- **It never changes the status.** So "Reopen" only opens this screen. To bring a Completed or Ended job back to work, a Manager+ must then use **Update Repair Status -> Pending**.

### B.7 Complete, bill, end
1. **Complete.** Engineer taps **Complete** (no confirmation, no check that an update exists). The job gets `status = Completed`, `completedBy = "<role>: <name>"`, and the app **clears `assignedEngineer` and `complaintType`**. The job leaves that engineer's list. A Manager+ can choose **Completed** from the Update Status dialog; that path does **not** clear the engineer.
2. **Bill.** Manager, Admin, Owner, `Detailed_Bill_Activity`:
   - Loads every part price from `Spare_Parts_Prices`, then the job's final parts list, then fills **Item Code, Item, Quantity, Cost** per line and **Total** per line.
   - **Mismatch** button: turns edit mode on or off (adds an empty row to type a new line).
   - **Discount** button: a number typed in a dialog; **Final Bill = Total - Discount**.
   - **Update Bill:** deletes all old lines in `Jobs/job.<id>/detailedBill` and writes the lines again (itemCode, itemName, quantity, costPerItem). **Finalize Bill:** the same save, then makes an A4 **PDF** (heading NIHARIKA ENTERPRISES, "Detailed Bill", Job ID, table, Total, Discount, Final Bill) and asks where to save it. The file name is `Detailed_Bill_<jobId>_<date>_<time>.pdf`.
   - The **discount is not saved**; it exists only on the screen and in the PDF. The PDF shows no customer name, no date, no invoice number, no tax.
3. **End.** Manager, Admin, Owner pick **End** in the End / Reopen dialog: `status = Ended`.

### B.8 Moving a job between Field and Workshop (cycle 3 in practice)
The app has no "send to workshop" action. The way to do cycle 3 today is by hand:

1. The Field engineer fills the update form and sets **Workshop Repair = Needed** (the managers are meant to be told; in v1 nobody is).
2. The Manager opens the job, taps **Edit**, sets **Complaint Type = Workshop** and picks a **Workshop engineer**, then **Update Job**.
3. The Workshop engineer sees the job, adds an update (Pump Received photo, faulty and spare part photos, spare parts used, Pump Handover photo) and taps **Complete**. That clears the engineer and the complaint type.
4. To send someone back to the site: the Manager sets the job to **Pending**, opens **Edit**, sets **Complaint Type = Field**, picks a Field engineer. The Field engineer adds the install and wire update and taps **Complete**.
5. The Manager makes the bill and taps **End**.

There is no status that says "at the workshop" or "back at the site", so the only way to tell where the pump is is to read the engineer updates.

### B.9 The job's statuses

| Status | Set by | Meaning in practice | Counted as |
|---|---|---|---|
| **New** | creating the job | complaint registered and assigned | pending |
| **Pending** | Manager+ in Update Repair Status | work in progress or on hold (the code gives it no stricter meaning) | pending |
| **Completed** | engineer Complete, or Manager+ | repair done, bill can be made | completed |
| **Ended** | Manager+ End | closed | completed |

There is no Reopened status, no In progress, no In workshop, no Waiting for spare parts, no Approved or Declined and no Delivered.

```mermaid
stateDiagram-v2
    [*] --> New: Create job
    New --> Pending: Manager+ sets Pending
    New --> Completed: Engineer Complete / Manager+ sets Completed
    Pending --> Completed: Engineer Complete / Manager+ sets Completed
    Completed --> Ended: Manager+ End (after billing)
    Completed --> Pending: Manager+ sets Pending (v1 way to reopen)
    Ended --> Pending: Manager+ sets Pending (v1 way to reopen)
    Ended --> [*]
```

### B.10 The dashboard counts
The dashboard downloads all jobs, skips the ones the person may not see, and counts: **Completed** = status Completed or Ended; **Pending** = status New or Pending. Engineers are matched on assigned name **and** the real complaint type (Field or Workshop), so a job whose engineer has completed it (name cleared) disappears from that engineer's counts. The "older than a week" test in the code changes nothing (it only repeats the same condition).

```mermaid
sequenceDiagram
  actor M as Manager
  actor E as Engineer
  participant App
  participant DB as Firestore and Storage
  M->>App: Create job (form, photos, voice)
  App->>DB: Counters transaction (JID, CID)
  App->>DB: upload photos and audio to Storage
  App->>DB: Jobs/job.id (status New) and Customers/customer.id
  E->>App: open Jobs list (all jobs, filtered on the phone)
  App->>DB: read Jobs
  E->>App: Update job (form, nine photos)
  App->>DB: Jobs/job.id/updates/name + Storage
  E->>App: Spare parts used
  App->>DB: Spare_Parts_Used/name, final_bill, Spare_Parts_Stock (minus)
  E->>App: Complete
  App->>DB: status Completed, clear engineer and type
  M->>App: Detailed bill
  App->>DB: read prices and final list, write detailedBill
  App-->>M: PDF
  M->>App: End
  App->>DB: status Ended
```

---

## Part C. Stock (spare parts) cycle

Price list -> Order -> Receive -> Stock on hand -> Used on a job.

| # | Step | Who can reach it | Screen | What happens | What is saved |
|---|---|---|---|---|---|
| 1 | **Set the price** | the dashboard has no Price button; it is reached from Stock, Order and the job's parts screen. No role check on the screen | `Spare_Parts_Price_Activity` | edit a price or add a new part (code, name, price). Buttons to Order and Price history | `Spare_Parts_Prices/<code>` {itemName, price, lastUpdatedBy, lastUpdatedOn}; every save also writes a history line {itemName, price, updatedBy, updatedOn} (stored in the wrong place, see E.15) |
| 2 | **Order parts** | reached from Stock or Price screens (the dashboard "Order Spare Parts" button is only a message) | `Spare_Parts_Order_Activity` | pick parts from the price list with quantities; **Add / Remove rows**; place the order | `Spare_Parts_Orders/SPODR.<ddMMyy>.<HHmm>` {orderedBy, orderedOn, status = Pending, orderedParts: list of "CODE - Name: qty"} |
| 3 | **Receive** | `Spare_Parts_Stock_Activity` (shows the 5 latest orders that are not Completed) | order card buttons | **Arrived**, **Partial** (type each received quantity), **Not Arrived** | status change, a log line `Spare_Parts_Order_History/<orderId>-<status>-<time>`, and stock changes |
| 4 | **Stock on hand** | Engineers (both), Manager, Admin, Owner reach the screen from the dashboard | `Spare_Parts_Stock_Activity` | list of code, name, quantity; **Add / Remove** edit mode | `Spare_Parts_Stock/<code>` {itemName, stockQuantity as text, lastUpdatedBy, lastUpdatedOn} |
| 5 | **Used on a job** | see B.5 | | quantity goes down | |
| 6 | **Reorder** | by a person | | no alert, no automatic reorder | new order |

Order statuses: **Pending** (created) -> **Completed** (Arrived: all quantities added to stock, parts list emptied, leaves the list) / **Partially Arrived** (only typed quantities added, the rest stay on the order) / **Not Arrived** (nothing changes, stays in the list). A not-arrived or partial order stays on the stock screen until it is completed.

```mermaid
flowchart LR
  P[Price list<br/>Spare_Parts_Prices + history] --> O[Order parts<br/>status Pending]
  O --> R{Goods arrive?}
  R -->|all| C[Completed<br/>stock plus all]
  R -->|some| PA[Partially Arrived<br/>stock plus received]
  R -->|none| NA[Not Arrived]
  PA --> R
  NA --> R
  C --> S[Stock on hand]
  S --> U[Engineer or Manager records parts on a job<br/>stock minus quantity]
  U --> B[Final parts list -> bill]
```

---

## Part D. User cycle

| # | Step | Screen | What happens | Built? |
|---|---|---|---|---|
| 1 | **Start** | `Splash_Activity`, `Start_Screen_Activity` | splash for 2.5 s. If Firebase has no signed-in user: message "Session expired" and the Start screen with **Login** and **Sign up**. If there is a user and the saved status is Active: Dashboard, else Sign in | **Built** (see E.6) |
| 2 | **Sign up** | `Sign_up_Activity` | Full name, mobile, password (6+ characters), confirm password, **Role** from a list of only **Manager, Engineer (Workshop), Engineer (Field), Admin**. Saves `Users/+91<mobile>` {fullName, phoneNumber, password, role}. A mobile already used is refused. **No status is saved** | **Built** |
| 3 | **Approve the new ID** | `Approvals_Activity` | meant to let the Owner activate people | **Stub** (header only) |
| 4 | **Sign in** | `Sign_in_Activity` | mobile and password. The password typed is compared with the password stored in the database. On success the phone remembers phone, name, role, email, status. Goes to the Dashboard. **The status is not checked here** | **Built** |
| 5 | **Dashboard** | `Dashboard` | one dashboard; the role decides the buttons (table below) | **Built** |
| 6 | **Forgot password** | `Forget_Password_Activity` | mobile (must exist) -> SMS code (Firebase phone verification) -> new password -> saved over the old one | **Built** |
| 7 | **Start / End day** | dashboard button | opens the Play testing page of the separate **Niharika Attendance** app. `Attendance_Activity` is an empty stub | **Partly** |
| 8 | **Payouts** | dashboard button | opens `Profile_Activity` (an empty screen with header), not `Payouts_Activity` (also empty) | **Stub** |
| 9 | **Profile, logout** | header on screens | the header shows name and role; the profile picture opens `Profile_Activity`; logout clears the phone and signs out | **Built** |

**Dashboard buttons by role** (from `Dashboard.kt`):

| Button | Eng. Workshop | Eng. Field | Manager | Admin | Owner |
|---|---|---|---|---|---|
| Pending and Completed counts | yes | yes | Completed only (plus New Job card) | same | same |
| New Job | yes | no | yes (card) | yes (card) | yes (card) |
| Jobs list / Working / Pending / Completed | Jobs list | Jobs list | three buttons, all open the Jobs list | same | same |
| Spare parts (bag, workshop, or "Spair Parts") | bag + workshop | workshop | yes | yes | yes |
| Send Reminder | no | no | yes (opens the Jobs list) | yes | yes |
| Generate Report | no | no | yes (empty screen) | yes | yes |
| Start / End Day | yes | yes | yes | yes | no |
| Archives, Warranty Status, Write Mail, Statistics | no | no | no | Archives, Warranty, Mail, Statistics are messages only | same |
| Order Spare Parts | no | no | no | yes (message only) | yes (message only) |
| Attendance | no | no | no | yes (Play link) | yes (Play link) |
| Customer List | no | no | no | yes (empty screen) | no |
| Payouts, Approve New ID | no | no | no | no | yes (both empty) |

**Super Admin** has no case in the dashboard, so after login the app shows "Invalid Role" and signs out.

```mermaid
flowchart LR
  S[Splash 2.5 s] -->|no Firebase user| ST[Start screen]
  S -->|user and status Active| D[Dashboard]
  S -->|user, not Active| SI[Sign in]
  ST --> SI
  ST --> SU[Sign up<br/>role: Manager, Eng Workshop, Eng Field, Admin]
  SU --> SI
  SI -->|password equals stored password| D
  SI --> FP[Forgot password<br/>SMS code, new password]
  FP --> SI
  D --> J[Job cycle]
  D --> K[Stock cycle]
  D --> A[Attendance app link]
```

---

## Part E. Faults found while reading the code

| # | Where | What is wrong | Effect |
|---|---|---|---|
| E.1 | `Jobs_List_Activity.jobMatchesComplaintType` | tests only that the job id starts with "JID" | an engineer's list ignores Field or Workshop type. The dashboard counts do use the type, so list and counts can disagree |
| E.2 | `Edit_Job_Activity.fillFieldUpdateView` | reads the key `anotherEngineer`, but the update form saves `needAnotherEngineer` | in Edit job the "Another engineer" answer always shows empty |
| E.3 | `Edit_Job_Activity` | "handover" date and time are set equal to the received date and time | misleading display |
| E.4 | `Spare_Parts_Stock_Activity.saveStockToFirestore` | saves a text list into `Spare_Parts_Stock/master` while the screen and every other screen read one document per part | edits made on the stock screen never change the real quantities; the `master` document also shows as a row |
| E.5 | `Spare_Parts_Order_History_Activity` | reads itemCode, itemName, orderedQty, orderedOn but the log lines written are orderId, status, timestamp | the history screen shows nothing useful |
| E.15 | `OrderCardAdapter` and `Spare_Parts_Price_Activity` | the log document id contains the date text `dd/MM/yyyy hh:mm a`, and the `/` in it is read as a path separator. `Spare_Parts_Order_History/<orderId>-<status>-26/11/2025 07:30 PM` is stored as a document in a sub-collection `11` under a document that does not exist; the same happens for `Spare_Parts_Price_History/<code>_SPH_<date>` | order history and price history screens list top-level documents, so they come back empty. The logs exist but are not where the screens look |
| E.16 | `Spare_Parts_Price_History_Activity` | sorts by the date text, not a real time | even if the data were found, months would sort wrongly |
| E.6 | `Sign_in_Activity` and `Splash_Activity` | sign in checks the password in the database and never signs in to Firebase Authentication; the splash needs a Firebase user and a saved status of "Active", and sign up never saves a status | after the app is closed and opened again the person is sent to the Start screen to log in again; the status "Active" must be written by hand in the database |
| E.7 | `Dashboard` | no case for Super Admin | Super Admin is signed out right after login |
| E.8 | Sign up | role list excludes Owner and Super Admin | those users must be created directly in the database (earlier notes wrongly said anyone could sign up as Owner) |
| E.9 | Job status buttons | Spare Parts Used and Update Repair Status check the role only in the app | no server-side rules in the code |
| E.10 | Passwords | stored and compared as plain text | known security problem |
| E.11 | Update forms | the Workshop form does not save Workshop Repair or Expense (it does not have them) | cycle 3 data (workshop repair) exists only on the Field side |
| E.12 | `New_Job_Activity` | a new customer document is created for every job | duplicate customers |
| E.13 | Bill | discount and final amount are not saved | no record of what was billed except the PDF |
| E.14 | Notifications | `sendPushNotification` only writes a log line | managers are never actually told |

---

## Part F. Not built yet

| Area | Missing |
|---|---|
| Service cycles | quote and customer approval (and a declined outcome), a test-result step, workshop-in and workshop-out statuses, customer sign-off, payment recorded, follow-up call and linked ticket |
| Job | a real Reopened status, a saved discount and invoice number, keeping the engineer after completion, archives, warranty list, reminders that send, reports, customer list |
| Stock | safe quantity updates, a stock history, low-stock alert, stock per person or workshop |
| User | approval before sign in, hashed passwords, attendance and payouts inside the app, a Super Admin dashboard |

The v2 plan for these is in `v2-handoff/docs/` (`10-feature-lifecycles.md`, `04-workflow-and-permissions.md`).
