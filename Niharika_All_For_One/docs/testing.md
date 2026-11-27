# Testing

## Current state
Only template tests exist: `ExampleUnitTest`, `ExampleInstrumentedTest`.

## Recommended plan
| Level | What | Tooling |
|---|---|---|
| Unit | `canViewJob` (Dashboard and Jobs_List) by role; status to count mapping; job ID formatting (`prefix%03d`); date parsing (`dd/MM/yy`) | JUnit4 (move logic out of Activities first) |
| Firebase | Firestore rules per role (table below) | Firebase Emulator + `@firebase/rules-unit-testing` |
| Instrumented | Sign in, dashboard per role, create job, update, complete | Espresso, emulator with seeded Firestore |
| Manual | camera, mic, speech, WhatsApp/dialer intents, export bill | device |

## Role test matrix
| Case | Workshop | Field | Manager | Admin | Owner | Super Admin |
|---|---|---|---|---|---|---|
| Dashboard opens | pass | pass | pass | pass | pass | **currently fails** |
| Create job | pass | no button | pass | pass | pass | n/a |
| Sees others' jobs | no | no | yes | yes | yes | yes |
| Edit job | hidden | hidden | yes | yes | yes | yes |
| Detailed bill | hidden | hidden | yes | yes | yes | yes |
| WhatsApp/call | hidden | yes | yes | yes | yes | yes |
| Complete job | yes | yes | via status dialog | same | same | same |
| Approve IDs | no | no | no | no | yes (stub) | - |

## Seed data
Create one user per role (`Users/+91...`, status `Active`), the two `Counters` docs `jobCounter` and `customerCounter` each with `count: 0` (the transaction uses update, so the docs must exist), a few `Spare_Parts_Stock`/`Spare_Parts_Prices` items, and one job per status (New, Pending, Completed, Ended).

## Commands
```powershell
.\gradlew test
.\gradlew connectedAndroidTest
firebase emulators:start --only firestore,auth,storage
```

## Test cases for the three service cycles

| Case | Steps | Expected | Today |
|---|---|---|---|
| Cycle 1 on-site | Manager creates a job (Field, Field engineer); Field engineer updates; parts; Complete; Manager bill; End | statuses New -> Completed -> Ended; one updates doc; parts decrease stock; PDF made | works (no quote, test or payment step) |
| Cycle 2 workshop | Manager creates a job (Workshop, Walk-in, Workshop engineer); engineer adds Pump Received and Pump Handover photos; Complete; bill; End | same statuses; photos in Storage | works |
| Cycle 3 workshop move | Field update with Workshop Repair = Needed; Manager Edit job: type Workshop and a Workshop engineer; Workshop engineer update and Complete; Manager sets Pending, Edit job: type Field and a Field engineer; Field update and Complete; bill; End | each engineer sees the job only while assigned; the job keeps all updates | works by hand; the manager notification is only logged |
| Job id | create a job in a given month | `JID` + 3 digits + MMyy | check |
| Required fields | leave each required field empty one at a time | message lists it, nothing saved | check |
| Complete clears engineer | engineer taps Complete | status Completed, assignedEngineer and complaintType empty, job leaves the engineer's list and counts | check |
| Edit job does not change status | Reopen then Update Job | status unchanged | check |
| Another engineer shown in Edit job | engineer sets Needed | Needed shown in Edit job | **fails (E.2)** |
| Jobs list type filter | a Field engineer assigned a Workshop job | job not shown | **fails (E.1)** |
| Stock Done | edit a quantity, Done | quantity of the part document changes | **fails (E.4)** |
| Parts used difference | save 3, then edit to 5, then to 2 | stock -3, -2, +3; never below 0 | check |
| Order Arrived / Partial / Not Arrived | three orders | stock plus all, plus received, unchanged; statuses as in three-lifecycles.md part C | check |
| History screens | after the above | log lines listed | **fails (E.15)** |
| Splash after restart | sign in, close the app, open it | Dashboard | **fails (E.6)** |
| Super Admin login | sign in as Super Admin | a dashboard | **fails (E.7)** |
