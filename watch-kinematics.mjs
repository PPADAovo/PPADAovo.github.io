// Functional reconstruction, NOT Rolex production tooth counts or factory dimensions.
// A common module within each mesh defines both pitch radius and centre distance.
const PI = Math.PI;
export const TRAIN = [
  { id: "barrel-wheel", teeth: 80, radius: 4.2, z: -0.35 },
  {
    id: "centre",
    teeth: 64,
    radius: 3.2,
    pinionTeeth: 10,
    pinionRadius: 0.525,
    z: -0.8,
  },
  {
    id: "third",
    teeth: 60,
    radius: 3,
    pinionTeeth: 8,
    pinionRadius: 0.4,
    z: -1.25,
  },
  {
    id: "fourth",
    teeth: 96,
    radius: 4.8,
    pinionTeeth: 8,
    pinionRadius: 0.4,
    z: -1.7,
  },
  {
    id: "escape",
    teeth: 15,
    radius: 1.55,
    pinionTeeth: 6,
    pinionRadius: 0.3,
    z: -2.15,
  },
];
const directions = [-25, 55, -25, -140];
TRAIN[0].x = -4.725 * Math.cos((-25 * PI) / 180);
TRAIN[0].y = -4.725 * Math.sin((-25 * PI) / 180);
for (let i = 1; i < TRAIN.length; i++) {
  const a = TRAIN[i - 1],
    b = TRAIN[i],
    phi = (directions[i - 1] * PI) / 180;
  b.x = a.x + (a.radius + b.pinionRadius) * Math.cos(phi);
  b.y = a.y + (a.radius + b.pinionRadius) * Math.sin(phi);
  b.pinionZ = a.z;
}
export function trainAngles(seconds) {
  const beat = Math.max(0, seconds) * 8,
    n = Math.floor(beat);
  const t = Math.min(1, (beat - n) / 0.26),
    release = n + t * t * (3 - 2 * t);
  const angles = { "barrel-wheel": (release * PI) / (15 * 7680) };
  for (let i = 1; i < TRAIN.length; i++) {
    const a = TRAIN[i - 1],
      b = TRAIN[i];
    const phi = Math.atan2(b.y - a.y, b.x - a.x);
    angles[b.id] =
      phi +
      PI -
      PI / b.pinionTeeth +
      (a.teeth / b.pinionTeeth) * (phi - angles[a.id]);
  }
  return angles;
}
