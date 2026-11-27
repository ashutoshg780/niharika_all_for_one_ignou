# Screens (Activities)

Every screen is one Activity named `Foo_Bar_Activity` with a layout `activity_foo_bar.xml`. All screens except Start, Sign in, Sign up and Forgot password show the shared header: company title, "Role: Name", a back arrow and a logout icon. Logout clears the saved session and signs out of Firebase.

Legend: **Built** works; **Partly** some of it works; **Stub** a header with no logic; **Legacy** old, not on the live path. The cycles in which each screen is used are in [three-lifecycles.md](three-lifecycles.md).

## 1. Start and sign in

| Screen | Purpose and exact behaviour | Reads / writes | Status |
|---|---|---|---|
| `Splash_Activity` | shows for 2.5 s. No Firebase user: toast "Session expired" and Start screen. User present and saved status Active: Dashboard, else Sign in | reads Firebase Auth and the saved session | Built |
| `Start_Screen_Activity` | two buttons: **Login**, **Sign up** | none | Built |
| `Sign_in_Activity` | mobile (the app adds +91) and password; **Forgot password** and **Sign up** links. Empty fields: "Please enter phone number and password". Wrong password: "Incorrect Password". No document: "Account does not exist!". Success saves phone, name, role, email, status to the phone and opens the Dashboard (status is **not** checked) | R `Users/+91<mobile>` | Built |
| `Sign_up_Activity` | Full name, mobile, password, confirm, **Role** (Manager, Engineer (Workshop), Engineer (Field), Admin). Rules: all fields required, password 6+ characters, passwords equal, mobile not already used | R then W `Users/+91<mobile>` {fullName, phoneNumber, password, role} | Built |
| `Forget_Password_Activity` | step 1 mobile -> **Get OTP** (checks the mobile exists, then sends an SMS code, 60 s timeout, auto-fills if the SMS is read); step 2 **Verify**; step 3 new password and confirm -> **Update**. Fields unlock one step at a time | R `Users`, Firebase phone auth, W `Users.password` | Built |

## 2. Dashboard

| Screen | Purpose | Status |
|---|---|---|
| `Dashboard` | the live dashboard. Counts (Pending, Completed) and role-specific buttons, see the table in three-lifecycles.md part D. Sends a person with an unknown or missing role back to the Start screen; **Super Admin has no case and is signed out** | Built |
| `Dashboard_Admin_Activity`, `_Manager_`, `_SuperAdmin_or_Owner_`, `_Engineer_Field_`, `_Engineer_Workshop_` | the older per-role dashboards. Still registered but nothing opens them (their calls in `Sign_in` and `Splash` are commented out) | Legacy |

## 3. Jobs

| Screen | Purpose and exact behaviour | Reads / writes | Status |
|---|---|---|---|
| `New_Job_Activity` | create a job. 13 form items, see three-lifecycles.md B.1. Camera text reading on Make and SL No, voice typing on the free complaint text and the issue description, 6 photo cards | `Counters/jobCounter`, `Counters/customerCounter`; W `Jobs/job.<id>`, `Customers/customer.<id>`; Storage `Jobs/job.<id>/images`, `.../recordings` | Built |
| `New_Job_Activity_check` | a commented-out copy of the order card adapter. No live code | | Legacy |
| `Jobs_List_Activity` | list of job cards with colour by status and age. Tap opens Job status | R `Jobs` (all, newest first) | Built |
| `Job_Status_Activity` | job details, five-dot timeline, icons (Edit, WhatsApp, Call) and four buttons that depend on role | R `Jobs/job.<id>`; W `status` (and completedBy, assignedEngineer, complaintType on Complete) | Built |
| `Edit_Job_Activity` | the Create form filled with the job, plus Job ID, plus a read-only block per engineer update, plus the manager photos. **Update Job** saves; no required-field check; never changes the status | R `Jobs/job.<id>`, `Jobs/job.<id>/updates`, Storage list; W `Jobs/job.<id>`, Storage | Built |
| `Update_Job_Engineer_Field_Activity` | Field engineer's update: warranty, issues, description, make and SL No (camera), spare parts text (voice), next-day repair, another engineer, **workshop repair**, **expense**, 9 photo cards | W `Jobs/job.<id>/updates/<Role.Name.date.time>`, Storage | Built |
| `Update_Job_Engineer_Workshop_Activity` | same without workshop repair and expense; photo cards are Pump Received, Accessories, Faulty Part #1 and #2, Spare Part #1 to #3, Other, Pump Handover | same | Built |
| `Spare_Parts_Used_Activity` | engineer's parts table for a job; Add/Remove then Done; long press removes a row | W `Spare_Parts_Used/<Role: Name>`, `Spare_Parts_Used/Spare_Parts_final_bill`, `Spare_Parts_Stock/<code>` | Built |
| `Spare_Parts_Job_Activity` | manager's version: edits the combined final list directly; buttons to Price list and Stock; refuses to push stock below zero | W `Spare_Parts_Used/Spare_Parts_final_bill`, stock | Built |
| `Detailed_Bill_Activity` | bill table (Item Code, Item, Quantity, Cost, Total), **Mismatch** (edit mode), **Discount**, **Update Bill**, **Finalize Bill** (also makes the PDF) | R prices, final list; W `Jobs/job.<id>/detailedBill` | Built |

## 4. Spare parts

| Screen | Purpose and exact behaviour | Reads / writes | Status |
|---|---|---|---|
| `Spare_Parts_Stock_Activity` | stock table (Code, Item, Qty), **Add / Remove** edit mode, buttons **Parts Order** and **Price List**, and the 5 latest orders not yet Completed as cards with **Arrived**, **Partial**, **Not Arrived** | R `Spare_Parts_Stock`, `Spare_Parts_Orders`; W (the Done button) `Spare_Parts_Stock/master` (see fault E.4) | Partly |
| `OrderCardAdapter` | the order card behaviour: full or partial receiving (adds to stock), status, log line | W `Spare_Parts_Orders`, `Spare_Parts_Order_History`, `Spare_Parts_Stock` | Built |
| `Spare_Parts_Order_Activity` | pick part and quantity per row from the price list, add and remove rows, **place order**; buttons to Price list and Order history | R `Spare_Parts_Prices`; W `Spare_Parts_Orders/SPODR.<ddMMyy>.<HHmm>` | Built |
| `Spare_Parts_Order_History_Activity` | table Item Code, Item, Qty, Status, Ordered On | R `Spare_Parts_Order_History` (shows nothing useful, E.5 and E.15) | Partly |
| `Spare_Parts_Price_Activity` | price table: edit a price or add a part; buttons to Order and Price history | R, W `Spare_Parts_Prices/<code>`, history | Built |
| `Spare_Parts_Price_History_Activity` | table of price changes, newest first | R `Spare_Parts_Price_History` (empty, E.15) | Partly |

## 5. Other

| Screen | Purpose | Status |
|---|---|---|
| `Approvals_Activity` | meant for the Owner to approve new users | Stub |
| `Customer_List_Activity` | meant to list customers | Stub |
| `Report_Generation_Activity` | meant to generate reports | Stub |
| `Payouts_Activity` | meant for payouts. **Nothing opens it**: the dashboard Payouts button opens `Profile_Activity` | Stub |
| `Profile_Activity` | meant to show the user; opened by the header picture and by the Payouts button | Stub |
| `Attendance_Activity`, `ID_Status_Activity`, `ID_Complete_Activity` | empty screens, nothing opens them | Stub |
| `ui/theme/MainActivity` and the Home / Dashboard / Notifications fragments | leftover Android template, not part of the flow | Legacy |

## 6. Navigation map

```
Splash -> Start -> Sign in -> Dashboard
                -> Sign up -> Sign in
Sign in -> Forgot password -> Sign in
Dashboard -> New job
          -> Jobs list -> Job status -> Edit job
                                     -> Update job (Field or Workshop)
                                     -> Spare parts used (engineer) / Spare parts for job (manager) -> Price list, Stock
                                     -> Detailed bill -> PDF
          -> Spare parts (Stock) -> Parts order -> Price list -> Price history
                                              -> Order history
          -> Reports, Customer list, Approvals, Profile (stubs)
          -> Attendance app on Google Play (outside link)
```
