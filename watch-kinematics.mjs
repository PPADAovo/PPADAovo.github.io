// Functional reconstruction, NOT Rolex production tooth counts or factory dimensions.
// A common module within each mesh defines both pitch radius and centre distance.
const PI = Math.PI;
export const TRAIN = [
  { id: "barrel-wheel", teeth: 48, radius: 4.2, z: -0.35 },
  {
    id: "centre",
    teeth: 48,
    radius: 3.2,
    pinionTeeth: 6,
    pinionRadius: 0.525,
    z: -0.8,
  },
  {
    id: "third",
    teeth: 45,
    radius: 3,
    pinionTeeth: 6,
    pinionRadius: 0.4,
    z: -1.25,
  },
  {
    id: "fourth",
    teeth: 96,
    radius: 2.8,
    pinionTeeth: 6,
    pinionRadius: 0.4,
    z: -1.7,
  },
  {
    id: "escape",
    teeth: 15,
    radius: 1.55,
    pinionTeeth: 6,
    pinionRadius: 0.175,
    z: -2.15,
  },
];
// Place the barrel beside the winding stem; retain the established train ratios.
const directions = [155, 235, 155, 155];
TRAIN[0].x = -4.725 * Math.cos((155 * PI) / 180);
TRAIN[0].y = -4.725 * Math.sin((155 * PI) / 180);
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

// Reconstructed indirect central seconds. Two external meshes preserve direction.
const fourth=TRAIN.find(g=>g.id==='fourth'),distance=Math.hypot(fourth.x,fourth.y),leg=2.7;
if(distance<=2.2||distance>=2*leg)throw new RangeError('Invalid central seconds layout');
const rise=Math.sqrt(leg*leg-distance*distance/4);
export const SECONDS_TRAIN=[
 {id:'seconds-drive',x:fourth.x,y:fourth.y,radius:1,teeth:20,z:-2.08},
 {id:'seconds-idler',x:fourth.x/2+rise*fourth.y/distance,y:fourth.y/2-rise*fourth.x/distance,radius:1.7,teeth:34,z:-2.08},
 {id:'seconds-output',x:0,y:0,radius:1,teeth:20,z:-2.08},
];
export function secondsAngles(fourthAngle){
 if(!Number.isFinite(fourthAngle))throw new RangeError("Invalid seconds input");
 const angles={[SECONDS_TRAIN[0].id]:fourthAngle};
 for(let i=1;i<SECONDS_TRAIN.length;i++){const a=SECONDS_TRAIN[i-1],b=SECONDS_TRAIN[i],phi=Math.atan2(b.y-a.y,b.x-a.x);angles[b.id]=phi+Math.PI-Math.PI/b.teeth+a.teeth/b.teeth*(phi-angles[a.id]);}
 return angles;
}
