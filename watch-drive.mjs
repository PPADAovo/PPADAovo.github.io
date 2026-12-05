import {TRAIN} from './watch-kinematics.mjs?v=5';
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
const crown={x:barrel.x+4.725*Math.cos(Math.asin(-barrel.y/4.725)),y:barrel.y+-barrel.y};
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
  G('manual-crown-wheel',crown.x,crown.y,2.025,36,1.235),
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
export function createSpringDrive({initialTurns=4,maxTurns=8.75,clutchBacklash=.025}={}){
 if(!Number.isFinite(initialTurns)||!Number.isFinite(maxTurns)||maxTurns<=0||maxTurns>8.75||!Number.isFinite(clutchBacklash)||clutchBacklash<0)throw new RangeError('Invalid spring drive');
 const capacity=maxTurns*TAU,initial=Math.max(0,Math.min(capacity,initialTurns*TAU));
 const state={rotor:0,arbor:initial,barrel:0,slip:0,charge:initial,clutch:null,engaged:false,gap:clutchBacklash};
 const gaps={a:clutchBacklash,b:clutchBacklash};
 const angles=windingAngles(0,initial);

 function valid(x){if(!Number.isFinite(x))throw new RangeError('Non-finite drive input');return x;}
 function reconcile(){
  const available=Math.max(0,state.arbor-state.slip);state.barrel=Math.min(state.barrel,available);state.charge=available-state.barrel;
  if(state.charge>capacity){state.slip=state.arbor-state.barrel-capacity;state.charge=capacity;}
 }
 function outputFromArbor(){const next=windingAngles(state.rotor,state.arbor);for(const id of Object.keys(angles))if(!['rotor-pinion','reverser-a','reverser-b'].includes(id))angles[id]=next[id];}
 function windArbor(delta){delta=Math.max(0,valid(delta));state.arbor=valid(state.arbor+delta);reconcile();outputFromArbor();if(delta){state.engaged=false;state.clutch=null;gaps.a=gaps.b=clutchBacklash;state.gap=clutchBacklash;}}
 return {get state(){return Object.freeze({...state});},capacity,windArbor,
  rotateRotor(delta){valid(delta);if(delta===0){state.clutch=null;state.engaged=false;return;}
   state.rotor=valid(state.rotor+delta);angles['rotor-pinion']=state.rotor;angles['reverser-a']=drivenAngle('rotor-pinion','reverser-a',state.rotor);angles['reverser-b']=drivenAngle('reverser-a','reverser-b',angles['reverser-a']);
   const selected=delta>0?'a':'b',other=delta>0?'b':'a',input=Math.abs(delta)*20/32,used=Math.min(input,gaps[selected]),coupled=input-used;
   gaps[selected]-=used;gaps[other]=Math.min(clutchBacklash,gaps[other]+input+coupled);
   state.gap=gaps[selected];state.engaged=coupled>0;state.clutch=state.engaged?selected:null;
   if(coupled>0){
    const output='reverser-'+selected+'-output',reductionDelta=coupled*8/32,intermediateDelta=-reductionDelta*20/44,ratchetDelta=-intermediateDelta*20/48;
    angles[output]-=coupled;angles['reverser-'+other+'-output']-=coupled;
    angles['reduction-wheel']+=reductionDelta;angles['reduction-output']+=reductionDelta;
    angles['automatic-intermediate']+=intermediateDelta;angles['automatic-intermediate-pinion']+=intermediateDelta;
    state.arbor=valid(state.arbor+ratchetDelta);angles['ratchet-wheel']=state.arbor;
    angles['crown-wheel']-=ratchetDelta*48/36;angles['manual-crown-wheel']=angles['crown-wheel'];reconcile();
   }
  },
  trackBarrel(angle){state.barrel=Math.max(0,Math.min(valid(angle),state.arbor-state.slip));reconcile();},
  consumeBarrel(delta){const accepted=Math.min(state.charge,Math.max(0,valid(delta)));state.barrel+=accepted;reconcile();return accepted;},
  release(){state.barrel+=state.charge;reconcile();},
  power(){const q=state.charge/capacity;return q<=0?0:(.72+.28*q)*(1-Math.exp(-q*40));},
  angles(){return {...angles};}
 };
}
export const SUPPORTS=[35,155,225,315].map((deg,i)=>({id:`bridge-foot-${i}`,x:12.6*Math.cos(deg*Math.PI/180),y:12.6*Math.sin(deg*Math.PI/180),radius:.45,zMin:-4.4,zMax:.8}));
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
