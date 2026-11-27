/**
 * User preferences, persisted in localStorage. No account, no server.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from 'react';

const KEY = 'pwu:prefs:v1';

export const DEFAULTS = {
  madhhab: null, // 'hanafi' | 'maliki' | 'shafii' | 'hanbali' | null
  notSure: false, // user chose "I’m not sure yet"
  theme: 'system', // 'system' | 'light' | 'dark'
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
};

const AR_SCALE = [0.85, 1, 1.2, 1.45, 1.75];

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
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
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs));
    } catch {
      /* storage unavailable (private mode): preferences last for this session only */
    }
  }, [prefs]);

  // Reflect preferences onto <html> so CSS can respond.
  useEffect(() => {
    const root = document.documentElement;
    const theme = prefs.theme === 'system' ? (systemDark ? 'dark' : 'light') : prefs.theme;
    root.dataset.theme = theme;
    root.dataset.text = prefs.textSize;
    root.dataset.motion = prefs.reduceMotion ? 'reduce' : 'auto';
    root.style.setProperty('--ar-scale', AR_SCALE[prefs.arabicSize] ?? 1.2);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#1d120e' : '#F8F0DC');
  }, [prefs.theme, prefs.textSize, prefs.reduceMotion, prefs.arabicSize, systemDark]);

  const update = useCallback(
    (patch) => setPrefs((p) => ({ ...p, ...(typeof patch === 'function' ? patch(p) : patch) })),
    []
  );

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
      markSeen: (page) => update((s) => (s.seen[page] ? {} : { seen: { ...s.seen, [page]: true } })),
      saveProgress: (m, p, n) =>
        update((s) => (s.progress[`${m}:${p}`] === n ? {} : { progress: { ...s.progress, [`${m}:${p}`]: n } })),
    };
  }, [prefs, update]);

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export const usePrefs = () => useContext(PrefsContext);
