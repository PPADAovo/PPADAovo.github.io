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
const directions = [155, 45, 150, 163];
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
// Reverse only the axis layout, not rotating bodies or the sign of time.
// Retain a reference clocking for the asymmetric escapement so its relocation is
// a rigid rotation relative to the pallet, rather than a mirrored tooth profile.
const referenceEscapePhase=meshPhases(0).escape;
const referenceEscapeDirection=Math.acos(-TRAIN.at(-1).x/(1.55/Math.cos(PI/6)+4.2));
for(const g of TRAIN)g.y=-g.y;
const relocatedEscapePhase=meshPhases(0).escape;
export function escapeWheelAngle(pinionAngle,direction){
  const delta=referenceEscapePhase+direction-referenceEscapeDirection-relocatedEscapePhase;
  return pinionAngle+Math.atan2(Math.sin(delta),Math.cos(delta));
}
export function trainAngles(seconds) {
  const beat = Math.max(0, seconds) * 8,
    n = Math.floor(beat);
  const t = Math.min(1, (beat - n) / 0.26),
    release = n + t * t * (3 - 2 * t);
  return meshPhases((release * PI) / (15 * 7680));
}
function meshPhases(barrelAngle){
  const angles = { "barrel-wheel": barrelAngle };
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
const candidate=sign=>({x:fourth.x/2+sign*rise*fourth.y/distance,y:fourth.y/2-sign*rise*fourth.x/distance});
const third=TRAIN.find(g=>g.id==='third'),ca=candidate(1),cb=candidate(-1);
const idler=Math.hypot(ca.x-third.x,ca.y-third.y)>Math.hypot(cb.x-third.x,cb.y-third.y)?ca:cb;
export const SECONDS_TRAIN=[
 {id:'seconds-drive',x:fourth.x,y:fourth.y,radius:1,teeth:20,z:-2.08},
 {id:'seconds-idler',x:idler.x,y:idler.y,radius:1.7,teeth:34,z:-2.08},
 {id:'seconds-output',x:0,y:0,radius:1,teeth:20,z:-2.08},
];
export function secondsAngles(fourthAngle){
 if(!Number.isFinite(fourthAngle))throw new RangeError("Invalid seconds input");
 const angles={[SECONDS_TRAIN[0].id]:fourthAngle};
 for(let i=1;i<SECONDS_TRAIN.length;i++){const a=SECONDS_TRAIN[i-1],b=SECONDS_TRAIN[i],phi=Math.atan2(b.y-a.y,b.x-a.x);angles[b.id]=phi+Math.PI-Math.PI/b.teeth+a.teeth/b.teeth*(phi-angles[a.id]);}
 return angles;
}
