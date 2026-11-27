# 08. Security and authentication

v1 flaws to eliminate: plaintext passwords in Firestore, login bypassing Firebase Auth, role/status trusted from local prefs, whole collections downloaded, all activities exported. See `v1-reference/security.md`.

## Authentication
- Identity: phone (E.164) + password, optional email. Passwords hashed with **Argon2id** (memory-hard parameters tuned for the server), never logged or returned.
- Login resolves company through company code or brand domain; one identity may belong to several companies (`platform.memberships`).
- Tokens: access JWT (about 15 min, claims `sub`, `cid`, `uid`, `roles`, `aud`) and rotating refresh token (stored hashed, device bound, reuse detection revokes the family).
- Lockout/backoff after repeated failures; rate limits per IP and identity.
- **Account recovery (no paid SMS):**
  1. *Forgot password* on the login screen: email code/link (free SMTP provider) for users who have a verified email; short-lived, single-use, rate limited.
  2. *Admin reset*: Owner/Admin (`users.manage`) of the company can reset any staff password; the **TGB super admin can reset anyone's password**. The reset issues a one-time temporary password that must be changed at next login; admins never see or choose a permanent password. Audited and the user is notified.
  3. **No login-as (decided, mode A).** Support is done by password reset only. The TGB **master login** (web-only tenant management console, no mobile) can reset a tenant's Owner password and any tenant user's password; tenant Owners/Admins reset their own staff. Every reset requires MFA for master login (TOTP), is audited, and notifies the affected user by **email and push notification** (and shows in the company's audit view).
  5. **Email sending:** one `MailSender` interface with swappable providers (config only). Phase 1: Resend free plan from `noreply@tgbagupta.com` (display name = the company's brand, reply-to = the company). Per-brand sender domain is a brand setting: when a company has its own domain, mail goes from e.g. `noreply@niharikaenterprises.com` after the company adds the provider's SPF/DKIM/DMARC DNS records. Later option: own SMTP on TGB's own network if it has a static IP, reverse DNS and open outbound port 25 (verify before committing).
  4. TOTP authenticator for TGB admins (mandatory) and optional for others.
  Paid SMS OTP is not used for staff.
- Sign-up is a three-step onboarding (create account, upload documents, verification; see 10). Users in `draft`, `submitted` or `rejected` can only get a limited **onboarding token** that reaches `/onboarding/*`; only `active` users get normal tokens. Admin/Owner (or the TGB super admin for Owner accounts) verifies and approves (`users.verify`, `users.approve`); nobody approves their own account. Document views and decisions are audited.
- Onboarding documents are sensitive personal data: private storage, signed short-lived URLs, access only for `users.verify`, deleted after a retention period when rejected.
- Sessions listable and revocable; logout revokes refresh tokens; logout on device wipes local DB.
- Platform admin tokens use a different audience and require MFA (TOTP).

## Authorisation
- Permission keys (04) enforced in the service layer on every request; clients hide UI but are never trusted.
- Job visibility enforced in SQL (assignment + type), not client filtering.
- Role escalation: users cannot pick their own role at sign-up; role is assigned by an approver.
- Tenant from token only; cross-tenant tests are mandatory (15).

## Data protection
- TLS everywhere (Cloudflare Tunnel terminates, internal hop over the tunnel/Docker network).
- Local DB on device protected (SQLCipher or OS file encryption), cleared on logout.
- Files: private bucket, signed short-lived URLs, type and size validation, malware/EXIF handling (strip location unless needed).
- Secrets: Docker secrets or environment files kept out of git; rotate on staff change. No `google-services`-style config in public repos.
- PII minimisation in logs; structured logs without passwords/tokens/OTP.
- Backups encrypted (restic) with keys stored separately.
- Audit log for logins, approvals, role/config changes, exports, impersonation.
- India: review obligations under the Digital Personal Data Protection Act for staff and customer data (retention, deletion, consent); decide before onboarding external companies.

## Application hardening
- Input validation at the edge; parameterised SQL only; schema name derived from a validated id, never from input.
- CORS limited to known origins; CSRF not applicable to bearer tokens (web stores tokens in memory + refresh cookie `HttpOnly; Secure; SameSite`).
- Dependency scanning in CI; Docker images pinned and rebuilt regularly.
- Android: release builds minified (R8), no exported components except launcher, `allowBackup=false`, network security config (no cleartext), Play Integrity optional.

## Customer portal
Separate service, read-only DB role on `portal` views, own code-based login, own rate limits. See 12.

## Incident basics
Documented runbooks: revoke all tokens for a company, suspend company, restore from backup, rotate secrets.
