# Glossary

| Term | Meaning |
|---|---|
| Job / complaint | A customer service request; ID like `JID004` + month and year, for example `JID0041125`, doc `job.<id>` |
| Field engineer | Visits the customer site |
| Workshop engineer | Repairs equipment at the workshop |
| Contract No | Customer phone number used for WhatsApp/call (`contractNo`) |
| Complaint method | Online, By Mobile Call, Walk-in, Other |
| Warranty status | Warranty / out of warranty flag chosen at job creation |
| Final bill (parts) | `Spare_Parts_Used/Spare_Parts_final_bill`, consolidated parts list |
| Detailed bill | Priced bill in `Jobs/<job>/detailedBill` |
| Ended | Closed job; Completed means engineer finished but not yet closed |
| Stub | Screen present with only user check, no feature |

# Contributing

## Workflow
- Branch from `main` (current dev branch `ashutosh_dev`), small commits, open a PR.
- Run `.\gradlew assembleDebug` and `.\gradlew test` before pushing.

## Code conventions
- Kotlin, 4-space indent, ViewBinding or `findViewById` consistent per file.
- Activity classes named `Foo_Bar_Activity`, layouts `activity_foo_bar.xml`.
- New role-based rules go in one shared helper (not copied into each Activity); reuse `AppPreferences`.
- No plaintext secrets, tokens, or real phone numbers in code, logs or commits.
- Comments in English.

## Adding a feature checklist
1. Which roles can use it? Update the matrix in [roles-and-lifecycles.md](roles-and-lifecycles.md).
2. Which Firestore paths does it touch? Update [data-model.md](data-model.md) and security rules.
3. Register the Activity in the manifest with `exported=false`.
4. Add a use case row in [use-cases.md](use-cases.md) and update diagrams if flows change.

# Roadmap (from findings)
1. Fix Super Admin dashboard; enforce `status`.
2. Firebase Auth migration and rules.
3. Implement approvals, customer list, reports, payouts, attendance, start/end day.
4. Real push notifications (Cloud Function with FCM).
5. Server-side queries and pagination for jobs.
6. Extract ViewModel/repository layer; add tests.
7. Remove dead code (legacy dashboards, commented blocks, `ui/theme` template).
