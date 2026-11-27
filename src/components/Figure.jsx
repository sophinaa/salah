/**
 * Simple, respectful side-view figures for each prayer position.
 *
 * Each pose is a skeleton of named joints, so the figure can move smoothly
 * from one position to the next. Deliberately abstract (no faces); colours
 * come from CSS custom properties, so they adapt to light and dark mode.
 */
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks.js';

// Joints: head [x, y, r], S shoulder, H hip, K knee, A ankle, T toe, E elbow, W wrist/hand.
const STAND = { head: [101, 40, 13], S: [100, 62], H: [100, 112], K: [100, 141], A: [100, 170], T: [115, 170] };
// Sitting: the shin rests on the floor and rises to a raised heel; the upright foot runs down to toes bent on the floor.
const IFTIRASH = { head: [94, 80, 13], S: [92, 100], H: [90, 152], K: [128, 167], A: [76, 160], T: [82, 170], E: [102, 132], W: [124, 158] };

const ARROW_RIGHT = [
  { d: 'M136 104 L176 104' },
  { d: 'M168 97 L176 104 L168 111' },
  { text: 'Qiblah', x: 156, y: 94 },
];
const HEAD_TURN = [{ d: 'M110 70 Q124 64 128 78' }, { d: 'M122 76 L128 79 L131 72' }];

export const POSES = {
  standing: { label: 'Standing upright, hands resting by the sides', j: { ...STAND, E: [103, 87], W: [105, 110] } },
  sides: { label: 'Standing upright, hands resting by the sides', j: { ...STAND, E: [103, 87], W: [105, 110] } },
  'folded-low': { label: 'Standing, right hand folded over the left, below the navel', j: { ...STAND, E: [103, 92], W: [119, 101] } },
  'folded-mid': {
    label: 'Standing, right hand folded over the left, above the navel and below the chest',
    j: { ...STAND, E: [103, 85], W: [119, 88] },
  },
  takbir: { label: 'Standing with both hands raised for the opening takbir', j: { ...STAND, E: [116, 79], W: [113, 46] } },
  qunut: { label: 'Standing with hands raised in front, palms upward, for qunut', j: { ...STAND, E: [106, 94], W: [131, 81] } },
  qiblah: { label: 'Standing, facing the direction of the qiblah', j: { ...STAND, E: [103, 87], W: [105, 110] }, accents: ARROW_RIGHT },
  ruku: {
    label: 'Bowing in ruku‘: back straight and level, hands on the knees',
    // Legs straight, weight over the feet; foot flat on the floor with toes towards the qiblah, as in standing.
    j: { head: [150, 111, 13], S: [131, 110], H: [80, 110], K: [83, 140], A: [86, 170], T: [102, 170], E: [108, 126], W: [86, 140] },
  },
  sujud: {
    label: 'Prostrating in sujud: forehead, nose, hands, knees and toes on the ground, elbows raised',
    // Knees on the floor; shin lifts to a raised heel; foot runs down to the toes, which rest on the ground.
    j: { head: [154, 158, 12], S: [138, 149], H: [96, 124], K: [103, 167], A: [62, 160], T: [72, 170], E: [127, 162], W: [146, 170] },
  },
  iftirash: { label: 'Sitting in iftirash: sitting on the left foot with the right foot upright', j: IFTIRASH },
  tawarruk: {
    label: 'Sitting in tawarruk: seated on the left hip, left foot coming out beneath the right shin, right foot upright',
    j: { head: [92, 94, 13], S: [90, 114], H: [88, 165], K: [130, 166], A: [100, 160], T: [106, 170], E: [102, 144], W: [124, 161] },
    accents: [{ d: 'M130 171 L150 171', w: 7 }],
  },
  taslim: { label: 'Seated, turning the head to the right and then to the left for the salam', j: IFTIRASH, accents: HEAD_TURN },
};

export const poseLabel = (pose) => (POSES[pose] || POSES.standing).label;

const KEYS = ['S', 'H', 'K', 'A', 'T', 'E', 'W'];
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const mix = (from, to, t) => {
  const out = { head: to.head.map((v, i) => lerp(from.head[i], v, t)) };
  KEYS.forEach((k) => (out[k] = [lerp(from[k][0], to[k][0], t), lerp(from[k][1], to[k][1], t)]));
  return out;
};
const jointsOf = (pose) => (POSES[pose] || POSES.standing).j;

/**
 * Animates joints towards the target pose. `replay` (any changing value)
 * restarts the movement from `from`.
 */
function useAnimatedJoints(pose, { from, replay, duration = 700 }) {
  const reduce = useReducedMotion();
  const [joints, setJoints] = useState(() => jointsOf(pose));
  const current = useRef(joints);
  const first = useRef(true);

  useEffect(() => {
    const target = jointsOf(pose);
    const isFirst = first.current;
    first.current = false;
    const start = replay && from ? jointsOf(from) : current.current;
    if (reduce || (isFirst && !replay)) {
      current.current = target;
      setJoints(target);
      return;
    }
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      const j = mix(start, target, ease(t));
      current.current = j;
      setJoints(j);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [pose, replay]); // eslint-disable-line react-hooks/exhaustive-deps

  return joints;
}

const seg = (...pts) => `M${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L')}`;

function Body({ j }) {
  return (
    <g className="fig">
      <path className="fig-line" d={seg(j.K, j.A)} strokeWidth="11" />
      <path className="fig-line" d={seg(j.A, j.T)} strokeWidth="9" />
      <path className="fig-line" d={seg(j.H, j.K)} strokeWidth="12" />
      <path className="fig-line" d={seg(j.S, j.H)} strokeWidth="17" />
      <circle className="fig-head" cx={j.head[0]} cy={j.head[1]} r={j.head[2]} />
      <path className="fig-line" d={seg(j.S, j.E, j.W)} strokeWidth="9" />
    </g>
  );
}

function Accents({ pose }) {
  const accents = (POSES[pose] || POSES.standing).accents || [];
  return (
    <g className="fig-accents" key={pose}>
      {accents.map((a, i) =>
        a.text ? (
          <text key={i} className="fig-text" x={a.x} y={a.y} textAnchor="middle">
            {a.text}
          </text>
        ) : (
          <path key={i} className="fig-accent" d={a.d} strokeWidth={a.w || 3} />
        )
      )}
    </g>
  );
}

/**
 * @param pose      pose id
 * @param from      pose to start from when `replay` changes
 * @param replay    change this value to replay the movement
 * @param animate   false renders a static figure (e.g. small thumbnails)
 */
export function Figure({ pose, size = 'md', decorative = false, from, replay, animate = true }) {
  const p = POSES[pose] || POSES.standing;
  const animated = useAnimatedJoints(pose, { from, replay });
  const j = animate ? animated : p.j;
  return (
    <svg
      className={`figure figure-${size}`}
      viewBox="20 20 170 165"
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': p.label })}
    >
      {!decorative && <title>{p.label}</title>}
      <rect className="fig-mat" x="28" y="173" width="156" height="7" rx="3.5" />
      <Body j={j} />
      <Accents pose={pose} />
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
