/**
 * User preferences, saved only on this device (see state/storage.js). No account, no server.
 */
import { watchDevice } from '../times/location.js';
import { DEFAULT_TIMES } from '../times/compute.js';
import { storage } from './storage.js';
import { DEFAULT_REMINDERS } from '../times/reminders.js';
import { native } from '../native.js';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from 'react';

const KEY = 'pwu:prefs:v1';

const DEFAULTS = {
  madhhab: null, // 'hanafi' | 'maliki' | 'shafii' | 'hanbali' | null
  notSure: false, // user chose "I’m not sure yet"
  theme: 'auto', // 'auto' | 'mint' | 'midnight' | 'sand' | 'dusk'
  textSize: 'normal', // 'normal' | 'large' | 'larger'
  arabicSize: 2, // 0–4
  showTransliteration: true,
  showTranslation: true,
  reduceMotion: false,
  surahChoice: 'ikhlas',
  bookmarks: [], // [{ madhhab, prayer, uid, savedAt }]
  progress: {}, // { [`${madhhab}:${prayer}`]: stepNumber }
  recitationStatus: {}, // { [recitationId]: 'learned' | 'learning' }
  quizBest: {}, // { [gameId]: { score, total } }
  seen: {}, // pages visited on the learning path, e.g. { madhhabs: true, compare: true }
  place: null, // { name, country, lat, lng, tz, source: 'device' | 'city' }: stored only on this device
  times: DEFAULT_TIMES, // calculation settings: see src/times/compute.js
  reminders: DEFAULT_REMINDERS, // prayer reminders (native app only): see src/times/reminders.js
};

const AR_SCALE = [0.85, 1, 1.2, 1.45, 1.75];

export const THEMES = [
  { id: 'auto', label: 'Auto', hint: 'Mint or Midnight, following your device' },
  { id: 'mint', label: 'Mint', dark: false, color: '#E6F4EC' },
  { id: 'midnight', label: 'Midnight', dark: true, color: '#0F1626' },
  { id: 'sand', label: 'Sand', dark: false, color: '#F5EBD8' },
  { id: 'dusk', label: 'Dusk', dark: true, color: '#1E1520' },
];
const LEGACY_THEME = { system: 'auto', light: 'mint', dark: 'midnight' };

/** The theme actually shown: Auto follows the device (Mint when light, Midnight when dark). */
export const resolveTheme = (pref, systemDark) => {
  const t = LEGACY_THEME[pref] || pref;
  if (THEMES.some((x) => x.id === t && t !== 'auto')) return t;
  return systemDark ? 'midnight' : 'mint';
};

function load() {
  try {
    const raw = storage.getItem(KEY);
    const p = raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
    if (LEGACY_THEME[p.theme]) p.theme = LEGACY_THEME[p.theme]; // one-time move from the old light/dark setting
    p.times = { ...DEFAULT_TIMES, ...p.times, adjust: { ...DEFAULT_TIMES.adjust, ...p.times?.adjust } };
    p.reminders = { ...DEFAULT_REMINDERS, ...p.reminders, on: { ...DEFAULT_REMINDERS.on, ...p.reminders?.on } };
    return p;
  } catch {
    return { ...DEFAULTS };
  }
}

const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const subscribeDark = (cb) => {
  darkQuery.addEventListener('change', cb);
  return () => darkQuery.removeEventListener('change', cb);
};

const PrefsContext = createContext(null);

export function PrefsProvider({ children }) {
  const [prefs, setPrefs] = useState(load);
  const systemDark = useSyncExternalStore(subscribeDark, () => darkQuery.matches);

  useEffect(() => {
    storage.setItem(KEY, JSON.stringify(prefs));
  }, [prefs]);

  // Reflect preferences onto <html> so CSS can respond.
  useEffect(() => {
    const root = document.documentElement;
    const theme = resolveTheme(prefs.theme, systemDark);
    root.dataset.theme = theme;
    root.dataset.text = prefs.textSize;
    root.dataset.motion = prefs.reduceMotion ? 'reduce' : 'auto';
    root.style.setProperty('--ar-scale', AR_SCALE[prefs.arabicSize] ?? 1.2);
    const t = THEMES.find((x) => x.id === theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t?.color);
    native.setStatusBar(t?.dark, t?.color);
  }, [prefs.theme, prefs.textSize, prefs.reduceMotion, prefs.arabicSize, systemDark]);

  const update = useCallback(
    (patch) => setPrefs((p) => ({ ...p, ...(typeof patch === 'function' ? patch(p) : patch) })),
    []
  );

  useEffect(() => {
    if (prefs.place?.source !== 'device') return;
    let stop;
    let active = true;
    const follow = () => {
      stop?.();
      stop = undefined;
      if (document.visibilityState === 'hidden') return;
      stop = watchDevice((place) => update((p) => {
        if (!active || p.place?.source !== 'device' || (p.place.lat === place.lat && p.place.lng === place.lng && p.place.tz === place.tz)) return {};
        return { place };
      }), () => { /* Keep the last location; the location button allows a retry. */ });
    };
    follow();
    document.addEventListener('visibilitychange', follow);
    return () => { active = false; stop?.(); document.removeEventListener('visibilitychange', follow); };
  }, [prefs.place?.source, update]);

  const value = useMemo(() => {
    const same = (b, m, p, u) => b.madhhab === m && b.prayer === p && b.uid === u;
    return {
      prefs,
      update,
      reset: () => setPrefs({ ...DEFAULTS }),
      chooseMadhhab: (id) => update({ madhhab: id, notSure: false }),
      chooseNotSure: () => update({ madhhab: null, notSure: true }),
      isBookmarked: (m, p, u) => prefs.bookmarks.some((b) => same(b, m, p, u)),
      toggleBookmark: (m, p, u) => {
        const exists = prefs.bookmarks.some((b) => same(b, m, p, u));
        update((s) => ({
          bookmarks: exists
            ? s.bookmarks.filter((b) => !same(b, m, p, u))
            : [...s.bookmarks, { madhhab: m, prayer: p, uid: u, savedAt: Date.now() }],
        }));
        return !exists;
      },
      setRecitationStatus: (id, status) => update((s) => ({ recitationStatus: { ...s.recitationStatus, [id]: status } })),
      saveQuizScore: (game, score, total) =>
        update((s) => {
          const best = s.quizBest[game];
          return !best || score / total > best.score / best.total ? { quizBest: { ...s.quizBest, [game]: { score, total } } } : {};
        }),
      setTimes: (patch) => update((s) => ({ times: { ...s.times, ...patch } })),
      markSeen: (page) => update((s) => (s.seen[page] ? {} : { seen: { ...s.seen, [page]: true } })),
      saveProgress: (m, p, n) =>
        update((s) => (s.progress[`${m}:${p}`] === n ? {} : { progress: { ...s.progress, [`${m}:${p}`]: n } })),
    };
  }, [prefs, update]);

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export const usePrefs = () => useContext(PrefsContext);
