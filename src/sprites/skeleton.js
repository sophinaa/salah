/**
 * The prayer positions as skeletons of named joints, in the figure's drawing units
 * (x 20–190, y 15–185, floor at y ≈ 170, facing right). These are the reviewed poses
 * the guide data refers to by name (each step's `pose`); scripts/make-sprites.mjs turns
 * each one into a 32×32 pixel sprite, and the same joints give the in-between frames.
 * No position here is new: every key is a pose the school files already use.
 */
// Joints: head [x, y, r], S shoulder, H hip, K knee, A ankle, T toe, E elbow, W wrist/hand.
const STAND = { head: [101, 40, 13], S: [100, 62], H: [100, 112], K: [100, 141], A: [100, 170], T: [115, 170] };
// Sitting: the shin rests on the floor and rises to a raised heel; the upright foot runs down to toes bent on the floor.
const IFTIRASH = { head: [94, 80, 13], S: [92, 100], H: [90, 152], K: [128, 167], A: [76, 160], T: [82, 170], E: [102, 132], W: [124, 158] };

// Accents: arrows drawn in the accent colour, a foot drawn in skin tone, and short text labels.
const ARROW_RIGHT = [
  { line: [[136, 104], [176, 104]], w: 3 },
  { line: [[168, 97], [176, 104], [168, 111]], w: 3 },
  { text: 'Qiblah', x: 156, y: 94 },
];
const HEAD_TURN = [
  { line: [[110, 70], [117, 66], [124, 67], [128, 78]], w: 3 },
  { line: [[122, 76], [128, 79], [131, 72]], w: 3 },
];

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
    accents: [{ line: [[130, 171], [150, 171]], w: 7, skin: true }],
  },
  taslim: { label: 'Seated, turning the head to the right and then to the left for the salam', j: IFTIRASH, accents: HEAD_TURN },
};

export const poseLabel = (pose) => (POSES[pose] || POSES.standing).label;
