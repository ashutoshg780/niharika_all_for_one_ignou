# Diagrams

All diagrams are Mermaid. DFDs are in [dfd.md](dfd.md); use-case diagram is in [use-cases.md](use-cases.md); job state machine is in [roles-and-lifecycles.md](roles-and-lifecycles.md).

## 1. Entity-relationship diagram (Firestore, logical)

```mermaid
erDiagram
    USERS ||--o{ JOBS : "assignedEngineer / createdBy"
    CUSTOMERS ||--o{ JOBS : "customerId"
    JOBS ||--o{ JOB_UPDATES : "updates subcollection"
    JOBS ||--o{ SPARE_PARTS_USED : "per engineer + final bill"
    JOBS ||--o{ DETAILED_BILL : "bill items"
    JOBS ||--o{ JOB_MEDIA : "Storage images/audio"
    SPARE_PARTS_STOCK ||--o{ SPARE_PARTS_USED : "itemCode"
    SPARE_PARTS_PRICES ||--o{ PRICE_HISTORY : "code"
    SPARE_PARTS_PRICES ||--o{ DETAILED_BILL : "unit price"
    SPARE_PARTS_ORDERS ||--o{ ORDER_HISTORY : "orderId-status-ts"
    USERS ||--o{ SPARE_PARTS_ORDERS : orderedBy
    COUNTERS ||--o{ JOBS : "generates jobId"

    USERS { string phoneId PK "+91xxxxxxxxxx" string fullName string password string role string status string email string fcmToken }
    JOBS { string jobId PK "doc job.JIDnnnMMyy" string customerId FK string assignedEngineer "name, not id" string complaintType "Field or Workshop, cleared on Complete" string status "New Pending Completed Ended" string contractNo string customerName string make string serialNumber string purchaseDate string warrantyStatus string complaintMethod string complaintText string customerType string issues string description long createdAtTimestamp string complaintDate string completionDate "today plus 7 days" string payment "always 0" string completedBy string lastUpdatedBy }
    CUSTOMERS { string customerId PK string name string contractNo string addedBy }
    JOB_UPDATES { string docName PK "Role:.Name.date.time" string description string make string serialNumber string sparePartsUsed string issues string roleName string expense "Field only" string nextDayRepair string needAnotherEngineer string workshopRepair "Field only" string timestamp }
    SPARE_PARTS_USED { string docId PK "engineerName or Spare_Parts_final_bill" list parts }
    DETAILED_BILL { string autoId PK string itemCode string itemName number quantity number costPerItem }
    SPARE_PARTS_STOCK { string itemCode PK string itemName string stockQuantity "text" string lastUpdatedBy string lastUpdatedOn }
    SPARE_PARTS_PRICES { string code PK string itemName string price "text" string lastUpdatedBy string lastUpdatedOn }
    PRICE_HISTORY { string id PK "code_SPH_date, nested path fault E15" string itemName string price string updatedBy string updatedOn }
    SPARE_PARTS_ORDERS { string orderId PK "SPODR.ddMMyy.HHmm" string orderedBy string orderedOn string status "Pending Partially Arrived Not Arrived Completed" list orderedParts "CODE - Name: qty" }
    ORDER_HISTORY { string id PK "orderId-status-date, nested path fault E15" string orderId string status string timestamp }
    COUNTERS { string docId PK long count }
```

## 2. Component / architecture

```mermaid
flowchart TB
    subgraph Device[Android device]
        UI[Activities + XML layouts]
        HM[HeaderManager]
        AP[AppPreferences]
        ML[ML Kit / Camera / Mic / Speech]
        UI --> HM
        UI --> AP
        UI --> ML
    end
    subgraph Firebase
        FS[(Firestore)]
        ST[(Storage)]
        AU[Auth Phone OTP]
        CR[Crashlytics + Perf + Analytics]
        FM[Messaging FCM]
    end
    UI -->|SDK calls| FS
    UI -->|upload / list| ST
    UI -->|OTP| AU
    UI --> CR
    FM -.->|not wired to server yet| UI
    UI -->|intents| EXT[WhatsApp / Dialer / File picker]
```

## 3. Navigation map

```mermaid
flowchart TD
    SP[Splash] -->|no auth user| ST[Start Screen]
    SP -->|prefs Active| DB[Dashboard]
    SP -->|otherwise| SI[Sign in]
    ST --> SI & SU[Sign up]
    SI --> FP[Forgot password]
    SI --> DB
    SU --> SI
    DB --> NJ[New job] & JL[Jobs list] & SPS[Spare parts stock] & AP[Approvals] & CL[Customer list] & RG[Report] & PR[Profile]
    JL --> JS[Job status]
    JS --> EJ[Edit job]
    JS --> UW[Update workshop] & UF[Update field]
    JS --> SPJ[Spare parts job - admin] & SPU[Spare parts used - engineer]
    JS --> DBL[Detailed bill]
    SPS --> SPO[Order] & SPP[Price]
    SPO --> OH[Order history]
    SPP --> PH[Price history]
```

## 4. Workflow: job from complaint to closure

```mermaid
flowchart TD
    A[Customer complaint: call / walk-in / online] --> B[Manager/Admin/Owner or Workshop eng creates job]
    B --> C[ID from Counters, job + customer saved, status New]
    C --> D[Engineer chosen from the list of Field or Workshop engineers]
    D --> E{Field or Workshop?}
    E -->|Field| F[Engineer contacts customer via WhatsApp/call, visits]
    E -->|Workshop| G[Repair in workshop]
    F --> H[Engineer logs update: issues, photos, voice, expense]
    G --> H
    H --> I{Needs next day / another engineer / workshop?}
    I -->|yes| J[Notify managers - log only today] --> H
    I -->|no| K[Record parts used, stock decremented]
    K --> L[Engineer taps Complete]
    L --> M[Manager+ builds final parts list and detailed bill]
    M --> N{Anything more to do?}
    N -->|yes| O[Manager+ sets Pending, then Edit job: change type, reassign] --> D
    N -->|no| P[End job, status Ended]
```

## 5. Workflow: spare parts procurement

```mermaid
flowchart LR
    A[Set prices] --> B[Create order from price list]
    B --> C[Order saved + history]
    C --> D[Goods received]
    D --> E[Update stock]
    E --> F[Engineer consumes parts on job]
    F --> G[Stock decrement]
    G --> H{Low stock?}
    H -->|yes| B
```

## 6. Workflow: new user onboarding (target design)

```mermaid
flowchart TD
    A[Sign up] --> B[User doc, status Pending]
    B --> C[Owner opens Approve new ID]
    C --> D{Approve?}
    D -->|yes| E[status Active] --> F[User can sign in]
    D -->|no| G[Rejected / deleted]
```
Current code skips B-D: sign-up writes no `status` and sign-in does not check it.

## 7. Sequence: sign in

```mermaid
sequenceDiagram
    actor U as User
    participant SI as Sign_in_Activity
    participant FS as Firestore Users
    participant P as AppPreferences
    U->>SI: phone + password
    SI->>FS: get Users/+91phone
    FS-->>SI: doc (password, role, status)
    SI->>SI: compare password
    SI->>P: save isLogin, phone, name, role, email, status
    SI->>FS: get Users/phone (checkRole)
    SI->>U: open Dashboard
```

## 8. Sequence: create job

```mermaid
sequenceDiagram
    actor M as Manager
    participant NJ as New_Job_Activity
    participant FS as Firestore
    participant ST as Storage
    M->>NJ: open, fill form
    NJ->>FS: get Users where role = Field/Workshop
    M->>NJ: choose engineer, photos, voice
    NJ->>FS: transaction Counters/doc count+1
    FS-->>NJ: JIDnnn (the app adds month and year: JIDnnnMMyy)
    NJ->>ST: upload media
    NJ->>FS: set Jobs/job.JIDnnnMMyy
    NJ->>FS: set Customers/customer.id
    NJ-->>M: Job created
```

## 9. Sequence: engineer update and completion

```mermaid
sequenceDiagram
    actor E as Engineer
    participant JS as Job_Status
    participant UJ as Update_Job_*
    participant SU as Spare_Parts_Used
    participant FS as Firestore
    E->>JS: open job
    JS->>FS: get Jobs/job.id
    E->>UJ: Update repair
    UJ->>FS: set Jobs/job.id/updates/doc
    UJ->>FS: get Users admin roles for fcmToken
    E->>SU: Parts used
    SU->>FS: set Spare_Parts_Used/engineer
    SU->>FS: update Spare_Parts_Stock/code
    E->>JS: Complete
    JS->>FS: update status Completed, clear assignee
```

## 10. Sequence: detailed bill

```mermaid
sequenceDiagram
    actor A as Admin
    participant DB as Detailed_Bill
    participant FS as Firestore
    A->>DB: open for job
    DB->>FS: get Spare_Parts_Prices
    DB->>FS: get Spare_Parts_Used/final_bill
    A->>DB: adjust items, save
    DB->>FS: delete old detailedBill docs
    DB->>FS: add new items
    A->>DB: export
    DB-->>A: file via ACTION_CREATE_DOCUMENT
```

## 11. Class diagram (key types)

```mermaid
classDiagram
    class AppPreferences { +getUserRole() +getName() +getPhone() +getStatus() +getIsLogin() +clearPreferences() }
    class HeaderManager { +init(activity) }
    class Job { jobId customerId customerName assignedEngineer complaintDate completionDate status createdAtTimestamp }
    class SparePartsOrder { orderId orderedBy orderedOn status orderedParts }
    class JobAdapter
    class OrderCardAdapter
    class Dashboard { -role -userName +canViewJob() +loadJobCounts() }
    class Jobs_List_Activity { +canViewJob(job) }
    JobAdapter --> Job
    OrderCardAdapter --> SparePartsOrder
    Dashboard --> AppPreferences
    Dashboard --> HeaderManager
    Jobs_List_Activity --> JobAdapter
    HeaderManager --> AppPreferences
```

## 12. Deployment

```mermaid
flowchart LR
    DEV[Android Studio / Gradle] -->|assembleRelease| APK[APK / AAB]
    APK --> DEVICE[Staff phones Android 10+]
    DEVICE <-->|HTTPS| FB[(Firebase project)]
    DEV -->|google-services.json| FB
```

## 13. Activity diagram: role-gated dashboard

```mermaid
flowchart TD
    A[Dashboard onCreate] --> B{role in prefs?}
    B -->|none| X[Clear prefs, sign out, Start screen]
    B -->|yes| C{which role}
    C -->|Eng Workshop| W[Show jobs, new job, parts bag/workshop, start-end day]
    C -->|Eng Field| F[Show jobs, workshop parts, start-end day]
    C -->|Manager| M[Show job buttons, parts, reminder, report]
    C -->|Admin| AD[Manager set + archives, attendance, order, mail, stats, customers]
    C -->|Owner| O[Admin set + payouts, approvals, minus customers]
    C -->|other incl. Super Admin| X
    W & F & M & AD & O --> L[loadJobCounts]
```

---

## 14. The three service cycles and what the app covers

Green = covered by a screen; yellow = only a photo slot, a flag or a manual workaround; red = not in the app.

```mermaid
flowchart LR
  subgraph C1[Cycle 1: On-site repair]
    a1[Customer calls]:::ok --> a2[Visit and diagnose]:::ok --> a3[Repair on site]:::ok --> a4[Test pump]:::no --> a5[Close and bill]:::ok
  end
  subgraph C2[Cycle 2: Workshop repair]
    b1[Customer brings the pump]:::ok --> b2[Inspect and quote]:::no --> b3[Overhaul in workshop]:::ok --> b4[Test pump]:::no --> b5[Deliver and bill]:::part
  end
  subgraph C3[Cycle 3: Cannot repair on site]
    c1[Visit on site]:::ok --> c2[Needs workshop flag, manager moves job]:::part --> c3[Overhaul in workshop]:::ok --> c4[Test pump]:::no --> c5[Back to site: install and wire]:::part --> c6[Commission and test]:::no --> c7[Handover and bill]:::part
  end
  classDef ok fill:#e3f4ea,stroke:#3a9a70,color:#14532d
  classDef part fill:#fdf3d9,stroke:#d09a2e,color:#7a4a00
  classDef no fill:#fbe4e2,stroke:#c9524b,color:#7f1d1d
```

## 15. Job status as the code really works

```mermaid
stateDiagram-v2
    [*] --> New: Create job
    New --> Pending: Manager+ Update Repair Status
    New --> Completed: Engineer Complete / Manager+
    Pending --> Completed: Engineer Complete / Manager+
    Completed --> Ended: Manager+ End
    Completed --> Pending: Manager+ Update Repair Status
    Ended --> Pending: Manager+ Update Repair Status
    Ended --> [*]
    note right of Completed: Engineer Complete also clears assignedEngineer and complaintType
```

`Edit job` and `Reopen` never change the status.

## 16. Sequence: a job that cannot be repaired on site (cycle 3, done by hand)

```mermaid
sequenceDiagram
    actor FE as Field engineer
    actor MG as Manager
    actor WE as Workshop engineer
    participant FS as Firestore
    FE->>FS: updates/<doc>: workshopRepair = Needed
    FE-->>MG: notification only written to the log
    MG->>FS: read Jobs and updates
    MG->>FS: Edit job: complaintType = Workshop, assignedEngineer = Workshop engineer
    WE->>FS: updates/<doc>: Pump Received photo, parts, Pump Handover photo
    WE->>FS: Complete: status Completed, clear engineer and type
    MG->>FS: Update Repair Status: Pending
    MG->>FS: Edit job: complaintType = Field, assignedEngineer = Field engineer
    FE->>FS: updates/<doc>: install and wire
    FE->>FS: Complete
    MG->>FS: Detailed bill, then End
```

## 17. Activity: create job

```mermaid
flowchart TD
  S([Tap New Job]) --> F[Fill customer, contract no, customer type, complaint method and type]
  F --> E[Choose Field or Workshop, pick the engineer from the list]
  E --> P[Make and SL No: type or read from a photo, then purchase date and warranty]
  P --> I[Tick problems, issue description by typing or voice]
  I --> PH[Take up to 6 photos: pump initial, close-up, meter, bill copy, extra equipment, other]
  PH --> C{All required fields filled?}
  C -->|no| M[Toast: Missing list] --> F
  C -->|yes| N[Counters transaction: JID and CID numbers, add MMyy]
  N --> U[Upload photos, then audio]
  U --> W[Write Jobs doc, status New, completion date plus 7 days]
  W --> CU[Write a new Customers doc]
  CU --> X([Close screen])
```

## 18. Activity: engineer update

```mermaid
flowchart TD
  S([Open Update Repair Status]) --> L[Form filled from the job]
  L --> E[Edit warranty, problems, description, make, serial number, spare parts text]
  E --> F{Field engineer?}
  F -->|yes| W[Also Workshop Repair and Expense]
  F -->|no| Q
  W --> Q[Next-day repair, another engineer: Needed or Not-Needed]
  Q --> N{Any set to Needed?}
  N -->|yes| LOG[Notify managers: only a log line]
  N -->|no| PH
  LOG --> PH[Up to 9 photo cards and optional voice note]
  PH --> U[Update Job: upload photos and audio]
  U --> D[Add one document to Jobs/job/updates]
  D --> X([Close screen: status unchanged])
```

## 19. Activity: save parts used on a job

```mermaid
flowchart TD
  A([Done pressed]) --> B[Add up quantities per part code, drop empty rows]
  B --> C{Any part left?}
  C -->|no| N[Toast: No parts to save]
  C -->|yes| D[Write the engineer's list to Spare_Parts_Used/Role: Name]
  D --> E[For each part: difference = saved before minus now]
  E --> F[Stock = stock + difference, never below 0]
  F --> G[Add every engineer's list into Spare_Parts_final_bill]
  G --> H([Reload the table])
```

## 20. Activity: receive an order (Stock screen)

```mermaid
flowchart TD
  O([Order card on the Stock screen]) --> B{Button}
  B -->|Arrived| A1[status Completed, log line]
  A1 --> A2[Add every ordered quantity to stock]
  A2 --> A3[Empty the order's parts list, order leaves the list]
  B -->|Partial| P1[Type received quantity per part]
  P1 --> P2[status Partially Arrived, log line]
  P2 --> P3[Add received quantities to stock, never more than ordered]
  P3 --> P4[Keep the remaining quantity on the order, keep parts not received]
  B -->|Not Arrived| N1[status Not Arrived, log line, stock unchanged]
```

## 21. Decision: who sees a job

```mermaid
flowchart TD
  J[Job] --> R{Role}
  R -->|Manager, Admin, Super Admin, Owner| Y[Shown]
  R -->|Engineer Workshop or Field| A{assignedEngineer equals my name?}
  A -->|no| N[Hidden]
  A -->|yes| T{Where?}
  T -->|Jobs list| Y2[Shown, type is not really checked E.1]
  T -->|Dashboard counts| T2{complaintType equals my type?}
  T2 -->|yes| Y3[Counted]
  T2 -->|no| N2[Not counted]
```

## 22. Decision: job card colour and timeline

```mermaid
flowchart TD
  S[status] --> C{status}
  C -->|Completed| G[card green, timeline 3 dots green, 4th yellow, or red if more than 7 days past the completion date]
  C -->|New| N{complaint older than 7 days?}
  N -->|yes| R[card red]
  N -->|no| Y[card yellow]
  C -->|Pending| P{complaint older than 7 days?}
  P -->|yes| R
  P -->|no| O[card orange]
  C -->|Ended| E[card grey, all 5 dots green]
```

## 23. Sequence: splash and sign in (what really happens)

```mermaid
sequenceDiagram
    actor U as User
    participant SP as Splash
    participant FA as Firebase Auth
    participant SI as Sign_in
    participant FS as Firestore
    participant DB as Dashboard
    SP->>FA: currentUser?
    alt no Firebase user (normal after sign in, E.6)
        SP-->>U: Session expired, Start screen
        U->>SI: mobile and password
        SI->>FS: read Users/+91 mobile
        FS-->>SI: stored password, role, status
        SI->>SI: same text? save session on phone
        SI->>DB: open (status is not checked)
    else Firebase user exists (after the forgot-password SMS)
        SP->>SP: saved status equals Active?
        SP->>DB: yes: Dashboard, no: Sign in
    end
```

## 24. Where the data lives

```mermaid
flowchart LR
  subgraph Firestore
    U[Users]
    J[Jobs] --> JU[updates]
    J --> SPU[Spare_Parts_Used]
    J --> DBL[detailedBill]
    C[Customers]
    CN[Counters]
    ST[Spare_Parts_Stock]
    PR[Spare_Parts_Prices]
    PH[Spare_Parts_Price_History]
    OR[Spare_Parts_Orders]
    OH[Spare_Parts_Order_History]
  end
  subgraph Storage
    IM[Jobs/job.id/images]
    RC[Jobs/job.id/recordings]
  end
  subgraph Phone
    PF[SharedPreferences: login, role, name, phone, status]
  end
```
