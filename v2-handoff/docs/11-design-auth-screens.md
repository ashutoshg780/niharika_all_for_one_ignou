# 11. Auth screens design (Stitch)

Visual designs for the authentication and onboarding screens, generated with Google Stitch. They are a **design reference**; implementers may refine them. Behaviour and flows are defined in 08 (auth) and 10 (onboarding flow).

## Branding rule
The app is **TGB MPM** (TGB Multi-Platform Management), the multi-company platform. It is **not** called Niharika. Niharika is one company (tenant) that uses it. The login asks for a **company code**; after login the company's own brand (name, logo, colours, terminology) is applied (white-label, see 03). Product mark: rounded-square blue badge with the letters "TGB".

## Stitch projects
| Platform | Stitch project id | Status |
|---|---|---|
| Android | `8456293571295169037` ("TGB MPM Auth - Android") | screens done (below) |
| iOS | `17311887683456814594` ("TGB MPM Auth - iOS") | 18 screens generated (below); 4 need a mobile re-layout |
| Web | `6522654421287174908` ("TGB MPM Auth - Web") | partly done (below) |

Design system (Stitch-generated "Enterprise Trust Light"): primary `#1565C0`, secondary teal `#00838F`, tertiary `#0284C7`, surfaces `#F9F9FF`/`#FFFFFF`, Noto Sans (headings, Devanagari-safe) + Roboto Flex, 12px-ish rounded corners, 56px primary buttons. Hindi first, English smaller, on every key label.

## Android screens (project `8456293571295169037`)
Use the screens titled "... - TGB MPM". Older copies titled "... - Niharika All For One 2.0" are superseded and can be deleted in the Stitch UI.

| Flow | Screen | Notes |
|---|---|---|
| Entry | Splash | brand, tagline, loader |
| Entry | Language Choice | Hindi / English cards |
| Entry | Intro Walkthrough 1, 2, 3 | jobs, offline, parts and bills |
| Login | Login | company code, mobile, password, forgot, create account |
| Sign-up | Create Account Step 1 | details, role request |
| Sign-up | Verify Email Code | 6-box code, resend timer |
| Sign-up | Create Account Step 2 | upload documents (photo, ID, address) |
| Sign-up | Create Account Step 3 | submitted, waiting for approval, timeline |
| Sign-up | Application Needs Changes | admin note, replace documents, attempts |
| Sign-up | Account Approved | login is ready |
| Forgot password | Step 1 enter email, Step 2 enter code, Step 3 new password, Password Changed | 3 steps plus success |
| Other | Change Temporary Password | after admin reset |
| Other | No Internet Connection | login needs network |

## iOS screens (project `17311887683456814594`)
iOS Human Interface style (large titles, grouped inset lists, back chevron), design system "TGB MPM iOS Enterprise" (`assets/3d982f0dbe1d4a879d59ccd73bd97382`, same blue/teal palette, Noto Sans). Same flow and bilingual structure as Android; the Hindi/English copy was written from the Android screen descriptions, so compare wording with the Android screens before build.

| # | Screen (title ends " - TGB MPM") | Status |
|---|---|---|
| 1 | Splash | done; contains invented extras (subtitle "MULTI-PLANT MANAGER", "v2.4.0", city codes): remove them |
| 2 | Language Choice | done |
| 3-4 | Intro Walkthrough 1, 2 | done |
| 5 | Intro Walkthrough 3 | generated at desktop size (2560px): redo as phone |
| 6 | Login (company code, mobile, password) | done |
| 7 | Create Account Step 1 | done |
| 8 | Verify Email Code | done |
| 9 | Create Account Step 2 (documents) | done |
| 10 | Create Account Step 3 (waiting for approval) | done |
| 11 | Application Needs Changes | generated at desktop size: redo as phone |
| 12 | Account Approved | done |
| 13-15 | Forgot Password Step 1, 2, 3 | done |
| 16 | Password Changed | generated at desktop size: redo as phone |
| 17 | Change Temporary Password | done |
| 18 | No Internet Connection | generated at desktop size: redo as phone |

iOS notes:
- Stitch timeouts still complete server-side, so some calls left duplicates: an extra "Splash", an extra "Language Choice" and a stray "TGB MPM - iOS Splash Screen". Delete them in the Stitch UI (no delete tool).
- `edit_screens` could not change a desktop screen to phone, and regenerating with explicit "iPhone 390pt" wording did not land; recreate those 4 in the Stitch UI or retry.

## Web screens (project `6522654421287174908`, desktop 1280px+)
Same design system as Android (Stitch asset `assets/922c41e6b7b6407082c05399eefff7cf`, "Enterprise Trust Light"). Split layout: deep-blue brand panel on the left (CSS "TGB" badge), white form card on the right.

| Flow | Screen | Status |
|---|---|---|
| Login | Login (company code, mobile or email, password, forgot, create account) | done (two copies, "TGB MPM - Desktop Login Screen" and "Login - TGB MPM"; keep one) |
| Sign-up | Create Account Step 1 | done (two copies; keep one) |
| Sign-up | Verify Email Code | done |
| Sign-up | Create Account Step 2 (drag-and-drop uploads) | done |
| Sign-up | Create Account Step 3 (submitted, waiting) | done |
| Sign-up | Application Needs Changes | done |
| Sign-up | Account Approved | done |
| Forgot password | Step 1, Step 2 | done |
| Forgot password | Step 3 (new password) | **to generate** (requests timed out and never landed) |
| Forgot password | Password Changed | generated (screen id `9270c0535a9042d6a993bf07ec997693`) but missing from the project canvas and screen list; may need adding in the Stitch UI |
| Other | Change Temporary Password | **to generate** |
| Other | Session Expired | **to generate** |
| TGB master console | Master Login (no company code) | **to generate** |
| TGB master console | MFA authenticator code (6-digit TOTP, recovery code option) | **to generate** |
| Admin | Approve New Users (queue table, document viewer, approve / request changes / reject with reason) | **to generate** |

Stitch calls often time out; some screens then appear minutes later, others never do. Check the project in the Stitch UI before regenerating, to avoid duplicates.

## Error states (mobile 45-48, web 24-27)

From the v1 messages: incorrect password (45, web 24), account does not exist (46, web 25), phone number already registered (47, web 26), passwords do not match (48, web 27). The wrong field gets a red border and one line of text in Hindi and English. The password rule on sign-up is at least 10 characters, one capital letter and one number.


## Known gaps
- Web set is incomplete (6 screens above); iOS has the 4 phone re-layouts listed above.
- Stitch sometimes inserts broken placeholder images; prompts must say "no img tags, CSS logo and Material icons only".
- The screens are in the Figma file (Cover page); the HTML generator is in `design/src` and the PNG renders in `design/stitch-approvals/tickets`. Stitch holds no screens.
- Stitch has no screen-delete tool; remove duplicates in the Stitch UI.
