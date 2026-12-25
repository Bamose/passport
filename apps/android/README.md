# PassGuard officer app (Android)

Native Kotlin app: scans the passport, reads the chip, checks the face and
records the decision. Face checks run on the phone. It works offline and is
locked with an admin PIN.

## Build

```bash
apps/android/scripts/fetch-models.sh
```

```bash
cd apps/android && ./gradlew testDebugUnitTest assembleDebug
```

Needs JDK 17 or newer and Android SDK 36. The APK is in
`app/build/outputs/apk/debug/`. A signed release needs
`apps/android/keystore.properties` (`storeFile`, `storePassword`, `keyAlias`,
`keyPassword`); without it the release APK is unsigned.

Another server address at build time: `-PpassguardApiUrl=https://...`. An
admin can also change it in the app.

## First start

1. Choose the language and allow the camera.
2. Choose a 6-digit admin PIN. There is no default PIN. A lost
   PIN can only be replaced from the console.
3. In Admin settings, enter the server access key once. The phone then
   registers its own signing key and deletes the access key.

## Kiosk lock

| Mode | When | What it stops |
| --- | --- | --- |
| Basic | Normal install (screen pinning) | Accidental exits only. Android's own unpin gesture still works; the app locks again when reopened and counts it. |
| Full | App is device owner | Home, Recents, other apps, status bar and safe boot. Starts by itself after a restart. |

Admin settings always shows which mode is active. To set up the full lock,
the phone must have no accounts (remove them or factory reset), then:

```bash
adb shell dpm set-device-owner et.passguard.officer/.kiosk.KioskAdminReceiver
```

Undo it in the app: Admin settings, "Remove device owner". Uninstalling is
blocked until then. A lost PIN on a device-owner phone
that cannot reach the server means a factory reset.

## Manage kiosks from the console

Console, Kiosks page: see each phone's lock state, set a new exit PIN, or turn
the lock off and on. The phone must be connected to the server once first.

There is no push or polling. An online phone picks up changes when the app
opens, a check is saved, or someone opens the PIN screen. A new PIN from the
console also ends a wrong-PIN wait, so it is the way back in after a lost PIN.

### Area lock

On the Kiosks page an admin can choose a place and a distance for each phone.
Outside it, checks are locked and a running check is ended. The kiosk lock and
the admin PIN keep working.

- Checks are also locked while location is off, not allowed, faked, or not
  found for 5 minutes.
- The rule is kept on the phone, so it works offline and after a restart.
- With the full lock, the app allows and turns on location by itself. With the
  basic lock, someone must allow exact location once.
- The server gets the state and the distance, never the phone's coordinates.
- Phones are less exact inside buildings. Use 200 metres or more and try it at
  the real desk first.

## Tests on a phone or emulator

`FaceEngineTest` compares the phone's scores with the server engine. Create
its pictures first (they stay out of git), then run the device tests:

```bash
cd apps/api && npx tsx ../android/scripts/face-fixtures.mts <page.jpg> <chip.jpg> <live.jpg>
```

```bash
cd apps/android && ./gradlew connectedDebugAndroidTest
```

Use a test phone: this command uninstalls the app and its data afterwards.

## Limits

- No country certificates are bundled (`app/src/main/assets/csca/`), so no
  chip is ever shown as "verified" and every check asks for review.
- No morph detector exists: it always says "Not checked".
- Liveness is a single-camera model plus a head turn. It can be fooled and
  must not replace the officer looking at the traveller.
- JMRTD and scuba are LGPL-3.0: check the obligations before distribution.
