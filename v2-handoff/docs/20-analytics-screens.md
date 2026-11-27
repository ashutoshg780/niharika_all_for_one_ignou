# 20. Analytics: dashboards, statistics and reports

Scope chosen by the owner: dashboard counts, Statistics and Generate Report. Drawn in `design/` as mobile ids 90-98 and web ids 50-55. The numbers in the screens are sample data.

## 1. What v1 has

| Item | v1 today |
|---|---|
| Dashboard counts | Pending and Completed counts for engineers; Manager, Admin and Owner see only the Completed count and a New Job card. Counts are made on the phone by downloading every job |
| Statistics button (Admin, Owner) | only a message |
| Generate Report button (Manager, Admin, Owner) | opens an empty screen (`Report_Generation_Activity`) |
| Archives, Warranty Status | messages only |
| Firebase Analytics, Crashlytics, Performance | linked in the app, no screen |

So everything below is new design built only from data the job, parts and order records already hold, plus the few fields v2 must add.

## 2. Screens

| Id (mobile / web) | Screen | Who |
|---|---|---|
| 90 / 50 | Dashboard counts by status: New, Pending, Completed, Ended, plus "needs attention" (pending over 7 days, completed waiting for bill, orders waiting). Each card opens the jobs list for that status | Manager, Admin, Owner |
| 91 | Engineer dashboard: own Pending and Completed, own week | Engineers |
| 92 / 51 | Statistics, jobs: total, open, done, by status, by type, warranty, customer type | Admin, Owner (Manager read) |
| 93 / 51 | Statistics, how jobs arrive and what breaks: complaint method, customer type, problems ticked | same |
| 94 / 52 | Statistics, engineers: completed per engineer, open jobs now, Field expense | same |
| 95 / 52 | Trend: jobs created and completed per month | same |
| 96 / 53 | Parts used, low stock, orders by status | same |
| 97 / 54 | Generate report: type, period, format | Manager, Admin, Owner |
| 98 / 55 | Report ready: file card, preview, PDF on the company letterhead, share and download | same |

Period chips on every statistics page: today, week, month, year.

## 3. Every metric, its source and whether v1 can give it

| Metric | Source | v1 data? |
|---|---|---|
| Jobs by status | `Jobs.status` (New, Pending, Completed, Ended) | yes |
| By type, warranty, method, customer type | `complaintType`, `warrantyStatus`, `complaintMethod`, `customerType` | yes. Note `complaintType` is cleared when an engineer presses Complete, so history by type needs the engineer updates or a kept copy (v2 keeps it) |
| Problems ticked | `Jobs.issues` list and the same list on each update | yes |
| Jobs per month | `createdAtTimestamp` (milliseconds) | yes |
| Completed per engineer | `completedBy` text `"<role>: <name>"` | yes. The assigned engineer is cleared on Complete, so `completedBy` is the only source |
| Open jobs per engineer now | `assignedEngineer` of New and Pending jobs | yes |
| Field expense per engineer | `updates.expense` (text) | yes, but stored as text and only on the Field form |
| Parts used | `Spare_Parts_Used` per job and engineer | yes |
| Low stock | `Spare_Parts_Stock.stockQuantity` (text) against a minimum | stock yes; there is no minimum field, v2 adds one |
| Orders by status | `Spare_Parts_Orders.status` | yes |
| Days to complete | needs the real completion time | **no**: `completionDate` is only a planned date (creation plus 7 days). v2 stores `completedAt` |
| Billed amount, average bill | needs the final bill saved | **no**: v1 does not save the discount or final bill (fault E.13). v2 saves it |
| Pending over 7 days | `complaintDate` (dd/MM/yy text) | yes after parsing the text date; v2 uses real dates |

## 4. Rules for v2

- Counts and charts are computed by the server in SQL, not by downloading every job (v1 fault).
- The role decides what is shown: engineers see only their own numbers; Manager sees counts and reports; Admin and Owner also see Statistics for everyone.
- Money is decimal, times are UTC, report files are generated on the server on the company letterhead (see Billing in `10-feature-lifecycles.md`).
- Reports: Jobs report, Engineer work, Parts used, stock and orders, Billing summary. Export PDF and CSV.
- Low stock, aging and "waiting for bill" are alert counts only; push alerts are a later option.
