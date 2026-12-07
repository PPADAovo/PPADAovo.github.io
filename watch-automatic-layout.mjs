// Photograph-constrained reconstruction, not a Rolex factory drawing or tooth list.
// Four visible bridge bearings constrain the upper winding module. The large
// exposed transfer is deliberately NOT identified as the hidden barrel.
// Construct the old stem-right sketch, then relocate its axes into the corrected
// rear-reference frame. Recompute gear phases there; never reflect rotating bodies.
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function intersection(a,b,ra,rb,target){
  const d=distance(a,b),dx=b.x-a.x,dy=b.y-a.y;
  if(d>ra+rb||d<Math.abs(ra-rb)||d===0)throw new RangeError('Unreachable automatic mesh');
  const u=(ra*ra-rb*rb+d*d)/(2*d),v=Math.sqrt(Math.max(0,ra*ra-u*u));
  return [-1,1].map(s=>({x:a.x+u*dx/d+s*v*dy/d,y:a.y+u*dy/d-s*v*dx/d})).sort((p,q)=>distance(p,target)-distance(q,target))[0];
}
export function automaticLayout(barrel){
  const canonicalBarrel={x:barrel.x,y:-barrel.y};
  const origin={x:0,y:0},a={x:-4.737,y:-5.529},b={x:.752,y:-4.837};
  const reverseRadius=distance(a,b)/2, inputPinion=reverseRadius*6/32;
  const reductionRadius=3.025, reverseOutput=reductionRadius*6/52;
  const input=intersection(origin,a,4.5,reverseRadius+inputPinion,{x:-3.703,y:-2.488});
  const reduction=intersection(a,b,reductionRadius+reverseOutput,reductionRadius+reverseOutput,{x:-1.741,y:-7.19});
  // The obscured lower compound remains a hypothesis. Its larger output preserves
  // the existing barrel, manual winding stem and all established train bearings.
  const transfer=intersection(reduction,canonicalBarrel,5.2,5.175,{x:3.449,y:-7.102});
  // The stem axis keeps its established 4.725 mm offset from the barrel. The
  // upper crown wheel itself is reduced to 32 teeth so it no longer meshes the
  // ratchet directly; power must pass through the 32xx transfer wheels below.
  const crown={x:canonicalBarrel.x+Math.sqrt(4.725**2-canonicalBarrel.y**2),y:0};
  const gear=(id,p,radius,teeth,z)=>({id,x:p.x,y:p.y,radius,teeth,z,height:.18});
  const wheels=[
    // Preserve the 4.5 mm centre distance while leaving room for the adjacent
    // reversing pivot to reach the photographed upper bridge through this plane.
    gear('rotor-pinion',origin,1.5,24,-4.1),
    gear('rotor-intermediate-wheel',input,3,48,-4.1),
    gear('rotor-intermediate-pinion',input,inputPinion,6,-3.75),
    gear('reverser-a',a,reverseRadius,32,-3.75),gear('reverser-b',b,reverseRadius,32,-3.75),
    gear('reverser-a-output',a,reverseOutput,6,-3.35),gear('reverser-b-output',b,reverseOutput,6,-3.35),
    gear('reduction-wheel',reduction,reductionRadius,52,-3.35),
    gear('reduction-output',reduction,1.625,20,-3),
    gear('automatic-intermediate',transfer,3.575,44,-3),
    gear('automatic-intermediate-pinion',transfer,2.475,44,-2.65),
    gear('ratchet-wheel',canonicalBarrel,2.7,48,-2.65),gear('crown-wheel',crown,1.8,32,-2.65),
    gear('manual-crown-wheel',crown,2.025,36,1.235),
  ];
  const meshes=[['rotor-pinion','rotor-intermediate-wheel'],['rotor-intermediate-pinion','reverser-a'],['reverser-a','reverser-b'],['reverser-a-output','reduction-wheel'],['reverser-b-output','reduction-wheel'],['reduction-output','automatic-intermediate'],['automatic-intermediate-pinion','ratchet-wheel']];
  // The photographed rear face has the opposite handedness to the earlier
  // canonical sketch. Relocate axes; dynamic angles are recalculated from them.
  const out=wheels.map(g=>({...g,y:-g.y}));
  // 32xx manual path (teardown text, not a factory drawing): upper crown wheel ->
  // intermediate crown wheel -> rocker-mounted wheel -> ratchet. The rocker turns
  // about the intermediate arbor. Its direction was checked so manual winding
  // drags the rocker into the ratchet while ratchet-driven automatic winding
  // pushes it out. The 75 degree bearing is chosen for clearance only.
  const byId=new Map(out.map(g=>[g.id,g])),c=byId.get('crown-wheel'),r=byId.get('ratchet-wheel');
  const transferRadius=1.125,transferTeeth=20,bearing=75*Math.PI/180;
  const pivot={x:c.x+(c.radius+transferRadius)*Math.cos(bearing),y:c.y+(c.radius+transferRadius)*Math.sin(bearing)};
  const engaged=intersection(pivot,r,2*transferRadius,r.radius+transferRadius,{x:7.47,y:4.11});
  out.push(gear('intermediate-crown-wheel',pivot,transferRadius,transferTeeth,c.z));
  out.push(gear('winding-rocker-wheel',engaged,transferRadius,transferTeeth,c.z));
  meshes.push(['crown-wheel','intermediate-crown-wheel'],['intermediate-crown-wheel','winding-rocker-wheel'],['winding-rocker-wheel','ratchet-wheel']);
  // Swing (radians about the pivot) that withdraws the rocker wheel tips 0.05 mm
  // beyond the ratchet tips. Negative is clockwise in the movement frame.
  const tip=g=>g.radius*(1+1.44/g.teeth),clear=tip(r)+transferRadius*(1+1.44/transferTeeth)+.05;
  const at=t=>({x:pivot.x+Math.cos(t)*(engaged.x-pivot.x)-Math.sin(t)*(engaged.y-pivot.y),y:pivot.y+Math.sin(t)*(engaged.x-pivot.x)+Math.cos(t)*(engaged.y-pivot.y)});
  let release=0;while(distance(at(release),r)<clear)release-=.0005;
  return {wheels:out,meshes,rocker:{pivot,engaged,release}};
}
