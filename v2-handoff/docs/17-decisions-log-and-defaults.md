# 17. Decisions log and defaults

**Nothing is open.** This is company-to-company software; legal, tax and commercial details (GST, contracts, data protection terms, pricing, hosting changes) are handled personally by the owner outside the product. Where the code needs a value, the default below is used. Defaults can be changed later without redesign.

## Decisions
| Topic | Decision |
|---|---|
| Name | **TGB Multi-Platform Management (TGB MPM)**; first brand Niharika All For One 2.0 |
| v1 stub screens | Features inside the user, ticket and stock lifecycles (10) |
| Billing | Company's name on its letterhead, server-generated PDF; Niharika is GST-registered, GST invoices via per-company tax profile (10, 05). GST/legal details are handled by the owner |
| Backend | Kotlin + Ktor, one REST API for web and mobile; maintained by the owner |
| Login recovery | Email code, Owner/Admin reset of staff, master login resets tenants and tenant users; no login-as; MFA for master login; email + push notification on every reset (08) |
| Email | Resend free plan from `noreply@tgbagupta.com`; per-brand own domain later (e.g. `noreply@niharikaenterprises.com`); provider swappable by config (08, 03) |
| Server roles | 1002 processing (DB, API, sync, files); 1001 static hosting and backup target (13) |
| Domains | `<client>.tgbagupta.com` + `api-<client>.tgbagupta.com`; client's own domain: `workspace.<domain>` + `api.<domain>` (13) |
| Staff access | Cloudflare Tunnel; Tailscale for admin tools only |
| Customer portal | Separate hostname, enabled per company on request (12, 13) |
| Backups | Daily dump + monthly full on 1001; off-site monthly copy is the owner's own arrangement (13) |
| Owner-handled | GST and tax specifics, legal terms, data protection obligations, data export promises, move from home servers to rented hosting, own mail server |

## Onboarding (decided)
Create account, upload documents, then verification by Admin/Owner of the company or the TGB super admin; the user receives a login only after approval (10, 06, 08).

## Defaults used by implementers (replace any time)
| Topic | Default |
|---|---|
| Onboarding documents | Passport-size photo, government ID proof, address proof; per-role requirements configurable per company |
| Onboarding resubmission | Up to 3 attempts; rejected applications' documents deleted after 30 days |
| Onboarding email verification | Email code (no SMS) |
| Custom client domain | Owner sets up DNS/Cloudflare per client when needed (13) |
| Client crash reporting | Firebase Crashlytics in the apps only; no personal data in reports |
| Push | FCM for Android, APNs for iOS when it is built |
| Company code and multiple companies | Short code chosen by TGB at provisioning; one identity can belong to several companies (`memberships` in 05) |
| Job types | Template ships with Field and Workshop; companies can add types via config (04) |
| WhatsApp | `wa.me` links as in v1; Business API only if a company asks |
| Payouts | Internal bookkeeping per period, basis configurable per company (attendance, tickets, fixed or mixed); no payment gateway; **managed only by the Super Admin**, employees read their own payslips |
| Attendance | Simple start/end day, optional location; face recognition not planned |
| Reports and statistics | Types listed in 10; export PDF/XLSX/CSV |
| Archives | Ended tickets move to archive after a per-company retention setting (default 90 days); read-only, Admin can reopen |
| Stock locations | Workshop stock plus per-engineer bag, as in v1 |
| Mail | Compose from ticket/customer context, logged on the ticket |
| Customer feedback in portal | Not in the first portal release |

If an implementer meets a case these defaults do not cover, state the assumption, build it configurable, and record it here.
