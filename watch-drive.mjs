import {TRAIN} from './watch-kinematics.mjs?v=7';
import {automaticLayout} from './watch-automatic-layout.mjs?v=3';
const TAU=2*Math.PI;
const layout=automaticLayout(TRAIN[0]);
export const WINDING=layout.wheels;
export const WINDING_MESHES=layout.meshes;
export const ROCKER=layout.rocker;
const byId=new Map(WINDING.map(g=>[g.id,g]));
const ratio=(a,b)=>byId.get(a).teeth/byId.get(b).teeth;
// Pinion and lower crown wheel of the keyless bevel pair: 12:36.
export const STEM_RATIO=12/36*ratio('crown-wheel','ratchet-wheel');
// Same tooth-contact phase rule as every other mesh, at explicit centres.
function phaseAt(a,pa,b,pb,angle){const phi=Math.atan2(pb.y-pa.y,pb.x-pa.x);return phi+Math.PI-Math.PI/b.teeth+a.teeth/b.teeth*(phi-angle);}
export function drivenAngle(from,to,angle){const a=byId.get(from),b=byId.get(to);return phaseAt(a,a,b,b,angle);}
export function rockerCentre(theta){
  const {pivot:p,engaged:e}=ROCKER,c=Math.cos(theta),s=Math.sin(theta);
  return {x:p.x+c*(e.x-p.x)-s*(e.y-p.y),y:p.y+s*(e.x-p.x)+c*(e.y-p.y)};
}
// Manual path read backwards from a (virtual) ratchet angle while the rocker is in.
function manualAngles(ratchet){
  const rocker=drivenAngle('ratchet-wheel','winding-rocker-wheel',ratchet);
  const inter=drivenAngle('winding-rocker-wheel','intermediate-crown-wheel',rocker);
  const crown=drivenAngle('intermediate-crown-wheel','crown-wheel',inter);
  return {'winding-rocker-wheel':rocker,'intermediate-crown-wheel':inter,'crown-wheel':crown,'manual-crown-wheel':crown};
}
export function windingAngles(rotor,arbor){
  const a={'rotor-pinion':rotor,'ratchet-wheel':arbor};
  a['rotor-intermediate-wheel']=drivenAngle('rotor-pinion','rotor-intermediate-wheel',rotor);
  a['rotor-intermediate-pinion']=a['rotor-intermediate-wheel'];
  a['reverser-a']=drivenAngle('rotor-intermediate-pinion','reverser-a',a['rotor-intermediate-pinion']);
  a['reverser-b']=drivenAngle('reverser-a','reverser-b',a['reverser-a']);
  a['automatic-intermediate-pinion']=drivenAngle('ratchet-wheel','automatic-intermediate-pinion',arbor);
  a['automatic-intermediate']=a['automatic-intermediate-pinion'];
  a['reduction-output']=drivenAngle('automatic-intermediate','reduction-output',a['automatic-intermediate']);
  a['reduction-wheel']=a['reduction-output'];
  for(const id of ['reverser-a-output','reverser-b-output']) a[id]=drivenAngle('reduction-wheel',id,a['reduction-wheel']);
  return Object.assign(a,manualAngles(arbor));
}
const ROTOR_SIDE=['rotor-pinion','rotor-intermediate-wheel','rotor-intermediate-pinion','reverser-a','reverser-b'];
const MANUAL=['winding-rocker-wheel','intermediate-crown-wheel','crown-wheel','manual-crown-wheel'];
// clutchBacklash is the geometric lock spacing of each reverser: three pawls
// staggered by a third of a tooth on a sawtooth ratchet of 2*pi/(3*spacing)
// teeth. Both identical reversers lock when their input turns negatively
// relative to their output and overrun the other way. 0 means an ideal clutch.
export function createSpringDrive({initialTurns=4,maxTurns=8.75,clutchBacklash=TAU/72}={}){
 if(!Number.isFinite(initialTurns)||!Number.isFinite(maxTurns)||maxTurns<=0||maxTurns>8.75||!Number.isFinite(clutchBacklash)||clutchBacklash<0)throw new RangeError('Invalid spring drive');
 const capacity=maxTurns*TAU,initial=Math.max(0,Math.min(capacity,initialTurns*TAU)),spacing=clutchBacklash;
 const state={rotor:0,arbor:initial,barrel:0,slip:0,charge:initial,clutch:null,engaged:false,gap:0,manualEngaged:true,rockerAngle:0};
 const angles=windingAngles(0,initial);
 const rel=k=>angles['reverser-'+k]-angles['reverser-'+k+'-output'];
 // At rest the click has let the train recoil slightly: small, nonzero gaps.
 const lock={a:rel('a')-.5*spacing,b:rel('b')-.15*spacing};
 function gapOf(k){if(!spacing)return 0;let g=((rel(k)-lock[k])%spacing+spacing)%spacing;if(spacing-g<1e-9||g<1e-12)g=0;return g;}
 state.gap=gapOf('b');
 let manualOffset=0;
 function valid(x){if(!Number.isFinite(x))throw new RangeError('Non-finite drive input');return x;}
 function reconcile(){
  const available=Math.max(0,state.arbor-state.slip);state.barrel=Math.min(state.barrel,available);state.charge=available-state.barrel;
  if(state.charge>capacity){state.slip=state.arbor-state.barrel-capacity;state.charge=capacity;}
 }
 function syncManual(){
  if(state.manualEngaged)Object.assign(angles,manualAngles(state.arbor+manualOffset));
  else{
   // Free rocker wheel rolls round the stationary intermediate as the rocker swings.
   const i=byId.get('intermediate-crown-wheel');
   angles['winding-rocker-wheel']=phaseAt(i,i,byId.get('winding-rocker-wheel'),rockerCentre(state.rockerAngle),angles['intermediate-crown-wheel']);
  }
 }
 function outputFromArbor(){const next=windingAngles(state.rotor,state.arbor);for(const id of Object.keys(angles))if(!ROTOR_SIDE.includes(id)&&!MANUAL.includes(id))angles[id]=next[id];syncManual();}
 function windArbor(delta){delta=Math.max(0,valid(delta));state.arbor=valid(state.arbor+delta);reconcile();outputFromArbor();}
 function engageRocker(){
  if(state.manualEngaged)return;
  // Teeth can only enter on a whole ratchet pitch: keep the crown within half a tooth.
  const crown=angles['crown-wheel'],pitch=TAU/byId.get('ratchet-wheel').teeth;
  const at=k=>manualAngles(state.arbor+k*pitch)['crown-wheel'];
  const slope=at(1)-at(0);manualOffset=Math.round((crown-at(0))/slope)*pitch;
  state.manualEngaged=true;state.rockerAngle=0;syncManual();
 }
 return {get state(){return Object.freeze({...state});},capacity,windArbor,
  get clutch(){return Object.freeze({spacing,lock:Object.freeze({...lock})});},
  // Positive stem rotation turns the lower crown wheel; the opposed sawtooth
  // clutch carries the upper crown wheel. Reverse stem rotation slips there.
  windStem(delta){delta=valid(delta);if(delta<=0)return;engageRocker();windArbor(delta*STEM_RATIO);},
  rotateRotor(delta){valid(delta);if(delta===0){state.clutch=null;state.engaged=false;return;}
   const selected=delta>0?'b':'a';
   const input=Math.abs(delta)*ratio('rotor-pinion','rotor-intermediate-wheel')*ratio('rotor-intermediate-pinion','reverser-a');
   const coupled=input-Math.min(input,gapOf(selected));
   state.rotor=valid(state.rotor+delta);angles['rotor-pinion']=state.rotor;angles['rotor-intermediate-wheel']=drivenAngle('rotor-pinion','rotor-intermediate-wheel',state.rotor);angles['rotor-intermediate-pinion']=angles['rotor-intermediate-wheel'];angles['reverser-a']=drivenAngle('rotor-intermediate-pinion','reverser-a',angles['rotor-intermediate-pinion']);angles['reverser-b']=drivenAngle('reverser-a','reverser-b',angles['reverser-a']);
   if(coupled>0){
    const reductionDelta=coupled*ratio('reverser-'+selected+'-output','reduction-wheel'),intermediateDelta=-reductionDelta*ratio('reduction-output','automatic-intermediate'),ratchetDelta=-intermediateDelta*ratio('automatic-intermediate-pinion','ratchet-wheel');
    for(const k of ['a','b'])angles['reverser-'+k+'-output']-=coupled;
    angles['reduction-wheel']+=reductionDelta;angles['reduction-output']+=reductionDelta;
    angles['automatic-intermediate']+=intermediateDelta;angles['automatic-intermediate-pinion']+=intermediateDelta;
    state.arbor=valid(state.arbor+ratchetDelta);angles['ratchet-wheel']=state.arbor;reconcile();
    // The driven ratchet pushes the planetary rocker out to its stop, so the
    // crown, stem and transfer wheels are not back-driven.
    if(state.manualEngaged){state.manualEngaged=false;state.rockerAngle=ROCKER.release;}
    syncManual();
   }
   state.gap=gapOf(selected);state.engaged=coupled>0;state.clutch=state.engaged?selected:null;
  },
  trackBarrel(angle){state.barrel=Math.max(0,Math.min(valid(angle),state.arbor-state.slip));reconcile();},
  consumeBarrel(delta){const accepted=Math.min(state.charge,Math.max(0,valid(delta)));state.barrel+=accepted;reconcile();return accepted;},
  release(){state.barrel+=state.charge;reconcile();},
  power(){const q=state.charge/capacity;return q<=0?0:(.72+.28*q)*(1-Math.exp(-q*40));},
  angles(){return {...angles};}
 };
}
export const SUPPORTS=[35,155,225,315].map((deg,i)=>({id:`bridge-foot-${i}`,x:12.6*Math.cos(deg*Math.PI/180),y:-12.6*Math.sin(deg*Math.PI/180),radius:.45,zMin:-4.4,zMax:.8}));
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
