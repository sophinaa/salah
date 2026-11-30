# Pray With Understanding

A mobile-first educational site introducing the four Sunni madhhabs (Hanafi, Maliki, Shafi‘i, Hanbali) with a step-by-step salah guide that follows one school at a time.

Built with React 19, React Router 7 and Vite.

```sh
npm install
npm run dev        # development server
npm run build      # production build into dist/
npm run preview    # serve the production build locally
npm run check      # validates every content reference and builds every school's guide
```

The app uses clean URLs (`/guide/fajr/3`), so when deploying, configure the host to serve `index.html` for unknown paths (the standard single-page-app fallback on Netlify, Vercel, Cloudflare Pages and similar).

## Structure

```
src/data/                ← all religious content (edit here; plain JS, no React)
  guides/hanafi.js       ← one self-contained file per school: stages, rulings, manuals still to check against
  guides/maliki.js
  guides/shafii.js
  guides/hanbali.js
  recitations.js         ← Arabic, transliteration, meaning, audio path, references
  comparison.js          ← comparison topics
  imams.js               ← the four Imams' lives and methods, checked against Abu Zahra's The Four Imams
  madhhabs.js  faq.js  prayers.js  sources.js  reviewers.js  review.js
src/
  guide/builder.js       ← builds a prayer's step list from ONE school's file
  components/            ← AppShell, PrayerScene, Figure (illustrations), RecitationCard, RulingList, dialogs…
  pages/                 ← one component per route
  practice/questions.js  ← Practise-page questions, generated only from the data files above
  state/prefs.jsx        ← preferences context (persisted to localStorage)
  state/ui.jsx           ← open dialog + screen-reader announcements
  components/AppShell.jsx← app layout: tabs, top bar, sidebar, which tab/title/back each screen has
  App.jsx                ← routes, focus management on navigation
public/
  manifest.webmanifest   ← installable app ("Add to Home Screen")
  sw.js                  ← offline support
  icons/                 ← app icons (icon.svg is the source for the PNGs)
src/styles.css           ← all styles; colours and fonts are tokens at the top
```

## App behaviour

- **Phones:** a top bar (back button + screen title) and a bottom tab bar — Home, Learn, Pray, Recite, Practise. The tab bar hides while a prayer is in progress. Settings and the madhhab picker open as bottom sheets. Swipe left/right to move between prayer steps.
- **Larger screens (≥900px):** a left sidebar replaces the tabs.
- **Installable and offline:** in production the site registers `public/sw.js`, so it can be added to a phone's home screen and keeps working offline once visited. When you deploy changes to the service worker's caching, bump `VERSION` in `sw.js`. Page and asset updates are picked up automatically.

## Interactive features

- **Moving figures** — each pose is a skeleton of joints (`components/Figure.jsx`), drawn as a modest, faceless man in a thobe using flat (matte) shapes, so he moves smoothly between positions in the guide, with a “Replay movement” button.
- **Home prayer scene** (`components/PrayerScene.jsx`) — a large figure and eight position thumbnails. It plays by itself; tapping a thumbnail, the arrows, swiping or the arrow keys shows a position, and autoplay resumes after 5 seconds. With a school chosen it shows that school's pose and instruction and links to that step of the guide.
- **Step strip** — each prayer step shows the whole prayer as a row of small figures, so upcoming steps are always visible.
- **Memorise mode** — every recitation can hide its Arabic so learners recall it line by line, then mark it “I knew it” or “Still learning”.
- **Practise** (`/practise`) — four games: put the positions in order, name the position, where is this recited, and know the differences. They introduce no new religious content: questions are built from the selected school's guide data and the comparison data, and `npm run check` validates them for every school.
- All animation respects the reduced-motion setting (the site's toggle and the device setting). Progress and best scores are stored only in the browser.

## Content review workflow

- Every record has `reviewStatus: 'awaiting-review'`. The UI shows an **“Awaiting scholarly review”** badge, and rulings are labelled **“Provisional classification”**, until a record's status is changed to `'reviewed'`.
- **Sources are a separate check from review.** A ruling names a book only once it has actually been checked against it: add `verifiedSources: [{ source, locator, checkedOn }]`. Until then, `checkAgainst` lists the school manuals it is waiting for, and these are never shown as its sources. `npm run check` enforces this.
- The Imam profiles (`imams.js`) were checked against Abu Zahra's *The Four Imams* (Dar Al-Taqwa, 1999). Each item is marked as the book's exact words or as our summary, with the part, section and the page that section begins on.
- Withheld content is not displayed until it has been verified:
  - the **index-finger** practice for each school (`comparison.js`, `practices: null`)
  - the **Maliki qunut** wording (`recitations.js`, `lines: null`)
  - the **Witr** guide (`prayers.js`, `available: false`)
  - posture differences described for **women** in some schools
- **Audio**: put the file in `public/audio/` and set `audio: '/audio/<file>.mp3'` on a recitation once a qualified reciter has recorded it and the recording has been checked. It plays at 0.75× speed and never autoplays. Synthesised speech is intentionally not used.
- Reviewers are listed in `src/data/reviewers.js` and shown on the About page.
