import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { native } from './native.js';
import { usePrefs } from './state/prefs.jsx';
import { useNavigate } from 'react-router';

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Pray With Understanding` : 'Pray With Understanding — Learn to pray with understanding';
  }, [title]);
}

/** ← / → move between steps; Escape follows `exit` (used by Prayer Mode). */
export function useStepKeys({ prev, next, exit }) {
  const navigate = useNavigate();
  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('input, select, textarea, dialog[open]')) return;
      if (e.key === 'ArrowRight' && next) navigate(next);
      else if (e.key === 'ArrowLeft' && prev) navigate(prev);
      else if (e.key === 'Escape' && exit) navigate(exit);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [prev, next, exit, navigate]);
}

/** True when the user (or their device) prefers reduced motion. */
export function useReducedMotion() {
  const { prefs } = usePrefs();
  const query = '(prefers-reduced-motion: reduce)';
  const system = useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => window.matchMedia(query).matches
  );
  return prefs.reduceMotion || system;
}

/** Record that a page on the learning path has been visited (drives the home-page path). */
export function useMarkSeen(page) {
  const { markSeen } = usePrefs();
  useEffect(() => {
    markSeen(page);
  }, [page]); // eslint-disable-line react-hooks/exhaustive-deps
}

/**
 * Horizontal swipe on touch screens: swipe left → next, swipe right → previous.
 * Ignores mostly-vertical drags so normal scrolling is unaffected.
 */
export function useSwipe(ref, { prev, next }) {
  const navigate = useNavigate();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let x0 = null, y0 = null;
    const start = (e) => {
      const t = e.touches[0];
      x0 = t.clientX;
      y0 = t.clientY;
    };
    const end = (e) => {
      if (x0 === null) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - x0, dy = t.clientY - y0;
      x0 = null;
      if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
      if (dx < 0 && next) navigate(next);
      if (dx > 0 && prev) navigate(prev);
    };
    el.addEventListener('touchstart', start, { passive: true });
    el.addEventListener('touchend', end, { passive: true });
    return () => {
      el.removeEventListener('touchstart', start);
      el.removeEventListener('touchend', end);
    };
  }, [ref, prev, next, navigate]);
}

/** A light tap of vibration on phones that support it (ignored elsewhere). */
export const haptic = (pattern = 10) => {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    /* not supported */
  }
};

/** The current time, refreshed every `ms` (default 30 s) and when the app comes back into view. */
export function useNow(ms = 30000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const tick = () => setNow(new Date());
    const t = setInterval(tick, ms);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(t);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [ms]);
  return now;
}

/** A light haptic tap when `value` changes (native app only; not on first render). */
export function useTapOnChange(value) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    native.tap();
  }, [value]);
}
