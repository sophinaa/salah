import { useEffect, useState } from 'react';
import { Figure } from './Figure.jsx';
import { Icon } from './Icon.jsx';
import { useReducedMotion } from '../hooks.js';

/**
 * A figure that moves gently through the positions of one rak‘ah, with a
 * single pause control. Never auto-plays when reduced motion is on.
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

export function MovementLoop() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(!reduce);

  useEffect(() => {
    if (reduce) setPlaying(false);
  }, [reduce]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((n) => (n + 1) % SEQUENCE.length), 2400);
    return () => clearInterval(t);
  }, [playing]);

  return (
    <figure className="movement-loop" aria-label="An outline moving through the positions of the prayer">
      <Figure pose={SEQUENCE[i].pose} size="lg" decorative />
      <figcaption>
        <span className="loop-label">{SEQUENCE[i].label}</span>
        <button type="button" className="loop-toggle" aria-pressed={!playing} onClick={() => setPlaying((p) => !p)}>
          <Icon name={playing ? 'pause' : 'play'} /> {playing ? 'Pause' : 'Play'}
        </button>
      </figcaption>
    </figure>
  );
}
