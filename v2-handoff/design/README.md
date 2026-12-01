# TGB MPM screen designs (v2)

High-fidelity HTML mockups of every screen of the app (auth, jobs, stock, analytics, attendance, payroll, roles, capture, profile, notifications, states, Super Admin, platform console) for **Android, iOS and Web**, in the style of the Niharika Attendance app (ivory background, ink buttons, one brass accent, serif headlines, card login, light and dark).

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

## Screen sets (all in light and dark)
Mobile (Android and iOS, 200 screens each) and web (115 screens). Ids are the file-name prefixes.

| Area | Mobile ids | Web ids | Doc |
|---|---|---|---|
| Auth and onboarding (22 mobile, 16 web) | 01-28 | 01-23 | 11 |
| Auth error states | 45-48 | 24-27 | 11 |
| Jobs, three service cycles | 50-77 | 30-41 | 18 |
| Stock cycle | 80-89 | 42-46 | 19 |
| Analytics and reports | 90-98 | 50-55 | 20 |
| Attendance, leave, Super Admin logins and push | 100-110, 190-199 | 60-68 | 21 |
| Engineer (Workshop), Engineer (Field), Manager | 120-148 | web uses the shared pages | 18 |
| Payroll (Super Admin only) | 160-169 | 70-79 | 22 |
| Admin and Super Admin | 170-182 | 80-96 | 23 |
| Capture: photo, scan, voice | 200-210 | 110-112 | 18 |
| Profile and settings | 220-228 | 113-118 | 23 |
| Owner | 230-231 | 100 | 23 |
| Notifications | 240-244 | 119-121 | 18 |
| List states (empty, loading, error, offline) | 250-257 | 130-134 | 18 |
| Super Admin configuration | 260-267 | 140-144 | 23 |
| TGB platform console | none | 150-162 | 23 |

Screens with a bottom bar are generated once per role (file names end in the role, for example `-mgr`); see doc 24. Style: ivory, ink and brass, floating pill bar (iOS glass, Android solid), Hindi first with English.

## Rebuild
- `node src/build.mjs` regenerates every HTML file into `android|ios|web/{light,dark}/`. Sources: `src/mobile.mjs` (auth), `src/web.mjs` (web auth), `src/tickets.mjs` (everything else), tokens and icons in `src/lib.mjs`.
- `bash shoot-tickets.sh` renders PNGs (Edge headless) into `stitch-approvals/tickets/<platform>/<theme>/`; `bash shoot.sh light|dark` does the auth set.
- Figma: `figma/build-*.cjs` build chunks of at most 20 screens (`.scr` sections); each chunk is sent with the html_to_figma tool. The Figma file keeps older versions of some frames, renamed "DUPLICATE (old version)".
- Stitch holds no screens; it was unreliable and is not the source of truth.

## Not the final UI
These are design references for the Compose, SwiftUI and React builds, not production code.

## Branding rule
Only the **splash** (and the "Find your company" screen that follows it on the generic app) is TGB MPM. Every other screen shows the **company's own logo and name** (Niharika Enterprises in the mockups), loaded from the company's brand record using the company code or the web address; "Powered by TGB MPM" stays small at the bottom. See docs/03-tenancy-and-white-label.md. The TGB brand itself (logo from tgbagupta.com) is separate from TGB MPM, which is only TGB's product.

## Platform styles
- **Web (owner score 8.5):** left company panel with feature cards, status and language bar, card forms, three-step bar, document rows, attempt pill and admin note. Reference structure; Android and iOS follow it.
- **Android: Material 3 Expressive.** Large rounded tonal containers, bold type, pill buttons, shaped icon medallions.
- **iOS: Liquid Glass.** Frosted glass cards, fields and bar over a soft backdrop; capsule buttons; Dynamic Island frame. Glass is kept fairly opaque for readability.

Owner scores so far: web 8.5, Android 8, iOS 7.5 (target 8.5). Later screens were approved by the owner as "decent, clean and simple".

## Extra: TGB Business Platinum card
`figma/tgb-card3.html` (PNG `figma/tgb-card3.png`): front light, front dark and back of a Business Platinum debit card for the TGB brand, using the logo from tgbagupta.com. Number, name and helpline are placeholders. Not part of the app.
