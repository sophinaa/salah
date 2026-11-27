import { useEffect, useSyncExternalStore } from 'react';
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
