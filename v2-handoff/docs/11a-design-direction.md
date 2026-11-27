# 11a. Design direction v2 (replaces the first auth designs)

Owner feedback on the first Stitch set: Android 2/10, iOS 6.5/10, web 7/10; target 8.5/10 on all three. Problems named: screens too crowded, long screens should be split, web felt "vibe-coded", colours off. The owner pointed to the Niharika Attendance app's Android UI as "near perfect" and asked for the same look.

**Result:** the auth screens are rebuilt as HTML mockups in `v2-handoff/design/` (see `design/README.md`): `android.html`, `ios.html`, `web.html`. They supersede every screen in the three Stitch projects (those remain only as history; Stitch never placed its screens on the project canvas, so they looked empty).

## Style source: the Attendance app
From `NiharikaAttendanceEnrolment/.../ui/theme/Color.kt`, `Theme.kt`, `Type.kt`, `LoginScreen.kt`:

| Token | Light | Dark |
|---|---|---|
| Background (ivory) | `#F6F4EE` | `#171719` |
| Card | `#FFFEFB` | `#202023` |
| Ink (buttons, text) | `#22201C` | `#ECE6D6` |
| Brass accent (links, progress, focus) | `#A67C37` | `#D1A85C` |
| Muted text | `#6F6B62` | `#9A968C` |
| Line | `#E4E0D6` | `#37363A` |
| Success / Error / Warning | `#3A9A70` / `#C9524B` / `#D09A2E` | lighter variants |

Type: bold serif headlines (Noto Serif), Noto Sans body, Noto Devanagari for Hindi. Hindi first, English next to or below it. Login is a centered brand block over one elevated card, as in the Attendance app; the TGB logo with "Built by TGB" sits at the bottom.

## Rules
1. **One task per screen**, at most three fields; longer flows are split into steps with a small "2 / 4" text and a segmented progress line.
2. One primary action per screen (full-width ink button anchored at the bottom); everything else is a text link in brass.
3. No gradients, illustrations, tinted info boxes, badges or decorative icon circles. At most one icon per screen unless it is a list.
4. Cards only for forms (login) and lists of records.
5. Copy is short and active ("Log in", "Send code").

## Flow splits
| Flow | Screens |
|---|---|
| Find company | company code on the first screen after the splash (the company logo appears once found) |
| Create account | your details, your role, create password, then email code (no company-code step) |
| Documents | checklist screen, then one "add document" screen |
| Forgot password | email, code, new password, done |
| Waiting for approval | one status screen with a three-step timeline |

## Platform differences
- **Android**: Material 3 Expressive: tonal containers with large radii, bold headlines, pill buttons, shaped icon medallions.
- **iOS**: Liquid Glass: frosted glass surfaces over a soft backdrop, capsule buttons in a floating glass dock, glass back button.
- **Web**: split layout (dark ink brand panel, narrow form column), TGB master login and MFA code screens, and the admin queue for approving new users.
