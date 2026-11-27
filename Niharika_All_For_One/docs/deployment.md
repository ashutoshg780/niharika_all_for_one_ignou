# Setup and deployment

## Prerequisites
- Android Studio (current stable), JDK 21, Android SDK 36.1, build-tools 36.0.0, NDK 28.2.13676358
- A Firebase project with an Android app `com.example.niharika_all_for_one`

## Firebase setup
1. Enable Firestore, Storage, Authentication (Phone), Crashlytics, Performance, Cloud Messaging.
2. Download `google-services.json` to `app/` (a second copy sits in `app/src/`; keep one).
3. Add SHA-1/SHA-256 fingerprints (needed for Phone Auth and Play Integrity).
4. Create `Counters` docs used by `New_Job_Activity` (field `count` = 0) - the transaction uses `update`, so the doc must already exist.
5. Seed at least one `Owner` user with `status: "Active"` by hand in the console.
6. Publish Firestore and Storage rules (see [security.md](security.md)).

## Build
```powershell
.\gradlew assembleDebug
.\gradlew assembleRelease      # needs a signing config
```
For release: enable `isMinifyEnabled`, add a keystore (not in git), bump `versionCode`/`versionName`.

## Distribution
Internal: Firebase App Distribution or direct APK. Public: Play Console AAB (`.\gradlew bundleRelease`).

## Environments
There is a single Firebase project. Recommended: separate `dev` and `prod` projects with build flavors and separate `google-services.json`.

## Backups
Schedule Firestore exports to a Cloud Storage bucket; Storage holds job photos and audio.
