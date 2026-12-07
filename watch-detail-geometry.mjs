// Reference-based visual geometry. These dimensions reconstruct the existing
// scene's envelope; they are not factory dimensions or elastic simulations.
const TAU=2*Math.PI;
const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};

export function overcoilGeometry(T){
 const points=[];
 for(let i=0;i<=900;i++){
  const t=i/900,a=TAU*12*t,r=.44+1.41*t;
  points.push(new T.Vector3(r*Math.cos(a),r*Math.sin(a),0));
 }
 // Raised terminal passes above the working coils and descends only after
 // returning outside their rim, where the existing stud anchors it.
 const endRadius=Math.hypot(1.344,1.344);
 for(let i=1;i<=120;i++){
  const t=i/120,a=TAU*.875*t;
  const r=t<.2?1.85+.1*smooth(t/.2):t<.7?1.95-.5*smooth((t-.2)/.5):1.45+(endRadius-1.45)*smooth((t-.7)/.3);
  const z=.16*smooth(t/.14)*(1-smooth((t-.92)/.08));
  points.push(new T.Vector3(r*Math.cos(a),r*Math.sin(a),z));
 }
 points[points.length-1].set(1.344,-1.344,0);
 const curve=new T.CatmullRomCurve3(points,false,'centripetal');
 curve.arcLengthDivisions=4096;
 const geometry=new T.TubeGeometry(curve,1200,.018,6,false);
 // Cache the neutral centreline and section frames once. The working spiral
 // twists continuously from the moving collet to the fixed raised terminal;
 // this is an attachment-constrained geometric approximation, not elasticity.
 const rings=geometry.parameters.tubularSegments+1,centres=[],weights=[];
 for(let i=0;i<rings;i++){
  const u=i/(rings-1),t=curve.getUtoTmapping(u);
  centres.push(curve.getPointAt(u));weights.push(1-smooth(t/(900/1020)));
 }
 geometry.userData.overcoil={
  positions:geometry.attributes.position.array.slice(),
  normals:geometry.attributes.normal.array.slice(),centres,weights,
  moved:centres.map(p=>p.clone()),angle:NaN,
 };
 return geometry;
}

export function updateOvercoilGeometry(T,geometry,angle){
 if(!Number.isFinite(angle))throw new RangeError('Balance angle must be finite');
 const state=geometry.userData.overcoil;
 if(!state)throw new TypeError('Expected overcoil geometry');
 if(state.angle===angle)return;
 const {centres,weights,moved,positions,normals}=state;
 const p=geometry.attributes.position,n=geometry.attributes.normal;
 const count=centres.length,section=geometry.parameters.radialSegments+1;
 for(let i=0;i<count;i++){
  const a=angle*weights[i],c=Math.cos(a),s=Math.sin(a),o=centres[i];
  moved[i].set(c*o.x-s*o.y,s*o.x+c*o.y,o.z);
 }
 const before=new T.Vector3(),after=new T.Vector3(),q=new T.Quaternion();
 const offset=new T.Vector3(),normal=new T.Vector3();
 for(let i=0;i<count;i++){
  const a=angle*weights[i],c=Math.cos(a),s=Math.sin(a),o=centres[i],centre=moved[i];
  const lo=Math.max(0,i-1),hi=Math.min(count-1,i+1);
  before.subVectors(centres[hi],centres[lo]);
  const tx=c*before.x-s*before.y,ty=s*before.x+c*before.y;
  before.set(tx,ty,before.z).normalize();
  after.subVectors(moved[hi],moved[lo]).normalize();
  q.setFromUnitVectors(before,after);
  for(let j=0;j<section;j++){
   const v=i*section+j,k=v*3,dx=positions[k]-o.x,dy=positions[k+1]-o.y;
   offset.set(c*dx-s*dy,s*dx+c*dy,positions[k+2]-o.z).applyQuaternion(q).add(centre);
   normal.set(c*normals[k]-s*normals[k+1],s*normals[k]+c*normals[k+1],normals[k+2]).applyQuaternion(q).normalize();
   p.setXYZ(v,offset.x,offset.y,offset.z);n.setXYZ(v,normal.x,normal.y,normal.z);
  }
 }
 p.needsUpdate=true;n.needsUpdate=true;
 geometry.boundingBox=null;geometry.boundingSphere=null;state.angle=angle;
}

export function shockSpringGeometry(T){
 // Two opposed lugs and sprung shoulders retain the visible cap jewel.
 const s=new T.Shape();
 s.moveTo(-.72,-.16);s.lineTo(-.60,-.16);
 s.bezierCurveTo(-.56,-.43,-.25,-.46,0,-.31);
 s.bezierCurveTo(.25,-.46,.56,-.43,.60,-.16);
 s.lineTo(.72,-.16);s.lineTo(.72,.16);s.lineTo(.60,.16);
 s.bezierCurveTo(.56,.43,.25,.46,0,.31);
 s.bezierCurveTo(-.25,.46,-.56,.43,-.60,.16);
 s.lineTo(-.72,.16);s.closePath();
 const opening=new T.Path();
 opening.absellipse(0,0,.50,.22,0,TAU,true);s.holes.push(opening);
 const geometry=new T.ExtrudeGeometry(s,{depth:.035,steps:1,bevelEnabled:true,bevelSize:.007,bevelThickness:.007,bevelSegments:2,curveSegments:24});
 geometry.rotateZ(Math.PI/4);return geometry;
}

export function steppedStaffGeometry(T,{lower=-1.8,upper=1.8}={}){
 const contour=[[0,lower],[.065,lower],[.065,-1.55],[.10,-1.55],[.10,-1.05],[.125,-1.05],[.125,-.42],[.15,-.42],[.15,.42],[.12,.42],[.12,1.05],[.095,1.05],[.095,1.55],[.065,1.55],[.065,upper],[0,upper]];
 const geometry=new T.LatheGeometry(contour.map(([r,z])=>new T.Vector2(r,z)),32);
 geometry.rotateX(Math.PI/2);return geometry;
}

// The service macro shows narrow pivots and stepped shoulders on each train
// arbor. Keep the reconstructed bearing envelope; do not label these factory dimensions.
export function trainStaffGeometry(T,radius=.15){
 const points=[[0,-1.4],[radius*.45,-1.4],[radius*.45,-1.12],[radius*.72,-1.12],
  [radius*.72,-.92],[radius,-.92],[radius,.92],[radius*.72,.92],
  [radius*.72,1.12],[radius*.45,1.12],[radius*.45,1.4],[0,1.4]];
 const geometry=new T.LatheGeometry(points.map(([r,z])=>new T.Vector2(r,z)),40);
 geometry.rotateX(Math.PI/2);return geometry;
}

export function flatBridleGeometry(T){
 const s=new T.Shape(),end=Math.PI*.65;
 s.absarc(0,0,3.72,0,end,false);
 s.lineTo(3.64*Math.cos(end),3.64*Math.sin(end));
 s.absarc(0,0,3.64,end,0,true);s.closePath();
 const geometry=new T.ExtrudeGeometry(s,{depth:.22,steps:1,bevelEnabled:false,curveSegments:64});
 geometry.translate(0,0,-.11);return geometry;
}

// Overrunning-clutch ratchet: each tooth ramps outward with increasing local
// angle and drops radially at -lead + k*pitch. The pawl solver uses the same
// function, so rendered contact and articulation share one profile.
export function ratchetProfileRadius({teeth,root,tip,lead=0},angle){
 const f=(angle+lead)*teeth/TAU;return root+(tip-root)*(f-Math.floor(f));
}
export function sawtoothRatchetGeometry(T,{teeth,root,tip,lead=0,bore=.16,height=.085,samples=10}){
 const s=new T.Shape(),pitch=TAU/teeth;
 for(let k=0;k<teeth;k++){
  const a0=-lead+k*pitch;
  k?s.lineTo(root*Math.cos(a0),root*Math.sin(a0)):s.moveTo(root*Math.cos(a0),root*Math.sin(a0));
  for(let j=1;j<=samples;j++){const a=a0+j*pitch/samples,r=root+(tip-root)*j/samples;s.lineTo(r*Math.cos(a),r*Math.sin(a));}
 }
 s.closePath();
 const h=new T.Path();h.absarc(0,0,bore,0,TAU,true);s.holes.push(h);
 return new T.ExtrudeGeometry(s,{depth:height,bevelEnabled:false,curveSegments:24});
}
// Annular part whose lower and upper faces are functions of the fraction u of
// each tooth; u wraps with a vertical drop. Used for the opposed axial
// sawtooth clutch between the lower and upper crown wheels.
export function faceClutchGeometry(T,{outer,inner,teeth,lower,upper,samples=8}){
 const ring=[];
 for(let k=0;k<teeth;k++)for(let j=0;j<=samples;j++){const u=j/samples,a=(k+u)*TAU/teeth;ring.push({a,lo:lower(j===samples?1:u),hi:upper(j===samples?1:u)});if(j===samples)ring.push({a,lo:lower(0),hi:upper(0)});}
 const v=[],quad=(p,q,r,s)=>v.push(...p,...q,...r,...p,...r,...s);
 const P=(r,a,z)=>[r*Math.cos(a),r*Math.sin(a),z];
 for(let i=0;i<ring.length;i++){
  const A=ring[i],B=ring[(i+1)%ring.length];
  quad(P(inner,A.a,A.hi),P(outer,A.a,A.hi),P(outer,B.a,B.hi),P(inner,B.a,B.hi));
  quad(P(inner,A.a,A.lo),P(inner,B.a,B.lo),P(outer,B.a,B.lo),P(outer,A.a,A.lo));
  quad(P(outer,A.a,A.lo),P(outer,B.a,B.lo),P(outer,B.a,B.hi),P(outer,A.a,A.hi));
  quad(P(inner,A.a,A.lo),P(inner,A.a,A.hi),P(inner,B.a,B.hi),P(inner,B.a,B.lo));
 }
 // Remove zero-area triangles produced at the duplicated drop angles.
 const out=[];for(let i=0;i<v.length;i+=9){const a=v.slice(i,i+3),b=v.slice(i+3,i+6),c=v.slice(i+6,i+9);
  const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=c[0]-a[0],wy=c[1]-a[1],wz=c[2]-a[2];
  if(Math.hypot(uy*wz-uz*wy,uz*wx-ux*wz,ux*wy-uy*wx)>1e-10)out.push(...a,...b,...c);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(out,3));g.computeVertexNormals();return g;
}
