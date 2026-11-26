import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Figure } from './Figure.jsx';
import { Icon } from './Icon.jsx';
import { useReducedMotion } from '../hooks.js';

/**
 * A figure that moves through the positions of one rak‘ah. Auto-advances
 * with a visible pause control (and never auto-plays when reduced motion is on).
 */
const SEQUENCE = [
  { pose: 'standing', label: 'Standing' },
  { pose: 'takbir', label: 'Opening takbir' },
  { pose: 'standing', label: 'Standing and reciting' },
  { pose: 'ruku', label: 'Ruku‘ — bowing' },
  { pose: 'sides', label: 'Rising from ruku‘' },
  { pose: 'sujud', label: 'Sujud — prostration' },
  { pose: 'iftirash', label: 'Sitting between the prostrations' },
  { pose: 'sujud', label: 'Second sujud' },
  { pose: 'iftirash', label: 'Sitting for the tashahhud' },
  { pose: 'taslim', label: 'Taslim — ending the prayer' },
];

export function MovementLoop() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(!reduce);

  useEffect(() => {
    if (reduce) setPlaying(false);
  }, [reduce]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((n) => (n + 1) % SEQUENCE.length), 2200);
    return () => clearInterval(t);
  }, [playing]);

  const cur = SEQUENCE[i];
  return (
    <figure className="movement-loop" aria-label="The positions of the prayer">
      <div className="loop-stage">
        <Figure pose={cur.pose} size="lg" decorative />
      </div>
      <figcaption>
        <span className="loop-count">
          {i + 1} / {SEQUENCE.length}
        </span>
        <span className="loop-label" aria-live={playing ? 'off' : 'polite'}>
          {cur.label}
        </span>
      </figcaption>
      <div className="loop-controls">
        <button type="button" className="icon-btn" aria-label="Previous position" onClick={() => { setPlaying(false); setI((n) => (n - 1 + SEQUENCE.length) % SEQUENCE.length); }}>
          <Icon name="prev" />
        </button>
        <button type="button" className="btn btn-small btn-secondary" aria-pressed={playing} onClick={() => setPlaying((p) => !p)}>
          <Icon name={playing ? 'pause' : 'play'} /> {playing ? 'Pause' : 'Play'}
        </button>
        <button type="button" className="icon-btn" aria-label="Next position" onClick={() => { setPlaying(false); setI((n) => (n + 1) % SEQUENCE.length); }}>
          <Icon name="next" />
        </button>
      </div>
      <div className="loop-dots" role="group" aria-label="Jump to a position">
        {SEQUENCE.map((s, n) => (
          <button key={n} type="button" className="loop-dot" aria-label={`${n + 1}: ${s.label}`} aria-current={n === i} onClick={() => { setPlaying(false); setI(n); }} />
        ))}
      </div>
      <p className="fine loop-note">
        A simplified outline. Hand positions and sitting differ between the schools — <Link to="/compare">see how</Link>.
      </p>
    </figure>
  );
}
