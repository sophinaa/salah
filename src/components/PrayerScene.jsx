import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Figure, poseLabel } from './Figure.jsx';
import { Icon } from './Icon.jsx';
import { madhhabName } from './common.jsx';
import { usePrefs } from '../state/prefs.jsx';
import { useReducedMotion } from '../hooks.js';
import { buildSteps } from '../guide/builder.js';

/**
 * The home page's interactive prayer scene: a large figure and a row of position
 * thumbnails. It plays through the positions by itself; choosing a thumbnail (or using
 * the arrows, swiping, or the arrow keys) shows that position, then autoplay resumes
 * after a short rest. Pause stops it until Play is pressed.
 *
 * Text comes only from existing content. With a school chosen, it shows that school's
 * pose and the first movement instruction of the matching guide step. Without one, it
 * shows the figure's neutral description.
 */
const POSITIONS = [
  { key: 'standing', label: 'Standing' },
  { key: 'takbir', label: 'Takbir' },
  { key: 'ruku', label: 'Bowing' },
  { key: 'rising', label: 'Rising' },
  { key: 'sujud1', label: 'Prostrating' },
  { key: 'jalsa', label: 'Sitting' },
  { key: 'finalTashahhud', label: 'Tashahhud' },
  { key: 'taslim', label: 'Salam' },
];
const DEFAULT_POSE = { standing: 'standing', takbir: 'takbir', ruku: 'ruku', rising: 'sides', sujud1: 'sujud', jalsa: 'iftirash', finalTashahhud: 'iftirash', taslim: 'taslim' };
const N = POSITIONS.length;
const RESUME_AFTER = 5000;

export function PrayerScene() {
  const { prefs } = usePrefs();
  const madhhab = prefs.madhhab;
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const hold = useRef();
  const figRef = useRef(null);
  const stripRef = useRef(null);
  const playing = !paused && !holding;

  // Each position's pose, text and guide link, from the chosen school's practice prayer.
  const items = useMemo(() => {
    const steps = madhhab ? buildSteps(madhhab, 'practice') : [];
    return POSITIONS.map((p) => {
      const n = steps.findIndex((s) => s.key === p.key);
      const step = steps[n];
      const pose = step?.pose || DEFAULT_POSE[p.key];
      return {
        ...p,
        pose,
        text: step?.movement?.[0] || poseLabel(pose),
        to: step ? `/guide/practice/${n + 1}` : '/guide',
      };
    });
  }, [madhhab]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((n) => (n + 1) % N), reduce ? 4200 : 3200);
    return () => clearInterval(t);
  }, [playing, reduce]);
  useEffect(() => () => clearTimeout(hold.current), []);

  // Keep the current thumbnail in view inside its own row, without scrolling the page.
  useEffect(() => {
    const strip = stripRef.current;
    const el = strip?.children[i];
    if (!strip || !el) return;
    const left = el.offsetLeft - (strip.clientWidth - el.clientWidth) / 2;
    strip.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' });
  }, [i, reduce]);

  const goTo = (n) => {
    setI(((n % N) + N) % N);
    setHolding(true);
    clearTimeout(hold.current);
    hold.current = setTimeout(() => setHolding(false), RESUME_AFTER);
  };
  const goRef = useRef(goTo);
  goRef.current = goTo;
  const iRef = useRef(i);
  iRef.current = i;

  useEffect(() => {
    const el = figRef.current;
    if (!el) return;
    let x0 = null, y0 = null;
    const start = (e) => ((x0 = e.touches[0].clientX), (y0 = e.touches[0].clientY));
    const end = (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) < 40 || Math.abs(dy) > Math.abs(dx)) return;
      goRef.current(dx < 0 ? iRef.current + 1 : iRef.current - 1);
    };
    el.addEventListener('touchstart', start, { passive: true });
    el.addEventListener('touchend', end, { passive: true });
    return () => {
      el.removeEventListener('touchstart', start);
      el.removeEventListener('touchend', end);
    };
  }, []);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(i - 1); }
  };

  const cur = items[i];
  return (
    <section className="scene" aria-labelledby="scene-h" onKeyDown={onKey}>
      <h2 id="scene-h" className="sr-only">
        Explore the positions of the prayer
      </h2>
      <div className="scene-stage">
        <div className="scene-fig" ref={figRef}>
          <Figure pose={cur.pose} size="lg" label={`${cur.label}: ${poseLabel(cur.pose)}`} />
        </div>
        <div className="scene-info">
          <p className="scene-count">
            {i + 1} of {N}
          </p>
          <p className="scene-title" aria-live={playing ? 'off' : 'polite'}>
            {cur.label}
          </p>
          <p className="scene-text">{cur.text}</p>
          <p className="scene-source">{madhhab ? `From the ${madhhabName(madhhab)} guide` : 'Choose a school to see its instructions for each step.'}</p>
          <div className="scene-actions">
            <Link className="btn btn-primary" to={cur.to}>
              Learn this step <Icon name="next" />
            </Link>
            <button
              type="button"
              className="btn btn-ghost scene-play"
              aria-pressed={paused}
              onClick={() => {
                clearTimeout(hold.current);
                setHolding(false);
                setPaused((p) => !p);
              }}
            >
              <Icon name={paused ? 'play' : 'pause'} /> {paused ? 'Play' : 'Pause'}
            </button>
          </div>
        </div>
      </div>
      <div className="scene-strip-wrap">
        <button type="button" className="icon-btn scene-arrow" aria-label="Previous position" onClick={() => goTo(i - 1)}>
          <Icon name="prev" />
        </button>
        <ol className="scene-strip" ref={stripRef} aria-label="Positions">
          {items.map((it, k) => (
            <li key={it.key}>
              <button type="button" className={`scene-thumb${k === i ? ' is-current' : ''}`} aria-current={k === i ? 'step' : undefined} onClick={() => goTo(k)}>
                <Figure pose={it.pose} size="xs" animate={false} decorative />
                <span>{it.label}</span>
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="icon-btn scene-arrow" aria-label="Next position" onClick={() => goTo(i + 1)}>
          <Icon name="next" />
        </button>
      </div>
    </section>
  );
}
