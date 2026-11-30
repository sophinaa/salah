/**
 * One storage adapter for the whole app.
 *  - In the native app: Capacitor Preferences (the iOS web view can clear localStorage).
 *  - On the web: localStorage.
 * Reads are synchronous from an in-memory copy loaded once at start-up by `initStorage()`;
 * writes update the copy and save in the background. A localStorage copy is also kept,
 * so the theme can be applied before the first paint (see index.html).
 *
 * Migration: the first time the app runs with Preferences, any data already in
 * localStorage (madhhab, reduced motion, progress, quiz scores, bookmarks, theme,
 * location, prayer-time settings) is copied across once.
 */
import { native } from '../native.js';

const KEYS = ['pwu:prefs:v1'];
const MIGRATED = 'pwu:migrated-to-preferences';
const cache = new Map();

const ls = {
  get: (k) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* private mode or full: the in-memory copy still works for this session */
    }
  },
};

export async function initStorage() {
  const prefs = native.preferences;
  if (!prefs) {
    KEYS.forEach((k) => cache.set(k, ls.get(k)));
    return;
  }
  const migrated = (await prefs.get({ key: MIGRATED })).value === '1';
  for (const k of KEYS) {
    let { value } = await prefs.get({ key: k });
    if (value == null && !migrated) {
      value = ls.get(k);
      if (value != null) await prefs.set({ key: k, value });
    }
    cache.set(k, value);
    if (value != null) ls.set(k, value);
  }
  if (!migrated) await prefs.set({ key: MIGRATED, value: '1' });
}

export const storage = {
  getItem: (k) => (cache.has(k) ? cache.get(k) : ls.get(k)),
  setItem(k, v) {
    cache.set(k, v);
    ls.set(k, v);
    native.preferences?.set({ key: k, value: v }).catch(() => {});
  },
};
