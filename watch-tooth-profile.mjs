// Conjugate cycloidal flanks: one shared generating-circle radius (1.5 modules)
// for all wheels. The six-leaf pinion has radial dedendum flanks. Geometric
// reconstruction, not a Rolex production cutter or manufacturing specification.
// https://www.tec-science.com/mechanical-power-transmission/cycloidal-gear/geometry-of-cycloidal-gears/
export function toothProfile(radius,teeth,{width=.235}={}){
 if(!Number.isFinite(radius)||radius<=0||!Number.isInteger(teeth)||teeth<6||teeth>256||!Number.isFinite(width)||width<=.05||width>.245)throw new RangeError('Invalid cycloidal tooth dimensions');
 const module=2*radius/teeth,rolling=1.5*module,pitch=2*Math.PI/teeth,root=radius-1.3*module,tip=radius+.72*module;
 function point(t,outer){
  const c=radius+(outer?rolling:-rolling),ratio=c/rolling;
  const x=c*Math.cos(t)+(outer?-rolling:rolling)*Math.cos(ratio*t);
  const y=c*Math.sin(t)-rolling*Math.sin(ratio*t);
  return [Math.atan2(y,x),Math.hypot(x,y)];
 }
 function limit(target,outer){
  let lo=0,hi=Math.PI*rolling/radius;
  for(let i=0;i<48;i++){const t=(lo+hi)/2,r=point(t,outer)[1];if(outer?r<target:r>target)lo=t;else hi=t;}
  return (lo+hi)/2;
 }
 const lower=limit(root,false),upper=limit(tip,true),right=[];
 for(let i=6;i>=0;i--){const [a,r]=point(lower*i/6,false);right.push([width+a/pitch,r]);}
 for(let i=1;i<=6;i++){const [a,r]=point(upper*i/6,true);right.push([width-a/pitch,r]);}
 return [[-.5,root],...right.map(([a,r])=>[-a,r]),...right.slice().reverse(),[.5,root]];
}
