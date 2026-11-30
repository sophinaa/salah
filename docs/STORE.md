# Store submission drafts

Drafts for Google Play and the App Store. Check every answer against the build you upload.

## Privacy policy URL

`https://<your-domain>/privacy.html` (the page is `public/privacy.html`; it is published with the site).

---

## Google Play: Data safety

| Question | Answer |
|---|---|
| Does your app collect or share any of the required user data types? | **No** |
| Is all of the user data collected by your app encrypted in transit? | Not applicable: no data is collected or transmitted |
| Do you provide a way for users to request that their data is deleted? | Not applicable: nothing leaves the device. (Users can clear everything with *Reset all preferences* or by uninstalling.) |

Notes for the form:
- **Location** is accessed but **not collected**. Google defines "collected" as sent off the device;
  here it is used only on the device to calculate prayer times and the qibla, and is never transmitted.
- No analytics, crash reporting, advertising, accounts or third-party SDKs that send data.
- **Permissions declared:** approximate and precise location (prayer times and qibla; approximate is
  enough), notifications and exact alarms (optional prayer reminders), internet (standard for the app
  shell; the app makes no network requests for user data).

**Content rating:** Reference, News or Educational. No user-generated content, no sharing, no purchases.
**Target audience:** general (not designed for children specifically).
**Ads:** No.

## Apple: App Privacy ("nutrition label")

**Data Not Collected.** The app does not collect any data from this app.

### iOS permission texts (in `ios/App/App/Info.plist`)

| Key | Text shown to people |
|---|---|
| `NSLocationWhenInUseUsageDescription` | Your location is used only on this device to work out prayer times and the qibla direction. It is never sent anywhere. |
| `NSMotionUsageDescription` | The compass uses your phone’s motion sensors to point towards the qibla. |
| Notifications (no text needed) | Asked in the app only when someone switches on a prayer reminder. |

Location is "while in use" only. The app never asks for background location.

### Review notes for Apple

> No login is needed. Location is optional: on the Prayer times screen, choose "Use my location" or
> search for a city (for example Glasgow). The qibla compass needs a real device. All religious
> content is labelled "Awaiting scholarly review" in the app while it is checked by qualified teachers.

---

## Listing copy

### Name
**Pray With Understanding**

### Google Play short description (max 80 characters)
> Learn salah step by step in your madhhab, with prayer times and qibla. (70)

### App Store subtitle (max 30 characters)
> Learn salah, step by step (25)

### Full description (Google Play up to 4,000 characters; App Store up to 4,000)

> Pray With Understanding is a calm, step-by-step guide to salah for new Muslims, reverts and anyone
> who was never formally taught how to pray.
>
> Choose the guide for one of the four Sunni schools (Hanafi, Maliki, Shafi‘i or Hanbali) and
> follow the prayer one position at a time. Each step shows what to do, what to say in Arabic with
> transliteration and meaning, and how the step is classified in your school. You can see where the
> schools differ, and why, without being told one is better than another.
>
> **Important:** this is an educational guide, not a replacement for a qualified teacher and not a
> fatwa service. The religious content is **awaiting scholarly review**, and every ruling is labelled
> as provisional until a qualified teacher has checked it. Please learn with a teacher where you can.
>
> What's inside:
> • A step-by-step guide to a two-rak‘ah practice prayer and the five daily prayers, following one school
> • Pixel-art figures that show each position, with gentle movements between them
> • Prayer Mode: a distraction-free view for practising (not for relying on a screen during salah)
> • Recitations to read and memorise line by line
> • Short practice exercises, with no timers, points or streaks
> • A comparison of the four schools, one topic at a time
> • Profiles of the four Imams, based on Muhammad Abu Zahra's *The Four Imams*
> • Prayer times worked out on your device, with your own method, Asr setting and minute adjustments
> • Optional prayer reminders and a qibla compass
> • Four colour themes, large text, adjustable Arabic size and reduced motion
>
> Private by design: no account, no ads, no tracking. Your data never leaves your device.

### Keywords (App Store, max 100 characters, comma-separated)
> salah,namaz,prayer,learn to pray,madhhab,hanafi,maliki,shafii,hanbali,qibla,prayer times,revert

### Category
Education (primary). Lifestyle is an alternative.
