# Releasing Pray With Understanding

The app is the same React site, wrapped as native Android and iOS apps with
[Capacitor](https://capacitorjs.com). App name **Pray With Understanding**, app id
**`uk.praywithunderstanding.app`**. The app id cannot be changed after the first upload to a store.

## Every release

```sh
npm install
npm run check        # religious content references, guides, sprites
npm test             # prayer-times tests (Dundee and Glasgow, summer and winter)
npm run contrast     # WCAG AA contrast for every theme
npm run build        # builds the site into dist/
npx cap sync         # copies dist/ and plugins into android/ and ios/
```

Bump the version in both stores' terms before uploading:

| | Where | What |
|---|---|---|
| Android | `android/app/build.gradle` → `defaultConfig` | `versionCode` (whole number, +1 every upload) and `versionName` (e.g. `1.0.0`) |
| iOS | Xcode → App target → General | **Version** (e.g. `1.0.0`) and **Build** (+1 every upload) |

App icons and splash screens come from `assets/` (made by `npm run icons`).
To regenerate them: `npm run icons && npx capacitor-assets generate --android --ios --iconBackgroundColor '#E6F4EC' --iconBackgroundColorDark '#0F1626' --splashBackgroundColor '#E6F4EC' --splashBackgroundColorDark '#0F1626'`.

---

## Android (Google Play)

### One-time setup

1. Install **Android Studio** from <https://developer.android.com/studio>. It includes the Android SDK
   and a suitable Java (JDK 21). Open it once and let it finish downloading the SDK.
2. Create a **Google Play Console** account (US$25 once): <https://play.google.com/console>.
3. Create an **upload key** and keep it safe. Losing it means contacting Google to reset it:
   ```sh
   keytool -genkey -v -keystore ~/pwu-upload.jks -keyalg RSA -keysize 2048 -validity 10000 -alias upload
   ```
   Store the `.jks` file and its passwords in a password manager. **Never commit them.**

### Test on a phone or emulator

```sh
npm run build && npx cap sync android
npx cap open android        # opens the project in Android Studio
```
In Android Studio press **Run ▶** with a phone plugged in (USB debugging on) or an emulator.

### Build the signed release (AAB)

**Android Studio (easiest):** *Build → Generate Signed App Bundle or APK → Android App Bundle*,
choose `~/pwu-upload.jks`, alias `upload`, build variant **release**. The file appears in
`android/app/release/app-release.aab`.

**Command line (alternative):**
```sh
cd android
./gradlew bundleRelease \
  -Pandroid.injected.signing.store.file=$HOME/pwu-upload.jks \
  -Pandroid.injected.signing.store.password='…' \
  -Pandroid.injected.signing.key.alias=upload \
  -Pandroid.injected.signing.key.password='…'
# → android/app/build/outputs/bundle/release/app-release.aab
```
(Use the Java that comes with Android Studio: `export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"`.)

### Upload

Play Console → *Create app* → upload the AAB to **Internal testing** first, install it from the
test link, then promote to Production. Use Play App Signing (the default).

**Exact reminder times:** Android 14+ may deliver reminders a few minutes late unless the person
allows *Alarms and reminders*. The app offers a button for this. The permission
(`SCHEDULE_EXACT_ALARM`, from the notifications plugin) is user-granted. If Play asks about it, explain
that the app sends prayer-time reminders the person has switched on.

---

## iOS (App Store)

### One-time setup

1. A Mac with **Xcode** from the Mac App Store (free, large download). This Mac (macOS 15) can do it.
   *No Mac?* A cloud build service such as Codemagic, Ionic Appflow or Bitrise can build and upload
   the iOS app from this repository.
2. Join the **Apple Developer Program** (US$99 per year): <https://developer.apple.com/programs/>.
3. In App Store Connect, create the app with bundle id `uk.praywithunderstanding.app`.

### Test and archive

```sh
npm run build && npx cap sync ios
npx cap open ios            # opens ios/App in Xcode
```
In Xcode: select the **App** target → *Signing & Capabilities* → choose your Team (automatic signing).
Run ▶ on a connected iPhone to test. Then choose *Any iOS Device* → *Product → Archive* →
*Distribute App → App Store Connect → Upload*. Test through **TestFlight** before submitting.

Permission texts shown to people are in `ios/App/App/Info.plist`
(`NSLocationWhenInUseUsageDescription`, `NSMotionUsageDescription`). Notifications need no text.
Export compliance: the app uses no encryption beyond the standard system HTTPS, so answer
"No" to non-exempt encryption.

---

## Store checklist

- [ ] `npm run check`, `npm test` and `npm run contrast` pass; `npm run build` has no errors
- [ ] Version and build numbers bumped (Android `versionCode`, iOS Build)
- [ ] Tested on a real Android phone and a real iPhone: guide, Prayer Mode, prayer times,
      location permission (allow and deny), city search, qibla compass, reminders (allow, deny,
      "minutes before"), every theme, large text, reduced motion
- [ ] Privacy policy published at a public URL (`public/privacy.html` is served at `/privacy.html`)
- [ ] Store listing text from `docs/STORE.md` (states that content is awaiting scholarly review)
- [ ] Google Play **Data safety**: answers in `docs/STORE.md` (no data collected or shared)
- [ ] Apple **App Privacy**: "Data Not Collected"
- [ ] Screenshots: phone (and 7"/10" tablet for Play, 6.7"/6.5" iPhone for Apple), taken in Mint
- [ ] Content rating questionnaire (Play) and age rating (Apple): educational, no user content
- [ ] Category: Education (or Lifestyle); contact email; support URL
- [ ] Reviewer notes: the app needs no login; location is optional (a city can be chosen instead)
