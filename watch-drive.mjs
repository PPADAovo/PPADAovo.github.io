import {TRAIN} from './watch-kinematics.mjs?v=4';
const TAU=2*Math.PI, barrel=TRAIN[0];
// 32xx architecture references: rotor input, paired reversers, intermediate
// automatic wheel, ratchet/arbor. Tooth counts and coordinates are reconstructed.
const G=(id,x,y,radius,teeth,z)=>({id,x,y,radius,teeth,z,height:.18});
function intersection(a,b,ra,rb,side=1){
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
  const u=(ra*ra-rb*rb+d*d)/(2*d),v=Math.sqrt(Math.max(0,ra*ra-u*u));
  if(d>ra+rb || d<Math.abs(ra-rb)) throw new Error('Unreachable winding mesh');
  return {x:a.x+u*dx/d-side*v*dy/d,y:a.y+u*dy/d+side*v*dx/d};
}
const reduction={x:-2,y:1.75};
const intermediate=intersection(reduction,barrel,3.6,3.825,-1);
const crown={x:barrel.x+4.725*Math.cos(.46),y:barrel.y+4.725*Math.sin(.46)};
export const WINDING=[
  G('rotor-pinion',0,0,1.25,20,-4.05),
  G('reverser-a',0,3.25,2,32,-4.05),
  G('reverser-b',-4,3.25,2,32,-4.05),
  G('reverser-a-output',0,3.25,.5,8,-3.7),
  G('reverser-b-output',-4,3.25,.5,8,-3.7),
  G('reduction-wheel',reduction.x,reduction.y,2,32,-3.7),
  G('reduction-output',reduction.x,reduction.y,1.125,20,-3.35),
  G('automatic-intermediate',intermediate.x,intermediate.y,2.475,44,-3.35),
  G('automatic-intermediate-pinion',intermediate.x,intermediate.y,1.125,20,-3),
  G('ratchet-wheel',barrel.x,barrel.y,2.7,48,-3),
  G('crown-wheel',crown.x,crown.y,2.025,36,-3),
  G('manual-crown-wheel',crown.x,crown.y,2.025,36,1.45),
];
export const WINDING_MESHES=[['rotor-pinion','reverser-a'],['reverser-a','reverser-b'],['reverser-a-output','reduction-wheel'],['reverser-b-output','reduction-wheel'],['reduction-output','automatic-intermediate'],['automatic-intermediate-pinion','ratchet-wheel'],['ratchet-wheel','crown-wheel']];
const byId=new Map(WINDING.map(g=>[g.id,g]));
export function drivenAngle(from,to,angle){
  const a=byId.get(from),b=byId.get(to),phi=Math.atan2(b.y-a.y,b.x-a.x);
  return phi+Math.PI-Math.PI/b.teeth+a.teeth/b.teeth*(phi-angle);
}
export function windingAngles(rotor,arbor){
  const a={'rotor-pinion':rotor,'ratchet-wheel':arbor};
  a['reverser-a']=drivenAngle('rotor-pinion','reverser-a',rotor);
  a['reverser-b']=drivenAngle('reverser-a','reverser-b',a['reverser-a']);
  a['automatic-intermediate-pinion']=drivenAngle('ratchet-wheel','automatic-intermediate-pinion',arbor);
  a['automatic-intermediate']=a['automatic-intermediate-pinion'];
  a['reduction-output']=drivenAngle('automatic-intermediate','reduction-output',a['automatic-intermediate']);
  a['reduction-wheel']=a['reduction-output'];
  for(const id of ['reverser-a-output','reverser-b-output']) a[id]=drivenAngle('reduction-wheel',id,a['reduction-wheel']);
  a['crown-wheel']=drivenAngle('ratchet-wheel','crown-wheel',arbor);
  a['manual-crown-wheel']=a['crown-wheel'];
  return a;
}
export function createSpringDrive({initialTurns=4,maxTurns=8.75}={}){
  const capacity=maxTurns*TAU,state={rotor:0,arbor:initialTurns*TAU,barrel:0,charge:initialTurns*TAU,clutch:null};
  const ratio=(20/32)*(8/32)*(20/44)*(20/48);
  function windArbor(delta){
    const accepted=Math.max(0,delta); state.arbor+=accepted;
    state.charge=Math.min(capacity,state.charge+accepted);
  }
  return {state,capacity,windArbor,
    rotateRotor(delta){state.rotor+=delta;state.clutch=delta>0?'a':delta<0?'b':null;windArbor(Math.abs(delta)*ratio);},
    consumeBarrel(delta){delta=Math.max(0,delta);state.barrel+=delta;state.charge=Math.max(0,state.charge-delta);},
    release(){state.charge=0;},
    power(){return state.charge>1e-8? .72+.28*Math.min(1,state.charge/capacity):0;},
    angles(){return windingAngles(state.rotor,state.arbor);}
  };
}
export const SUPPORTS=[45,135,225,315].map((deg,i)=>({id:`bridge-foot-${i}`,x:12.6*Math.cos(deg*Math.PI/180),y:12.6*Math.sin(deg*Math.PI/180),radius:.45,zMin:-4.4,zMax:.8}));
export const wheelEnvelopes=[...TRAIN.map(g=>({...g,radius:g.radius+2*g.radius/g.teeth*.95,zMin:g.z-.018,zMax:g.z+.198})),...WINDING.map(g=>({...g,radius:g.radius+2*g.radius/g.teeth*.95,zMin:g.z-.018,zMax:g.z+.198}))];
export function clearanceReport(supports=SUPPORTS,wheels=wheelEnvelopes){
  const hits=[];
  for(const p of supports)for(const g of wheels){
    if(p.zMax<g.zMin || p.zMin>g.zMax)continue;
    const clearance=Math.hypot(p.x-g.x,p.y-g.y)-p.radius-g.radius;
    if(clearance<.08)hits.push({support:p.id,wheel:g.id,clearance});
  }
  return hits;
}
