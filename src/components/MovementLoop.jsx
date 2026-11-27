import { useEffect, useRef, useState } from 'react';
import { Figure } from './Figure.jsx';
import { Icon } from './Icon.jsx';
import { useReducedMotion } from '../hooks.js';

/**
 * A figure that moves through the positions of one rak‘ah.
 * It plays by itself, and the learner can also step through it: with the
 * back/forward buttons, by dragging the slider, by swiping, or with the arrow keys.
 * Stepping by hand pauses the autoplay briefly, then it carries on. The Pause button
 * stops it until Play is pressed. With reduced motion on, poses change without
 * animating, at a slower pace.
 */
const SEQUENCE = [
  { pose: 'standing', label: 'Standing' },
  { pose: 'takbir', label: 'Opening takbir' },
  { pose: 'standing', label: 'Reciting' },
  { pose: 'ruku', label: 'Bowing' },
  { pose: 'sides', label: 'Rising' },
  { pose: 'sujud', label: 'Prostrating' },
  { pose: 'iftirash', label: 'Sitting' },
  { pose: 'sujud', label: 'Prostrating again' },
  { pose: 'iftirash', label: 'Sitting for the tashahhud' },
  { pose: 'taslim', label: 'Ending with salam' },
];
const N = SEQUENCE.length;
const RESUME_AFTER = 5000;

export function MovementLoop() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false); // explicit Pause by the learner
  const [holding, setHolding] = useState(false); // brief pause after stepping by hand
  const holdTimer = useRef();
  const figRef = useRef(null);
  const playing = !paused && !holding;

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((n) => (n + 1) % N), reduce ? 3500 : 2400);
    return () => clearInterval(t);
  }, [playing, reduce]);

  useEffect(() => () => clearTimeout(holdTimer.current), []);

  /** Go to a position by hand, then resume autoplay after a short rest. */
  const goTo = (n) => {
    setI(((n % N) + N) % N);
    setHolding(true);
    clearTimeout(holdTimer.current);
    holdTimer.current = setTimeout(() => setHolding(false), RESUME_AFTER);
  };

  // Swipe left/right on the figure.
  useEffect(() => {
    const el = figRef.current;
    if (!el) return;
    let x0 = null, y0 = null;
    const start = (e) => {
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
    };
    const end = (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) < 40 || Math.abs(dy) > Math.abs(dx)) return;
      setI((n) => {
        const next = dx < 0 ? n + 1 : n - 1;
        return ((next % N) + N) % N;
      });
      setHolding(true);
      clearTimeout(holdTimer.current);
      holdTimer.current = setTimeout(() => setHolding(false), RESUME_AFTER);
    };
    el.addEventListener('touchstart', start, { passive: true });
    el.addEventListener('touchend', end, { passive: true });
    return () => {
      el.removeEventListener('touchstart', start);
      el.removeEventListener('touchend', end);
    };
  }, []);

  const onKey = (e) => {
    if (e.target.type === 'range') return; // the slider handles its own arrows
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(i - 1); }
  };

  return (
    <figure className="movement-loop" aria-label="An outline moving through the positions of the prayer" onKeyDown={onKey}>
      <div ref={figRef} className="loop-figure">
        <Figure pose={SEQUENCE[i].pose} size="lg" decorative />
      </div>
      <figcaption>
        <span className="loop-label" aria-live={playing ? 'off' : 'polite'}>
          {SEQUENCE[i].label}
        </span>
        <span className="loop-count">
          {i + 1} / {N}
        </span>
      </figcaption>
      <div className="loop-controls">
        <button type="button" className="icon-btn loop-step" aria-label="Previous position" onClick={() => goTo(i - 1)}>
          <Icon name="prev" />
        </button>
        <input
          type="range"
          className="loop-scrub"
          min={0}
          max={N - 1}
          step={1}
          value={i}
          aria-label="Position in the prayer"
          aria-valuetext={`${i + 1} of ${N}: ${SEQUENCE[i].label}`}
          onChange={(e) => goTo(Number(e.target.value))}
          style={{ '--pct': `${(i / (N - 1)) * 100}%` }}
        />
        <button type="button" className="icon-btn loop-step" aria-label="Next position" onClick={() => goTo(i + 1)}>
          <Icon name="next" />
        </button>
        <button
          type="button"
          className="loop-toggle"
          aria-pressed={paused}
          onClick={() => {
            clearTimeout(holdTimer.current);
            setHolding(false);
            setPaused((p) => !p);
          }}
        >
          <Icon name={paused ? 'play' : 'pause'} /> {paused ? 'Play' : 'Pause'}
        </button>
      </div>
    </figure>
  );
}
