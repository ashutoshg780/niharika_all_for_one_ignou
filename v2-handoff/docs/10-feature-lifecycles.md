# 10. Features as parts of the three lifecycles

The v1 "stub" items are **features**, not separate screens. Each one belongs to a lifecycle of a **user/role**, a **ticket (job)**, or **stock**, and is built as part of that lifecycle. Behaviour only; no visual design. Items marked *(default in 17)* are my reading of v1 names; the defaults in 17 apply, and they stay configurable.

## 1. User / role lifecycle
```
Create account -> Upload documents -> Submit -> [Verify + approve] -> active (login works) -> (Start day -> work -> End day) -> payouts -> disabled
```
| Feature | Where it fits | Behaviour |
|---|---|---|
| **Create account and verify (Approve new ID)** | draft -> submitted -> active | three-step onboarding below: account details, document upload, admin/super admin verification; login only works after approval |
| **Start / End day** | each working day | an engineer starts and ends the day; creates an attendance record for the day; allowed offline, synced later; optional location *(default in 17)* |
| **Attendance** | derived from Start/End day | per user per day: start, end, hours, absences; Admin/Owner view and correct with audit |
| **Payouts** | end of a period | per-user amount for a period, calculated from attendance and/or completed tickets *(default in 17)*; **managed only by the Super Admin** (run, approve, record payment); every employee sees only their own payslips; internal bookkeeping only (no payment gateway). Screens and tasks in `22-payroll-screens.md` |
| **Profile** | any time | own details, language, password change |

### Onboarding flow: create account, upload documents, verification

```mermaid
flowchart TD
    A[Step 1: Create account] -->|status draft| B[Verify email code]
    B --> C[Step 2: Upload required documents]
    C --> D{All required documents present?}
    D -->|no| C
    D -->|yes| E[Submit for verification, status submitted]
    E --> F[Verifiers notified: push + email]
    F --> G[Step 3: Admin / Owner of the company, or TGB super admin, reviews documents]
    G --> H{Decision}
    H -->|Approve + assign role| I[status active]
    H -->|Request changes on named documents| C
    H -->|Reject with reason| J[status rejected, user emailed the reason]
    I --> K[User emailed and pushed: login is ready]
    K --> L[User signs in with phone + password from step 1]
    J -->|resubmit allowed| C
```

**Step 1, create account.** Company code or invite link, full name, phone, email, password, requested role (from the roles the company allows), language. Email is verified with a code (no SMS). Result: user `draft`, identity `pending`. The user cannot log in to the app yet; a limited **onboarding token** only reaches the onboarding endpoints.

**Step 2, upload documents.** Required document types come from company configuration, per requested role. Default set: passport-size photo, government ID proof, address proof (engineers may also need a driving licence). Each is captured with the camera or picked from the gallery, compressed, uploaded to private storage and can be replaced until submission. Submit is enabled only when every required document is present. Registration needs a connection (no offline mode).

**Step 3, verification.**
- Who verifies: **Admin or Owner** of the company (permission `users.verify` to see documents, `users.approve` to decide). Owner accounts are created by the TGB **super admin** through the master console, and the super admin can also verify any company's users. Nobody verifies or approves their own account.
- The reviewer sees the application queue, opens each document (every view is audited), marks each accepted or rejected with a note, then **approves** (can change the requested role), **requests changes** on named documents, or **rejects** with a reason.
- Outcome: approved -> status `active`, the user gets an email (and a push if the device registered one) saying the login is ready, and signs in with the phone and password chosen in step 1. Rejected or changes requested -> email with the reason; the user fixes the documents and resubmits (default limit 3 attempts).
- Everything is audited: submission, each document view, each decision, who and when.

**Documents are sensitive personal data.** Private storage only, signed short-lived URLs, no document is visible to non-verifiers, documents of rejected applications are deleted after a retention period (default 30 days), approved users' documents are kept while employed and removed on request or when the user is deleted (company configurable). Legal terms are handled by the owner outside the product.

## 2. Ticket (job) lifecycle
The real forms, the three service cycles (on site, workshop, on site then workshop and back) and the role buttons are in [18-job-cycle-screens.md](18-job-cycle-screens.md) and `v1-reference/three-lifecycles.md`. Read those before designing any job screen.
```
Customer -> Create ticket (warranty status) -> Assign -> Work + updates (+ parts used) -> Complete -> Bill -> End -> Archive
                                   ^ Reopen from Completed/Ended
```
| Feature | Where it fits | Behaviour |
|---|---|---|
| **Customer list** | before/while creating a ticket | customers are created from tickets (v1) or directly; list shows a customer's tickets; reuse an existing customer when creating a ticket |
| **Warranty status** | ticket attribute | chosen at creation (in warranty / out); derived view of tickets by warranty status; can affect billing (e.g. parts free in warranty) *(default in 17)* |
| **Send reminder** | while active | Manager+ sends reminder to engineer or customer for a ticket (push now, WhatsApp/SMS/email later); reminders logged on the ticket |
| **Write mail** | any ticket/customer | compose an email to a customer or staff from ticket context using the company's mail settings; logged on the ticket *(default in 17)* |
| **Detailed bill** | after Complete | parts used + labour/other charges produce the bill; see Billing below |
| **Archives** | after End | ended tickets move to an archive state after a retention rule; searchable, read-only, can be reopened by Admin+ *(default in 17)* |
| **Pending / Working / Completed lists and counts** | all stages | views by status category (`counts_as`) |

## 3. Stock lifecycle
```
Set price -> Order parts -> Receive -> On-hand stock -> Used on ticket -> Reorder
```
| Feature | Where it fits | Behaviour |
|---|---|---|
| **Prices (+history)** | start | price changes keep history |
| **Order spare parts** | order | Admin/Owner create orders from the price list; statuses with history |
| **Receive** | receive | received quantities create stock movements |
| **Spare parts bag / workshop stock** | on-hand | stock available per location (bag per field engineer, workshop) *(default in 17)* |
| **Parts used (per ticket)** | use | engineers record parts on a ticket; decrements stock; Manager+ builds the final list for billing |

## 4. Reporting, statistics (derived from the three lifecycles)
| Feature | Source | Behaviour |
|---|---|---|
| **Generate report** | tickets, stock, attendance, bills | pick type and period; export PDF/XLSX/CSV; types *(default in 17)*: tickets by status/engineer/period, stock and orders, billing summary, attendance, payouts |
| **Statistics** | same data | counts and trends per period, engineer, ticket type, warranty status |

## Billing and letterhead
- Bills are issued **in the name of the company** (for Niharika: Niharika Enterprises) on the company's **official letterhead**.
- Per company/brand **bill template settings**: legal name, address, contact, letterhead header/footer assets (stored under `web/{companyId}/`), bill-number series and prefix, terms/notes, signature/stamp asset.
- Output is a **PDF** produced on the server so it is identical on every device; layout follows the company's letterhead.
- **Niharika Enterprises is GST-registered**, so its bills are GST tax invoices. Tax is a **per-company setting** (other companies may be off): GSTIN, legal name/address, state, tax rates, HSN/SAC on items, tax-inclusive or exclusive, CGST+SGST vs IGST decided from place of supply, rounding.
- Invoice numbering: gapless series per financial year (April to March) with prefix; credit notes for corrections; issued invoices are immutable (correct by credit note, not edit).
- Handled by the owner outside the product (accountant, not tax advice): mandatory invoice fields, e-invoicing/e-way bill applicability by turnover, reverse charge, and whether warranty jobs are billed at zero.
- Bill numbering is gapless per series (counter in a transaction).

## Permissions and modules
Each feature is gated by the module in `03` and permissions in `04`; add keys such as `attendance.manage`, `payouts.manage`, `users.approve`, `reports.generate`, `archives.view`, `reminders.send`, `mail.send`, `warranty.view`, `statistics.view` to the role template.
