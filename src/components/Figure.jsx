/**
 * The prayer figure as a pixel sprite.
 *
 * Each pose's 32×32 sprite is stored as data in src/sprites/sprites.js (generated
 * from the pose skeletons in src/sprites/skeleton.js). Which sprite a step shows comes
 * from the step's own `pose` in the school data, never from the school's name.
 * Colours come from the theme tokens. Moving between poses plays four frames in the
 * style of a game sprite (CSS steps() timing, about half a second); with reduced
 * motion, only the final pose is shown.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks.js';
import { SPRITES } from '../sprites/sprites.js';
import { POSES, poseLabel } from '../sprites/skeleton.js';
import { mixJoints, rasterize, toPixels, SIZE } from '../sprites/raster.js';

export { poseLabel };

const LETTERS = ['o', 'm', 'M', 'c', 's', 'k', 'K', 'h', 'a'];
const pathCache = new Map();

/** One <path> per palette colour; each run of same-colour cells in a row is one rectangle. */
function paths(grid, dx = 0) {
  const key = grid.join('') + dx;
  if (pathCache.has(key)) return pathCache.get(key);
  const d = Object.fromEntries(LETTERS.map((l) => [l, '']));
  grid.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let w = 1;
      while (row[x + w] === ch) w++;
      if (ch !== '.' && d[ch] !== undefined) d[ch] += `M${x + dx} ${y}h${w}v1h-${w}z`;
      x += w;
    }
  });
  const out = LETTERS.filter((l) => d[l]).map((l) => <path key={l + dx} className={`sp-${l}`} d={d[l]} />);
  pathCache.set(key, out);
  return out;
}

const spriteOf = (pose) => SPRITES[pose] || SPRITES.standing;
const FRAMES = [0.25, 0.5, 0.75];

const joints = (pose) => (POSES[pose] || POSES.standing).j;
const between = (a, b, ts) => ts.map((t) => rasterize(mixJoints(joints(a), joints(b), t)));

/**
 * The frames for a move from one pose to another: start, three in-betweens, end.
 * With `via` (e.g. hands raised while rising from ruku‘), the figure passes through
 * that pose on the way: eight frames instead of five.
 */
function framesBetween(from, to, via) {
  if (via && via !== from && via !== to) {
    return [spriteOf(from), ...between(from, via, [0.33, 0.67]), spriteOf(via), spriteOf(via), ...between(via, to, [0.33, 0.67]), spriteOf(to)];
  }
  return [spriteOf(from), ...between(from, to, FRAMES), spriteOf(to)];
}

/**
 * @param pose      pose id from the step data
 * @param label     accessible name (defaults to the pose description)
 * @param from      pose to move from when `replay` changes
 * @param via       optional pose passed through during the movement
 * @param replay    change this value to replay the movement
 * @param animate   false renders a still sprite (e.g. thumbnails)
 */
export function Figure({ pose, size = 'md', decorative = false, label, from, via, replay, animate = true }) {
  const reduce = useReducedMotion();
  const p = POSES[pose] || POSES.standing;
  const name = label || p.label;
  const prev = useRef(pose);
  const [move, setMove] = useState(null); // { from, to, key }

  // Play a movement when the pose changes, or when Replay is pressed.
  useEffect(() => {
    const was = prev.current;
    prev.current = pose;
    if (!animate || reduce) return setMove(null);
    if (replay && from && from !== pose) return setMove({ from, to: pose, key: `r${replay}` });
    if (was !== pose) setMove({ from: was, to: pose, key: `${was}>${pose}` });
  }, [pose, replay]); // eslint-disable-line react-hooks/exhaustive-deps

  const frames = useMemo(() => (move ? framesBetween(move.from, move.to, via) : null), [move]); // eslint-disable-line react-hooks/exhaustive-deps
  const text = (p.accents || []).filter((a) => a.text);

  return (
    <svg
      className={`figure figure-${size} sprite`}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      shapeRendering="crispEdges"
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': name })}
    >
      {!decorative && <title>{name}</title>}
      {frames ? (
        <g key={move.key} className={frames.length > 5 ? 'sp-strip sp-strip-long' : 'sp-strip'} onAnimationEnd={() => setMove(null)}>
          {frames.map((g, i) => paths(g, i * SIZE))}
        </g>
      ) : (
        paths(spriteOf(pose))
      )}
      {!frames &&
        text.map((t) => {
          const [x, y] = toPixels(t.x, t.y);
          return (
            <text key={t.text} className="sp-text" x={x} y={y} textAnchor="middle">
              {t.text}
            </text>
          );
        })}
    </svg>
  );
}

/**
 * Top-down diagram of foot placement for the two sitting positions.
 * The person faces the top of the diagram (towards the qiblah).
 */
export function SittingDiagram({ kind }) {
  const taw = kind === 'tawarruk';
  const desc = taw
    ? 'Tawarruk, seen from above: the seat rests on the floor to the left, the left foot comes out to the right beneath the right shin, and the right foot is upright with toes towards the qiblah.'
    : 'Iftirash, seen from above: the left foot lies flat beneath the seat, and the right foot is upright behind with toes towards the qiblah.';
  const seat = taw ? { cx: 60, cy: 78 } : { cx: 80, cy: 78 };
  const fx = taw ? 112 : 104;
  const lx = taw ? 140 : 132;
  return (
    <svg className="sitting-diagram" viewBox="0 0 160 130" role="img" aria-label={desc}>
      <title>{desc}</title>
      <path className="fig-accent" d="M80 26 L80 6 M73 13 L80 6 L87 13" strokeWidth="2.5" fill="none" />
      <text className="fig-text" x="96" y="18">Qiblah</text>
      <circle className="fig-seat" cx={seat.cx} cy={seat.cy} r="22" />
      <text className="fig-text fig-text-sm" x={seat.cx} y={seat.cy - 26} textAnchor="middle">seat</text>
      {taw ? <ellipse className="fig-foot" cx="104" cy="88" rx="26" ry="8" /> : <ellipse className="fig-foot" cx="80" cy="82" rx="24" ry="8" />}
      <text className="fig-text fig-text-sm" x={taw ? 132 : 108} y={taw ? 106 : 100} textAnchor="middle">left foot</text>
      <rect className="fig-foot-up" x={fx} y="54" width="12" height="26" rx="6" />
      <circle className="fig-toe" cx={fx + 3} cy="52" r="2" />
      <circle className="fig-toe" cx={fx + 9} cy="52" r="2" />
      <text className="fig-text fig-text-sm" x={lx} y="50" textAnchor="middle">right foot</text>
      <text className="fig-text fig-text-sm" x={lx} y="61" textAnchor="middle">upright</text>
    </svg>
  );
}
