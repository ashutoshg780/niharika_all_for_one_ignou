# TGB MPM auth screens (redesign v2)

High-fidelity HTML mockups of every authentication and onboarding screen for **Android, iOS and Web**, in the style of the Niharika Attendance app (ivory background, ink buttons, one brass accent, serif headlines, card login, light and dark).

## Open them
- `android.html`, `ios.html`, `web.html`: galleries of every screen with a Light / Dark switch (needs internet once for the Noto fonts).
- Single screens: `android/light/06-login.html`, `ios/dark/09-signup-3-role.html`, `web/light/01-login.html`, and so on.
- `shots/`: PNG renders (Edge headless) of the light set.

## Style source
`NiharikaAttendanceEnrolment/.../ui/theme/Color.kt`, `Theme.kt`, `Type.kt` and `LoginScreen.kt`:

| Token | Light | Dark |
|---|---|---|
| Background (ivory) | `#F6F4EE` | `#171719` |
| Card | `#FFFEFB` | `#202023` |
| Ink (buttons, text) | `#22201C` | `#ECE6D6` |
| Brass accent | `#A67C37` | `#D1A85C` |
| Muted text | `#6F6B62` | `#9A968C` |
| Line | `#E4E0D6` | `#37363A` |
| Success / Error / Warning | `#3A9A70` / `#C9524B` / `#D09A2E` | lighter variants |

Type: Noto Serif (bold) for headlines, Noto Sans body, Noto Devanagari for Hindi. Hindi first with English below or beside it.

## Screen sets
Mobile (Android and iOS, 22 each): splash (TGB MPM only), find your company (company code), language, three intro slides, login, create account in three short steps (details, role, password), email code, documents checklist, add document, waiting for approval, needs changes, approved, forgot password (email, code, new password, done), change temporary password, no internet.
Web (16): login, sign-up (details, email code), documents, waiting, needs changes, approved, forgot password, temporary password, session expired, TGB master login, MFA code, and the admin queue for approving new users.

## Rebuild
`node src/build.mjs` regenerates every HTML file. Screens are defined in `src/build.mjs`; tokens and components in `src/lib.mjs`. `bash shoot.sh light` (or `dark`) re-renders PNGs with Microsoft Edge.

## Not the final UI
These are design references for the Compose, SwiftUI and React builds, not production code.

## Branding rule
Only the **splash** (and the "Find your company" screen that follows it on the generic app) is TGB MPM. Every other screen shows the **company's own logo and name** (Niharika Enterprises in the mockups), loaded from the company's brand record using the company code or the web address; "Powered by TGB MPM" stays small at the bottom. See docs/03-tenancy-and-white-label.md.

## Platform styles
- **Web (owner score 8.5):** left company panel with feature cards, status and language bar, card forms, three-step bar, document rows, attempt pill and admin note. This is the reference structure; Android and iOS follow it.
- **Android: Material 3 Expressive.** Large rounded tonal containers, bold type, pill buttons with a tonal secondary, connected language toggle, shaped (cookie) icon medallions, wavy progress on the splash.
- **iOS: Liquid Glass.** Frosted glass cards, fields, step bar and document rows over a soft multi-colour backdrop; capsule buttons; a floating glass dock around the main action; Dynamic Island frame. Glass is kept fairly opaque for readability (iOS 27 refined Liquid Glass and added a system intensity slider).

Owner scores so far: web 8.5, Android 8, iOS 7.5 (target 8.5).

## Job (ticket) screens
Built from the real v1 forms and the three service cycles, see `docs/18-job-cycle-screens.md`. Mobile ids 50-65 (jobs list, new job in four steps, job status for Manager and Engineer, the two dialogs, edit job, engineer update in three steps, spare parts used, final parts list, detailed bill), web ids 30-34. Render with `bash shoot-tickets.sh`; PNGs go to `stitch-approvals/tickets/<platform>/<theme>/`. Customer list, warranty, stock, reports, statistics, archives, attendance, payouts, mail and reminder screens from the earlier set were removed as out of scope.
