# Requirements guide

## Functional requirements by role

| Req | Statement | Roles | Implemented |
|---|---|---|---|
| FR-1 | Users register with phone, name, password, role | all | yes |
| FR-2 | Users sign in with phone + password and stay signed in | all | yes |
| FR-3 | Only `Active` users may enter the app | all | partial (checked only at Splash, not at sign-in) |
| FR-4 | Owner approves new IDs | Owner | no (stub) |
| FR-5 | Dashboard shows role-specific actions and pending/completed counts | all | yes, Super Admin missing |
| FR-6 | Engineers see only the jobs assigned to them by name; others see all | all | partial: the **list** ignores the Field or Workshop type (it only tests that the id starts with JID), the dashboard counts do use the type |
| FR-7 | Create job with auto ID (JID + 3 digits + month and year), a customer record, 7-day target date, complaint method and type, warranty, six photos | Workshop eng, Manager, Admin, Owner | yes; a new customer record is made for every job |
| FR-8 | Attach photos and voice note / speech-to-text to jobs | create, edit, update | yes |
| FR-9 | Engineers log repair updates and flag next-day/another-engineer/workshop needs | Engineers | yes; push notification not sent |
| FR-10 | Record spare parts used per job and decrement stock | Engineers, Manager+ | yes |
| FR-11 | Manage stock, prices (with history), and orders (with history) | any role that reaches the screen (no role check on the screens) | partial: stock edits do not reach the part documents (E.4); price and order history are stored where the history screens do not look (E.15) |
| FR-12 | Produce a detailed bill per job and export it | Manager+ | yes |
| FR-13 | Contact customer by WhatsApp / call | Field eng, Manager+ | yes |
| FR-14 | Reports, payouts, attendance, statistics, customer list, archives, warranty list, write mail, send reminder | Manager+/Owner | no (stubs or messages; Send Reminder opens the jobs list; attendance links to the separate Attendance app) |
| FR-15 | **Cycle 1, on-site repair:** create a Field job, contact the customer, diagnose and repair on site, bill, close | Manager+, Field engineer | yes, without quote, test result, sign-off or payment steps |
| FR-16 | **Cycle 2, workshop repair:** the customer brings the pump; create a Workshop job, Pump Received photo, repair, Pump Handover photo, bill, close | Manager+, Workshop engineer | partly: no quote or approval, no test result, no delivery sign-off |
| FR-17 | **Cycle 3, cannot repair on site:** move the job from Field to Workshop and back, then install and wire | Manager+, both engineers | partly, by hand: Workshop Repair flag, then Edit job to change type and engineer; no status for where the pump is |
| FR-18 | Quote, customer approval or decline, test result, payment record, follow-up call with a linked ticket | Manager+ | no |

## Non-functional / platform requirements
- Android 10+ (minSdk 29), internet required (no offline design beyond Firestore cache).
- Permissions: CAMERA, RECORD_AUDIO, INTERNET; FileProvider for camera output.
- Firebase project with Firestore, Auth (Phone), Storage, Crashlytics, Performance, Messaging; `google-services.json`.
- Counters docs must exist in `Counters` (the transaction does `update`, which fails if the doc is missing).
- Firestore security rules must enforce role and ownership server-side (the client currently trusts prefs).

## Fetch summary (where each screen reads/writes)

| Data store | Read by | Written by |
|---|---|---|
| Users | every screen (name and role for the header), Sign_in, New/Edit job (engineer lists), Forget_Password, Update_Job (manager tokens) | Sign_up, Forget_Password |
| Jobs | Dashboard (all), Jobs_List (all), Job_Status, Edit, Update_Job_*, Detailed_Bill | New_Job, Edit_Job, Job_Status |
| Jobs/updates | Edit_Job | Update_Job_* |
| Jobs/Spare_Parts_Used | Spare_Parts_Used, Spare_Parts_Job, Detailed_Bill | Spare_Parts_Used (own list and the combined final list), Spare_Parts_Job (final list) |
| Jobs/detailedBill | - | Detailed_Bill |
| Customers | (Customer_List stub) | New_Job |
| Counters | New_Job | New_Job (transaction) |
| Spare_Parts_Stock | Stock, Used, Job | Stock, Used, Job |
| Spare_Parts_Prices (+History) | Order, Detailed_Bill, Price; Price_History (finds nothing, E.15) | Price |
| Spare_Parts_Orders (+History) | Stock (recent orders); Order_History (finds nothing, E.15) | Order (create), OrderCardAdapter on the Stock screen (status, stock, history) |
| Storage `Jobs/job.<id>/images` and `recordings` | Edit_Job (listAll, manager photos only) | New_Job, Edit_Job, Update_Job_* |

## Cross-cutting issues to resolve before building more
1. Add `Super Admin` to `Dashboard`.
2. Add `status = Pending` on sign-up and enforce `Active` at sign-in; build `Approvals_Activity`.
3. Replace plaintext passwords with Firebase Auth.
4. `Dashboard`/`Jobs_List` read the whole `Jobs` collection and filter on the client; use queries (`whereEqualTo("assignedEngineer", name)`) and rules.
5. Unify stock model (`master.stockList` vs per-item docs).
6. Implement real FCM sending (server/Cloud Function); current code only logs.
7. Engineer "Complete" wipes `assignedEngineer`, losing who did the job except `completedBy`.

8. Sign-in must also sign in to Firebase Authentication, or the splash sends everyone to the Start screen on every launch (E.6). Sign-up must save a status so that approval means something.
9. Fix the history writes: use a document id without `/` (E.15), and make the history screens read the fields the logs really have.
10. Add the job steps the business needs: quote, approval, test result, pump location status (at site, in workshop, back at site), payment, follow-up. See three-lifecycles.md part A.1.

The fault numbers (E.x) refer to part E of [three-lifecycles.md](three-lifecycles.md).
