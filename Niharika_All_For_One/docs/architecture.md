# Architecture

## Overview
Single-module Android app, Activity-per-screen, no DI/MVVM layer. Activities talk to Firebase directly (Firestore `get/set/update`, `runTransaction`). Session state is cached in SharedPreferences via `AppPreferences`.

## Startup / auth flow
1. `Splash_Activity` (2.5 s) checks `FirebaseAuth.currentUser`; null -> `Start_Screen_Activity`.
2. If `AppPreferences.isLogin && status == "Active"` -> `Dashboard`, else `Sign_in_Activity`.
3. `Sign_in_Activity` reads `Users/+91<phone>`, compares the entered password with the stored `password` field, saves name/role/email/status to prefs, then opens `Dashboard`.
4. `Sign_up_Activity` writes a `Users` doc with fullName, phoneNumber, password and role (Manager, Engineer (Workshop), Engineer (Field) or Admin). **No `status` is saved.** `Approvals_Activity` is a stub, so nothing ever sets `Active`; it has to be written by hand in the database.
5. Logout (`HeaderManager`) signs out of Firebase and clears prefs.

Note: the splash needs a Firebase Auth user, but `Sign_in_Activity` never signs in to Firebase Auth (it only compares the password). A Firebase user exists only after the forgot-password SMS code. So after the app is closed and opened again the splash normally shows "Session expired" and the Start screen (fault E.6 in [three-lifecycles.md](three-lifecycles.md)).

## Roles
`Owner`, `Super Admin`, `Admin`, `Manager`, `Engineer (Field)`, `Engineer (Workshop)`.
`Dashboard.kt` shows/hides cards and buttons per role and routes to feature screens. Role-specific `Dashboard_*_Activity` classes still exist and are registered in the manifest.

## Feature areas
- **Jobs**: create (`New_Job_Activity`), list (`Jobs_List_Activity` + `JobAdapter`), edit, status, engineer updates (field / workshop), photos to Storage, detailed bill.
- **Spare parts**: stock, prices (+history), orders (+history), parts used per job.
- **Admin**: approvals of new IDs, customer list, reports, payouts, attendance (stub).

## Shared pieces
- `HeaderManager` - header bar with profile and logout.
- `AppPreferences` - session cache.
- Job IDs generated with a Firestore transaction on `Counters/<docId>` (`count`, formatted `prefix%03d`).

## The three service cycles in the structure
The job is one `Jobs/job.<id>` document. The business cycles (on-site repair, workshop repair, on-site repair that must go to the workshop and come back) are not separate objects in the app: the **Complaint Type** (Field or Workshop) and the **assigned engineer** on the job decide who works on it, and the engineer updates (`Jobs/<job>/updates`) are the only record of what happened at each stage. See [three-lifecycles.md](three-lifecycles.md) parts A and B.

## Data access pattern
No repository layer: every Activity creates `FirebaseFirestore.getInstance()` and reads or writes directly. The whole `Jobs` collection is downloaded by the dashboard and the jobs list and filtered on the phone. Photos are uploaded to Storage before the Firestore write; if an upload fails the user sees a toast and the Firestore write may still run (voice upload) or not (photos).
