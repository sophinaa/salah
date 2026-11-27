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
    accents: [{ d: 'M130 171 L150 171', w: 7, foot: true }],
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

/** A point part of the way from a to b. */
const along = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const f = (n) => n.toFixed(1);

/**
 * A tapered limb between two joints: a quadrilateral joining a circle of radius ra
 * at a to a circle of radius rb at b, with both ends rounded. Flat fill, no stroke.
 */
function Limb({ a, ra, b, rb, className }) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const d = `M${f(a[0] + nx * ra)} ${f(a[1] + ny * ra)} L${f(b[0] + nx * rb)} ${f(b[1] + ny * rb)} L${f(b[0] - nx * rb)} ${f(b[1] - ny * rb)} L${f(a[0] - nx * ra)} ${f(a[1] - ny * ra)} Z`;
  return (
    <g className={className}>
      <path d={d} />
      <circle cx={f(a[0])} cy={f(a[1])} r={ra} />
      <circle cx={f(b[0])} cy={f(b[1])} r={rb} />
    </g>
  );
}

const P = (p) => `${f(p[0])} ${f(p[1])}`;

/**
 * A closed shape made of quadratic curves, drawn as many short straight segments.
 * (Some browsers leave hairline gaps inside filled curved paths; straight segments
 * avoid that and look the same at any size.) `start` is a point; each entry is
 * [control, end].
 */
function curvePath(start, curves, steps = 10) {
  let d = `M${P(start)}`;
  let from = start;
  for (const [c, e] of curves) {
    for (let i = 1; i <= steps; i++) {
      const t = i / steps, m = 1 - t;
      d += ` L${P([m * m * from[0] + 2 * m * t * c[0] + t * t * e[0], m * m * from[1] + 2 * m * t * c[1] + t * t * e[1]])}`;
    }
    from = e;
  }
  return d + ' Z';
}

// Head shapes in local units (facing right, centre at 0,0, head height 26).
const HAIR = curvePath([-11.5, 3], [[[-13.8, -11], [-2.5, -13.6]], [[8.5, -15], [11.6, -4.5]], [[6, -8.2], [-1, -7.2]], [[-6.5, -5.5], [-6.2, 2.5]], [[-6.4, 7], [-8.6, 9.6]], [[-11.6, 7.5], [-11.5, 3]]]);
const BEARD = curvePath([-4.3, 4.2], [[[3, 8.2], [10.4, 7]], [[11.8, 12.6], [6.4, 14.8]], [[1, 17.2], [-3.6, 13.6]], [[-5.8, 9.4], [-4.3, 4.2]]]);
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];

/**
 * The torso as a body shape rather than a tube: rounded shoulders, the curve of the
 * upper back, the chest, and a rounded seat. `n` points to the figure's back.
 */
function Torso({ S, H }) {
  const L = Math.hypot(H[0] - S[0], H[1] - S[1]) || 1;
  const u = [(H[0] - S[0]) / L, (H[1] - S[1]) / L];
  const n = [-u[1], u[0]];
  const B0 = add(S, n, 10.5), B1 = add(add(S, u, 0.32 * L), n, 13.5), B2 = add(H, n, 12.5);
  const F2 = add(H, n, -12.5), F1 = add(add(S, u, 0.3 * L), n, -12.5), F0 = add(S, n, -9.5);
  const top = add(S, u, -8.5), seat = add(H, u, 10.5);
  const d = curvePath(F0, [[top, B0], [B1, B2], [seat, F2], [F1, F0]]);
  return <path className="fig-cloth" d={d} />;
}

/**
 * The head in profile, facing the way the figure faces: skull, short hair, a short
 * beard along the jaw, and an ear. No eyes, nose or mouth. Drawn at the origin
 * facing right, then turned to follow the neck.
 */
function Head({ x, y, r, tilt }) {
  const k = r / 13;
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${f(tilt)}) scale(${f(k)})`}>
      <ellipse className="fig-skin" cx="0" cy="0" rx="11.6" ry="13" />
      <path className="fig-hair" d={HAIR} />
      <path className="fig-hair" d={BEARD} />
      <ellipse className="fig-ear" cx="-5" cy="-0.6" rx="2.4" ry="3.4" />
    </g>
  );
}

/**
 * A modest man drawn as solid shapes in flat (matte) colours: a long garment
 * (thobe) over the body with sleeves, and the head, neck, hands and feet in a
 * natural tone. No facial features. Limbs taper from joint to joint, and each part
 * follows the pose's joints, so every position and every movement still works.
 */
function Body({ j }) {
  const hem = along(j.K, j.A, 0.55);
  const cuff = along(j.E, j.W, 0.3);
  const [hx, hy, hr] = j.head;
  const neckTop = along(j.S, [hx, hy], 0.72);
  // turn the head to follow the neck, so it bows in ruku and lowers in sujud
  const tilt = (Math.atan2(hy - j.S[1], hx - j.S[0]) * 180) / Math.PI + 90;
  const heel = along(j.T, j.A, 1.22);
  // thumb: a little before the hand, on the side the forearm bends towards
  const thumb = along(j.E, j.W, 1.08);
  return (
    <g className="fig">
      {/* lower leg and foot (heel behind the ankle) */}
      <Limb className="fig-skin" a={j.K} ra={5.4} b={j.A} rb={3.8} />
      <Limb className="fig-skin" a={heel} ra={3.6} b={j.T} rb={2.9} />
      {/* thobe: thigh, hem, then the body */}
      <Limb className="fig-cloth" a={j.H} ra={11} b={j.K} rb={10} />
      <Limb className="fig-cloth" a={j.K} ra={10} b={hem} rb={9.6} />
      <Torso S={j.S} H={j.H} />
      {/* neck and head */}
      <Limb className="fig-skin" a={along(j.S, [hx, hy], 0.15)} ra={4.8} b={neckTop} rb={4.3} />
      <Head x={hx} y={hy} r={hr} tilt={tilt} />
      {/* arm: forearm and hand with thumb, then the sleeve over the upper arm */}
      <Limb className="fig-skin" a={j.E} ra={3.9} b={j.W} rb={3.1} />
      <ellipse className="fig-skin" cx={f(j.W[0])} cy={f(j.W[1])} rx="4.4" ry="3.9" />
      <circle className="fig-skin" cx={f(thumb[0])} cy={f(thumb[1])} r="2" />
      <Limb className="fig-cloth fig-sleeve" a={j.S} ra={6.6} b={j.E} rb={5.2} />
      <Limb className="fig-cloth fig-sleeve" a={j.E} ra={5.4} b={cuff} rb={4.9} />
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
          <path key={i} className={a.foot ? 'fig-accent-foot' : 'fig-accent'} d={a.d} strokeWidth={a.w || 3} />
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
      <rect className="fig-mat" x="28" y="172" width="156" height="9" rx="2.5" />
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
