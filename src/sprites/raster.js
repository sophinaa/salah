/**
 * Turns a pose skeleton (src/sprites/skeleton.js) into a 32×32 pixel sprite.
 * Used by scripts/make-sprites.mjs to produce the stored sprites, and at runtime
 * for the in-between frames of a movement. Pure JS, no React.
 *
 * Each cell is one character, a "palette letter":
 *   .  empty                 o  outline
 *   c  clothing (thobe)      s  sleeve (clothing shade)
 *   k  skin (head, hands)    K  skin shade (ear)
 *   h  hair and beard        a  accent (arrows)
 *   m  prayer mat            M  mat edge
 * Faceless by design: the head is a solid shape with hair and beard; no eyes,
 * nose or mouth.
 */
export const SIZE = 32;
const X0 = 20, Y0 = 15, CELL = 170 / SIZE; // drawing units per pixel
// Pixel-art proportions: bodies a little wider and heads a little larger than life,
// so each pose reads clearly at 32 pixels. The joints (the pose itself) are unchanged.
const W = 1.2, HEAD = 1.15;

const along = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];

function segDist(p, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const L2 = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2));
  return [Math.hypot(p[0] - (a[0] + dx * t), p[1] - (a[1] + dy * t)), t];
}
/** A limb that tapers from radius ra at a to rb at b. */
const limb = (a, ra, b, rb) => (p) => {
  const [d, t] = segDist(p, a, b);
  return d <= (ra + (rb - ra) * t) * W;
};
const polyline = (pts, w) => (p) => pts.slice(1).some((b, i) => segDist(p, pts[i], b)[0] <= w / 2);
function inPoly(p, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
/** Points along a chain of quadratic curves: start, then [control, end] pairs. */
function curve(start, parts, steps = 10) {
  const pts = [start];
  let from = start;
  for (const [c, e] of parts) {
    for (let i = 1; i <= steps; i++) {
      const t = i / steps, m = 1 - t;
      pts.push([m * m * from[0] + 2 * m * t * c[0] + t * t * e[0], m * m * from[1] + 2 * m * t * c[1] + t * t * e[1]]);
    }
    from = e;
  }
  return pts;
}

// Head shapes in local units (facing right, centre 0,0, head height 26).
const HAIR = curve([-11.5, 3], [[[-13.8, -11], [-2.5, -13.6]], [[8.5, -15], [11.6, -4.5]], [[6, -8.2], [-1, -7.2]], [[-6.5, -5.5], [-6.2, 2.5]], [[-6.4, 7], [-8.6, 9.6]], [[-11.6, 7.5], [-11.5, 3]]]);
const BEARD = curve([-4.3, 4.2], [[[3, 8.2], [10.4, 7]], [[11.8, 12.6], [6.4, 14.8]], [[1, 17.2], [-3.6, 13.6]], [[-5.8, 9.4], [-4.3, 4.2]]]);

/** The figure's shapes, back to front: [palette letter, test(point) → covered?]. */
function shapes(j) {
  const hem = along(j.K, j.A, 0.55);
  const cuff = along(j.E, j.W, 0.3);
  const heel = along(j.T, j.A, 1.22);
  const [hx, hy, hr] = j.head;
  const tilt = Math.atan2(hy - j.S[1], hx - j.S[0]) + Math.PI / 2;
  const k = (hr / 13) * HEAD;
  const local = (p) => {
    // drawing units → the head's own upright frame
    const dx = p[0] - hx, dy = p[1] - hy, c = Math.cos(-tilt), s = Math.sin(-tilt);
    return [(dx * c - dy * s) / k, (dx * s + dy * c) / k];
  };
  // torso: shoulders, upper back, chest, seat
  const L = Math.hypot(j.H[0] - j.S[0], j.H[1] - j.S[1]) || 1;
  const u = [(j.H[0] - j.S[0]) / L, (j.H[1] - j.S[1]) / L];
  const n = [-u[1], u[0]];
  const B0 = add(j.S, n, 10.5 * W), B1 = add(add(j.S, u, 0.32 * L), n, 13.5 * W), B2 = add(j.H, n, 12.5 * W);
  const F2 = add(j.H, n, -12.5 * W), F1 = add(add(j.S, u, 0.3 * L), n, -12.5 * W), F0 = add(j.S, n, -9.5 * W);
  const torso = curve(F0, [[add(j.S, u, -8.5), B0], [B1, B2], [add(j.H, u, 10.5), F2], [F1, F0]]);
  return [
    ['k', limb(j.K, 5.4, j.A, 3.8)],
    ['k', limb(heel, 3.6, j.T, 2.9)],
    ['c', limb(j.H, 11, j.K, 10)],
    ['c', limb(j.K, 10, hem, 9.6)],
    ['c', (p) => inPoly(p, torso)],
    ['k', limb(along(j.S, [hx, hy], 0.15), 4.8, along(j.S, [hx, hy], 0.72), 4.3)],
    ['k', (p) => { const [x, y] = local(p); return (x / 11.6) ** 2 + (y / 13) ** 2 <= 1; }],
    ['h', (p) => inPoly(local(p), HAIR)],
    ['h', (p) => inPoly(local(p), BEARD)],
    ['K', (p) => { const [x, y] = local(p); return ((x + 5) / 2.4) ** 2 + ((y + 0.6) / 3.4) ** 2 <= 1; }],
    ['k', limb(j.E, 3.9, j.W, 3.1)],
    ['k', (p) => ((p[0] - j.W[0]) / (4.4 * W)) ** 2 + ((p[1] - j.W[1]) / (3.9 * W)) ** 2 <= 1],
    ['s', limb(j.S, 6.6, j.E, 5.2)],
    ['s', limb(j.E, 5.4, cuff, 4.9)],
  ];
}

/**
 * @param joints   a pose's joints (or a mix of two poses for an in-between frame)
 * @param accents  optional accent lines from the pose ({ line, w, skin })
 * @returns 32 strings of 32 palette letters
 */
export function rasterize(joints, accents = []) {
  const grid = Array.from({ length: SIZE }, () => Array(SIZE).fill('.'));
  const layers = [
    ...shapes(joints),
    ...accents.filter((a) => a.line).map((a) => [a.skin ? 'k' : 'a', polyline(a.line, Math.max(a.w, CELL * 0.9))]),
  ];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const p = [X0 + (x + 0.5) * CELL, Y0 + (y + 0.5) * CELL];
      for (const [ch, hit] of layers) if (hit(p)) grid[y][x] = ch;
    }
  }
  // the prayer mat: two rows under the feet
  for (let x = 2; x < SIZE - 2; x++) {
    if (grid[30][x] === '.') grid[30][x] = 'm';
    if (grid[31][x] === '.') grid[31][x] = 'M';
  }
  // a one-pixel outline around the figure, as in classic pixel art
  const body = new Set(['c', 's', 'k', 'K', 'h']);
  const out = grid.map((r) => [...r]);
  for (let y = 0; y < 30; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (grid[y][x] !== '.') continue;
      const near = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => body.has(grid[y + dy]?.[x + dx]));
      if (near) out[y][x] = 'o';
    }
  }
  return out.map((r) => r.join(''));
}

/** Joints part of the way from one pose to another (for in-between frames). */
const KEYS = ['S', 'H', 'K', 'A', 'T', 'E', 'W'];
const lerp = (a, b, t) => a + (b - a) * t;
export function mixJoints(from, to, t) {
  const out = { head: to.head.map((v, i) => lerp(from.head[i], v, t)) };
  KEYS.forEach((key) => (out[key] = [lerp(from[key][0], to[key][0], t), lerp(from[key][1], to[key][1], t)]));
  return out;
}

/** Converts a drawing-unit point to sprite pixels (for text labels on a sprite). */
export const toPixels = (x, y) => [(x - X0) / CELL, (y - Y0) / CELL];
