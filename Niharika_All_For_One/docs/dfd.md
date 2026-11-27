# Data Flow Diagrams

Mermaid diagrams (render in GitHub / Android Studio Markdown preview). Data stores: D1 Users, D2 Jobs (+ subcollections `updates`, `Spare_Parts_Used`, `detailedBill`), D3 Customers, D4 Counters, D5 Spare_Parts_Stock, D6 Spare_Parts_Prices (+ history), D7 Spare_Parts_Orders (+ history), D8 Firebase Storage, D9 local SharedPreferences.

## Level 0 - Context

```mermaid
flowchart LR
    EW[Engineer Workshop] & EF[Engineer Field] & MG[Manager] & AD[Admin] & OW[Owner] & SA[Super Admin] <-->|credentials, jobs, parts, status| APP((Niharika App))
    APP <-->|read/write| FB[(Firebase: Firestore, Auth, Storage)]
    APP -->|wa.me, tel intents| CU[Customer]
    APP -->|OTP request| SMS[Firebase Phone Auth]
```

## Level 1 - System

```mermaid
flowchart TB
    U[User] -->|phone+password| P1[1 Authenticate]
    P1 <-->|R users| D1[(D1 Users)]
    P1 -->|session| D9[(D9 Prefs)]
    D9 --> P2[2 Role dashboard]
    P2 -->|R all jobs, filter by role| D2[(D2 Jobs)]
    P2 --> P3[3 Job management]
    P2 --> P4[4 Spare parts]
    P2 --> P5[5 Admin functions]
    P3 <-->|job, updates| D2
    P3 <-->|customer| D3[(D3 Customers)]
    P3 -->|next id| D4[(D4 Counters)]
    P3 -->|photos, audio| D8[(D8 Storage)]
    P3 -->|read engineers| D1
    P4 <--> D5[(D5 Stock)]
    P4 <--> D6[(D6 Prices+History)]
    P4 <--> D7[(D7 Orders+History)]
    P4 -->|parts used, final bill| D2
    P5 -->|approve, reports, payouts: stubs| D1
```

## Level 2 - Authentication (all roles)

```mermaid
flowchart LR
    U[User] -->|name, phone, password, role| S1[Sign up]
    S1 -->|R exists?| D1[(Users)]
    S1 -->|W user doc| D1
    U -->|phone, password| S2[Sign in]
    D1 -->|stored password, role, status| S2
    S2 -->|session| D9[(Prefs)]
    U -->|phone| S3[Forgot password]
    S3 -->|OTP| FA[Firebase Phone Auth]
    S3 -->|W new password| D1
```

## Level 2 - Engineer (Workshop / Field)

```mermaid
flowchart TB
    E[Engineer] --> A[List assigned jobs]
    D2[(Jobs)] -->|R filtered: assignedEngineer = me (type is not really checked)| A
    A -->|jobId| B[Job status]
    B -->|R job doc| D2
    B --> C[Update repair]
    C -->|photos, voice| D8[(Storage)]
    C -->|W updates/<doc>| D2
    C -.->|"notify admins if flags set, log only"| D1[(Users fcmToken)]
    B --> P[Parts used]
    D5[(Stock)] -->|R items| P
    P -->|W Spare_Parts_Used/<engineer>| D2
    P -->|W decrement qty| D5
    B --> X[Complete]
    X -->|W status=Completed, clear assignee| D2
    B -.->|Field only| W[WhatsApp / Call customer]
```

## Level 2 - Manager

```mermaid
flowchart TB
    M[Manager] --> N[New job]
    D1[(Users)] -->|R engineers by role| N
    D4[(Counters)] -->|txn next id| N
    N -->|W job| D2[(Jobs)]
    N -->|W customer| D3[(Customers)]
    N -->|images, audio| D8[(Storage)]
    M --> L[All jobs list]
    D2 -->|R all| L
    L --> ST[Job status]
    ST -->|W Pending/Completed/Ended| D2
    ST --> ED[Edit / reopen / reassign]
    ED <-->|R/W job, R updates, R images| D2
    ST --> SP[Spare parts for job]
    SP <--> D5[(Stock)]
    SP -->|W final bill parts| D2
    ST --> BL[Detailed bill]
    D6[(Prices)] -->|R| BL
    BL -->|W detailedBill, export file| D2
```

## Level 2 - Admin

Includes everything in the Manager diagram plus:

```mermaid
flowchart TB
    A[Admin] --> PR[Price list]
    PR -->|W price| D6[(Prices)]
    PR -->|W history| D6H[(Price History)]
    A --> OR[Order spare parts]
    D6 -->|R item list| OR
    OR -->|W order| D7[(Orders)]
    A --> OH[Order history]
    D7H[(Order History)] -->|R| OH
    A --> ST[Stock]
    ST <--> D5[(Stock)]
    A -.-> CL[Customer list - stub]
    D3[(Customers)] -.-> CL
    A -.-> AT[Attendance / Statistics / Warranty / Archives - no logic yet]
```

## Level 2 - Owner

Manager + Admin flows (minus customer list), plus:

```mermaid
flowchart TB
    O[Owner] -.-> AP[Approve new ID - stub]
    D1[(Users: status Pending)] -.->|R pending| AP
    AP -.->|"W status Active, not implemented"| D1
    O -.-> PY[Payouts - stub]
    O --> RP[Generate report - stub]
```

## Level 2 - Super Admin

Same job flows as Manager/Admin (list, status, edit), but `Dashboard` rejects the role, so the entry point is currently unreachable.

## Level 2 - Service cycles (job data over the whole job)

```mermaid
flowchart TB
    CU[Customer] -->|call, walk-in, brings the pump| N[1 Create job]
    N -->|JID and CID| D4[(Counters)]
    N -->|job status New| D2[(Jobs)]
    N -->|customer| D3[(Customers)]
    N -->|photos, voice| D8[(Storage)]
    D2 -->|assigned jobs| EN[2 Engineer: visit or workshop work]
    EN -->|update, flags| D2U[(Jobs/updates)]
    EN -->|photos| D8
    EN -->|parts used| SP[3 Parts used]
    D5[(Stock)] --> SP
    SP -->|parts list, stock minus| D2P[(Jobs/Spare_Parts_Used)]
    SP --> D5
    EN -->|Complete: status, clear engineer| D2
    D2U --> MG[4 Manager review and Edit job]
    MG -->|change type, reassign, Pending| D2
    D2P --> BL[5 Detailed bill]
    D6[(Prices)] --> BL
    BL -->|lines| D2B[(Jobs/detailedBill)]
    BL -->|PDF| CU
    MG -->|End: status Ended| D2
```

## Level 2 - Receive an order

```mermaid
flowchart TB
    U[Person at the Stock screen] --> R[Order card: Arrived, Partial, Not Arrived]
    D7[(Orders: status not Completed, latest 5)] --> R
    R -->|new status, remaining parts| D7
    R -->|"log line, nested path"| D7H[(Order History)]
    R -->|add received quantities| D5[(Stock)]
```

## Level 2 - Edit job

```mermaid
flowchart TB
    M[Manager, Admin, Owner] --> E[Edit job]
    D2[(Jobs)] -->|prefill| E
    D2U[(Jobs/updates)] -->|show each engineer update| E
    D8[(Storage images)] -->|manager photos only| E
    D1[(Users)] -->|engineer list| E
    E -->|details, assignedEngineer, lastUpdated| D2
    E -->|new photos, voice| D8
```
