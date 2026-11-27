# CLAUDE.md

Android app **Niharika All For One** for Niharika Enterprises: service-job tracking, spare-parts stock/orders and role-based dashboards. Details live in [docs/](docs/).

## Stack
- Kotlin, Android Views + ViewBinding (Compose enabled but barely used), single module `:app`
- Package `com.example.niharika_all_for_one`, minSdk 29, targetSdk 36, Java 21
- Firebase: Firestore (main DB), Auth, Storage (job images), Crashlytics, Perf, Analytics
- Gradle Kotlin DSL; AGP 8.13.0, Kotlin 2.2.20

## Commands (run from this directory)
```powershell
.\gradlew assembleDebug
.\gradlew test
.\gradlew connectedAndroidTest   # needs device/emulator
```
Tests are only the default `ExampleUnitTest` / `ExampleInstrumentedTest` stubs.

## Layout
- `app/src/main/java/.../*.kt` - one Activity per screen, named `Foo_Bar_Activity` (underscored); layouts are `activity_foo_bar.xml`
- `network/AppPreferences.kt` - SharedPreferences session (login flag, phone, name, role, status)
- `utils/HeaderManager.kt` - shared header (profile/logout); call `HeaderManager.init(this)` in screens using `include_header`
- `ui/theme/` - leftover Android template (MainActivity, fragments); not part of the real flow
- `Job.kt` (JOB.kt), `SparePartsOrder.kt`, `JobAdapter.kt`, `OrderCardAdapter.kt` - models/adapters

## Conventions and gotchas
- Role comes from `AppPreferences.getUserRole()`; values: `Owner`, `Super Admin`, `Admin`, `Manager`, `Engineer (Field)`, `Engineer (Workshop)`. `Dashboard.kt` is the single dashboard that shows/hides buttons by role (the `Dashboard_*_Activity` files are older per-role versions).
- User doc ID in `Users` is the phone number with `+91` prefix.
- Auth is custom: the entered password is compared against a **plaintext `password` field in Firestore** (`Sign_in_Activity`, `Sign_up_Activity`). Known security issue; do not copy the pattern.
- Job doc IDs are `job.<jobId>`; IDs come from `Counters` transactions (`getNextCounter` in `New_Job_Activity`).
- Much commented-out legacy code is kept in `Splash_Activity` / `Sign_in_Activity`; prefer the live versions.
- Manifest declares two LAUNCHER activities (`Dashboard` and `Splash_Activity`); Splash is the intended one.
- `app/google-services.json` and `app/src/google-services.json` are committed; treat as sensitive config.
- Some comments are in Hinglish; keep new code and comments in English.
