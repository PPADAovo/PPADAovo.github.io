// The rendered ribbon centreline has fixed length; not an elastic FEA solver.
const TAU=2*Math.PI;
export const SPRING_LENGTH=150,SPRING_SEGMENTS=1440;
export function springCurve(arbor,charge,segments=SPRING_SEGMENTS){
 if(!Number.isFinite(arbor)||!Number.isFinite(charge)||charge<0||charge>8.75*TAU+1e-8||!Number.isInteger(segments)||segments<64||segments>8192)throw new RangeError('Invalid spring winding/resolution');
 const turns=8+charge/TAU,sweep=turns*TAU,linear=turns*.065,cosStep=Math.cos(sweep/segments);
 const sample=(k,emit=false)=>{let length=0,previous=null;const points=[],den=Math.expm1(k);
  for(let i=0;i<=segments;i++){const t=i/segments,u=t*t*(3-2*t),cdf=Math.abs(k)<1e-8?u:Math.expm1(k*u)/den,r=.52+linear*t+(3.13-linear)*cdf;
   if(previous!==null)length+=Math.sqrt(Math.max(0,r*r+previous*previous-2*r*previous*cosStep));previous=r;
   if(emit){const a=arbor-sweep*t;points.push({x:r*Math.cos(a),y:r*Math.sin(a),r,a});}
  }return emit?points:length;
 };
 let lo=-80,hi=80;
 if(sample(lo)<SPRING_LENGTH||sample(hi)>SPRING_LENGTH)throw new RangeError('Spring length outside geometric bounds');
 for(let i=0;i<38;i++){const mid=(lo+hi)/2;if(sample(mid)>SPRING_LENGTH)lo=mid;else hi=mid;}
 return sample((lo+hi)/2,true);
}
