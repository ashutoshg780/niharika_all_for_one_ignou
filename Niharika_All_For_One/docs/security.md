# Security

## Current findings
| # | Issue | Where | Severity |
|---|---|---|---|
| 1 | Passwords stored and compared in plain text | `Users.password`, Sign_in/Sign_up/Forget_Password | Critical |
| 2 | Login does not create a Firebase Auth session, so Firestore rules cannot identify the user | Sign_in_Activity | Critical |
| 3 | Role and status trusted from SharedPreferences | all screens | High |
| 4 | Whole `Jobs` collection downloaded to every device | Dashboard, Jobs_List | High |
| 5 | All activities `exported="true"` | AndroidManifest | Medium |
| 6 | `allowBackup=true`, release not minified | build/manifest | Medium |
| 7 | `google-services.json`, `.idea`, zip/docx committed | repo | Low-Medium |
| 8 | `Sign_up` lets the user pick Admin, Manager or either Engineer role with no approval and no status check (Owner and Super Admin are not in the list). `Approvals_Activity` is a stub | Sign_up_Activity | High |
| 9 | Sensitive data logged (phone, role) with `Log.d` | Sign_in, Dashboard | Low |

## Target design
1. Use Firebase Auth (phone OTP or email/password). Store only profile data in `Users/<uid>`.
2. Role assigned by Owner (custom claim set by a Cloud Function, or `Users/<uid>.role` that only Owner can write). Sign-up creates `status = Pending`.
3. Query jobs server-side and enforce with rules.
4. Set `exported=false` except Splash; enable R8 and `allowBackup=false`.

## Sketch of Firestore rules (adapt to the final user model)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    function signedIn() { return request.auth != null; }
    function me() { return get(/databases/$(db)/documents/Users/$(request.auth.uid)).data; }
    function active() { return signedIn() && me().status == 'Active'; }
    function isAdmin() { return active() && me().role in ['Manager','Admin','Super Admin','Owner']; }
    function isOwner() { return active() && me().role in ['Owner','Super Admin']; }

    match /Users/{id} {
      allow read: if signedIn() && (request.auth.uid == id || isAdmin());
      allow create: if signedIn() && request.resource.data.status == 'Pending';
      allow update: if isOwner() || (request.auth.uid == id
          && !request.resource.data.diff(resource.data).affectedKeys().hasAny(['role','status']));
    }
    match /Jobs/{id} {
      allow read: if isAdmin() || (active() && resource.data.assignedEngineer == me().fullName);
      allow create, delete: if isAdmin();
      allow update: if isAdmin() || (active() && resource.data.assignedEngineer == me().fullName);
      match /{sub=**} { allow read, write: if active(); }
    }
    match /Spare_Parts_{any}/{doc=**} { allow read: if active(); allow write: if isAdmin(); }
    match /Customers/{id} { allow read, write: if isAdmin(); }
    match /Counters/{id} { allow read, write: if isAdmin(); }
  }
}
```
Engineers write stock when recording parts used; move that to a Cloud Function or allow a narrow engineer rule.

## Storage rules
Allow read/write on `Jobs/{job}/**` only for signed-in active users; limit size and content type.
