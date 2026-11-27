# 22. Payroll: every task, managed only by the Super Admin

v1 has only a Payouts button for the Owner that opens an empty screen. The payroll below is new design built on data the platform already holds: attendance (see `21-attendance-admin-screens.md`), completed jobs (`completedBy`) and the Field engineer's expense on each update. It is **internal bookkeeping**: no payment gateway, no money moves through the system (`00-vision-and-scope.md`).

## 1. The rule

| Who | Payroll access |
|---|---|
| **Super Admin** | everything: settings, pay profiles, run, adjustments, advances, finalize, record payments, payslips, history, audit |
| Owner, Admin, Manager | **none**. The Payouts button and pages are hidden, and the server refuses the calls (permission `payouts.manage` is given to no other role) |
| Every employee (engineers, manager) | read only: their own payslips (`payslips.view.own`), once a run is finalized |

This replaces the earlier rule that the Owner approves payouts. `04-workflow-and-permissions.md`, `10-feature-lifecycles.md`, `17-decisions-log-and-defaults.md` and `09-user-needs.md` were updated.

## 2. The tasks (and the screen for each)

| # | Task | Web | Mobile |
|---|---|---|---|
| 1 | See the state of this month: draft, review, finalized, paid; totals; recent runs | 70 | 160 |
| 2 | Set the rules: pay basis (fixed, attendance, per job, mixed), days per month, half-day value, job incentive, pay day, late deduction, expense refund, auto advance recovery, show payslips to employees | 71 | - |
| 3 | Keep each employee's pay profile: monthly pay, basis, incentive, usual payment mode | 72 | - |
| 4 | Run the month: pull in attendance, completed jobs and Field expense; review the table; recalculate; save draft | 73 | 161 |
| 5 | Open one employee: calculation, attendance from the calendar, add a bonus, deduction or refund | 74 | 162 |
| 6 | Give and recover advances and loans | 75 | 165 |
| 7 | Finalize the run (locks it, audited) | 73 | 164 |
| 8 | Record each payment: mode (cash, bank, UPI), amount, reference, date | 76 | 163 |
| 9 | Make and share the payslip PDF on the company letterhead | 77 | 166 |
| 10 | History of runs, employee ledger, export CSV or PDF, cost per month | 78 | - |
| 11 | Permissions and audit log | 79 | 169 |
| 12 | Employee: read my payslips | - | 167, 168 |

## 3. How pay is calculated (default, all configurable)

For each employee and month:
- Paid days = present days + half days × the half-day value (default 0.5), out of the days per month (default 26). Attendance comes from the Attendance module.
- Base pay = monthly pay ÷ days per month × paid days (basis Fixed or Mixed).
- Job incentive = completed jobs × the rate per job (default ₹100). Completed jobs are counted from the jobs the employee completed in the month.
- Expense refund = the Field engineer's expense lines on their job updates in the month.
- Deductions = advance instalments (automatic) and any manual deduction.
- Net pay = base + incentive + refund + bonus − deductions.

The sample on the screens (November 2026, 26 days) is computed by the generator from this rule, so every screen shows the same numbers.

## 4. Rules to keep

- Finalized runs cannot be edited; a fix goes in next month's adjustments.
- Every payroll action is written to the audit log with who and when.
- Bank or UPI details are notes for the record; no payout is sent.
- Money is decimal, times UTC, payslips are generated on the server.
- The Super Admin screens use the same Super Admin account as Logins and Push (see 21).

## 5. Screens drawn

Web ids 70 to 79 and mobile ids 160 to 169, in light and dark. Mobile 160 to 166 are the Super Admin's phone screens, 167 and 168 are the employee's own payslips, and 169 is what an Admin or Owner sees if they reach payroll.
