import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {MeshBVH} from 'three-mesh-bvh';
const api=await import('../watch-tooth-profile.mjs').catch(()=>({}));
const profile=(r,n)=>{assert.equal(typeof api.toothProfile,'function','a conjugate tooth profile must exist');return api.toothProfile(r,n);};

function mesh(radius,teeth){
 const s=new T.Shape(),points=profile(radius,teeth);
 for(let tooth=0;tooth<teeth;tooth++)for(let j=0;j<points.length;j++){
  const [fraction,r]=points[j],angle=(tooth+fraction)*2*Math.PI/teeth;
  if(!tooth&&!j)s.moveTo(r*Math.cos(angle),r*Math.sin(angle));else s.lineTo(r*Math.cos(angle),r*Math.sin(angle));
 }
 s.closePath();
 // Maximum relative bevel used by the rendered model: 0.025 modules.
 const geometry=new T.ExtrudeGeometry(s,{depth:.18,steps:1,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:12});
 geometry.clearGroups();geometry.boundsTree=new MeshBVH(geometry);
 return geometry;
}

function outline(radius,teeth,angle=0,x=0){
 const p=profile(radius,teeth),out=[];
 for(let tooth=0;tooth<teeth;tooth++)for(const [f,r] of p){const a=angle+(tooth+f)*2*Math.PI/teeth;out.push([x+r*Math.cos(a),r*Math.sin(a)]);}
 return out;
}
function flankGap(a,b,pitchX){
 const local=p=>p.flatMap((point,i)=>{const next=p[(i+1)%p.length];return Math.abs(point[0]-pitchX)<1.6&&Math.abs(point[1])<4.5&&Math.abs(next[0]-pitchX)<1.6&&Math.abs(next[1])<4.5?[[point,next]]:[];});
 const A=local(a),B=local(b);let gap=Infinity;
 function distance(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy,t=l?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l)):0;return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy);}
 for(const [p,q]of A)for(const [r,s]of B)gap=Math.min(gap,distance(p,r,s),distance(q,r,s),distance(r,p,q),distance(s,p,q));
 return gap;
}

test('cycloidal tooth flanks retain useful thickness and bounded finite roots for six-leaf pinions',()=>{
 for(const n of [6,8,12,20,32,48,96]){
  const p=profile(n/2,n);
  assert.ok(p.every(([f,r])=>Number.isFinite(f)&&Number.isFinite(r)&&r>0));
  const pitch=p.filter(([,r])=>Math.abs(r-n/2)<1e-9).map(([f])=>f);
  assert.equal(pitch.length,2);
  assert.ok(pitch[1]-pitch[0]>.44&&pitch[1]-pitch[0]<.49,'near-half-pitch teeth, with backlash');
 }
});

test('cycloidal pairs engage without triangle penetration across a complete tooth cycle',()=>{
 for(const [na,nb] of [[48,6],[45,6],[96,6],[20,32],[32,32],[8,32],[20,44],[20,48],[48,36],[20,34],[34,20],[12,36],[36,14],[14,16],[10,40]]){
  const ra=na/2,rb=nb/2,A=mesh(ra,na),B=mesh(rb,nb);
  for(let i=0;i<48;i++){
   const a=i*2*Math.PI/na/48,b=Math.PI-Math.PI/nb-na/nb*a;
   const transform=new T.Matrix4().makeRotationZ(-a).multiply(new T.Matrix4().makeTranslation(ra+rb,0,0)).multiply(new T.Matrix4().makeRotationZ(b));
   assert.equal(A.boundsTree.intersectsGeometry(B,transform),false,`${na}/${nb} phase ${i}`);
   const gap=flankGap(outline(ra,na,a),outline(rb,nb,b,ra+rb),ra);
   assert.ok(gap>.015&&gap<.14,`${na}/${nb} phase ${i}: tooth flank gap ${gap}`);
  }
 }
});
