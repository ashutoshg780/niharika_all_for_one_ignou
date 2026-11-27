# Development

## Setup
1. Open `Niharika_All_For_One/` in Android Studio (JDK 21, SDK 36.1, build-tools 36.0.0, NDK 28.2).
2. `app/google-services.json` must match the Firebase project.
3. Run `.\gradlew assembleDebug` or use the IDE run configuration.

## Known issues / tech debt
- **Security**: plaintext passwords in `Users`; login bypasses Firebase Auth. Firestore rules must be checked. Move to Firebase Auth and remove stored passwords.
- **Faults found by reading the code (E.1 to E.16 in [three-lifecycles.md](three-lifecycles.md))**: jobs list ignores the Field or Workshop type; Edit job reads the wrong key for "another engineer"; stock Done saves to `master.stockList` that nothing reads; order and price history are stored in nested paths because the date text contains `/`; the splash sends everyone to the Start screen because sign-in never creates a Firebase session; Super Admin is signed out by the dashboard; a new customer document is created for every job; the discount is not saved; notifications are only logged.
- All manifest activities are `exported="true"`; most should be `false`.
- `Dashboard` is also marked LAUNCHER alongside Splash.
- `release` build has minify disabled; `allowBackup=true`.
- Duplicate `buildFeatures` blocks in `app/build.gradle.kts`; many commented-out dependencies.
- Large commented legacy blocks in Splash/Sign-in; legacy per-role dashboards are likely dead code.
- Deprecated `Handler()` constructor in Splash.
- `Mobile Login Screen.zip` and `Sale profit.docx` are committed in the module root.
- No real tests; no repository/ViewModel layer, so logic is tied to Activities.
- Underscored class names (`Foo_Bar_Activity`) diverge from Kotlin convention; stay consistent unless renaming everywhere.
