import * as T from 'three';
export const multiview=n=>n===6166||n>=6170&&n<=6173||n===8717||n===8718;
const plain=new Set(['two-colour brushed velour','body • seat','arm','foot','plush claw','beret','felt band','ear','blue velour • fitted crown','plush • shaped cheeks','body • padded cover','blue velour • tapered ear','tail • blue velour','tail • white pom']);
const soft=m=>m.isMesh&&!m.userData.paint&&(plain.has(m.name)||m.name.startsWith('Tokyo • plush ')&&!/bow |ribbon|edge|welt|seam/.test(m.name));
const long=m=>m.name.endsWith('long brushed tail');
export const clothMesh=soft,longMesh=m=>deep(m);
const deep=m=>long(m)||m.name.endsWith('furry cheek')||m.name.includes(' tail');
const {sin,cos,exp}=Math;
const v3=()=>new T.Vector3();
// Bake the different grain and diffuse falloff into the exchange meshes too.
// Work in normalized model coordinates since the source units differ by SKU.
export function shadeCloth(root,p){
 if(root.userData.sculpt||!multiview(p.n))return;
 root.updateMatrixWorld(true);
 const pt=v3(),normal=v3(),nm=new T.Matrix3();
 root.traverse(m=>{
  if(!soft(m))return;
  const g=m.geometry,a=g.attributes, pos=a.position,colors=a.color||new T.BufferAttribute(new Float32Array(3*pos.count).fill(1),3);
  if(!a.normal||colors.itemSize!==3)return;
  const fuzzy=deep(m),back=long(m),joy=p.n>=8717;
  nm.getNormalMatrix(m.matrixWorld);
  for(let i=0;i<pos.count;i++){
   pt.fromBufferAttribute(pos,i).applyMatrix4(m.matrixWorld);
   normal.fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize();
   const {x,y,z}=pt;
   const curl=sin(25*x+18*z+sin(12*y))*cos(38*y-18*x+cos(17*z));
   const nap=sin(179*x+sin(68*z)+143*y)*cos(121*y+82*z+sin(98*x));
   const contact=exp(-(((y+1.28)/.074)**2))*.045;
   const light=(joy?.966:.938)-contact+(fuzzy?.055:.022)*curl+(fuzzy?.059:.027)*nap;
   let fac=light*(back?.906:1)*(1+.178*Math.max(0,-normal.y));
   // Occlusion where the neck, bow, paws and sitting surface meet.
   if(!joy&&/padded seat|two-colour/.test(m.name)){
    const behindBow=exp(-(((y+.59)/.26)**2)-(x/.59)**2)*Math.max(0,normal.z);
    const joint=exp(-(((Math.abs(x)-.45)/.24)**2)-((y+1.01)/.23)**2)*Math.max(0,normal.z);
    fac*=1-.052*behindBow-.083*joint;
   }
   colors.setXYZ(i,colors.getX(i)*fac*(joy?.966:.976),colors.getY(i)*fac,colors.getZ(i)*fac*1.018);
  }
  g.setAttribute('color',colors);m.material.vertexColors=true;
 });
}
// Surface area sampling with a local comb direction. Dense long tufts share
// a bend but individual tips fan out. The velvet pile stays short at seams.
export function combPile(root,p){
 const data=[[],[]],rgb=[[],[]],limits=[126000,119000];
 let seed=11399+p.n;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 root.updateMatrixWorld(true);
 const inv=root.matrixWorld.clone().invert(),transform=new T.Matrix4(),nm=new T.Matrix3(),point=v3(),d=v3(),e=v3(),n=v3();
 const verts=[v3(),v3(),v3()],norms=[v3(),v3(),v3()],dye=[new T.Color(),new T.Color(),new T.Color()];
 const units=root.scale.x;
 root.traverse(m=>{
  if(!soft(m))return;
  const {index,attributes:a}=m.geometry;if(!index||!a.normal)return;
  const fuzzy=deep(m),layer=+fuzzy,back=long(m),joy=p.n>=8717;
  const positions=data[layer],colors=rgb[layer],limit=6*(back?72500:limits[layer]);
  const density=back?6050:fuzzy?4760:joy?2180:1950;
  transform.multiplyMatrices(inv,m.matrixWorld);nm.getNormalMatrix(transform);
  for(let j=0;j<index.count&&positions.length<limit;j+=3){
   for(let t=0;t<3;t++){
    const i=index.getX(j+t);
    verts[t].fromBufferAttribute(a.position,i).applyMatrix4(transform);
    norms[t].fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize();
    dye[t].copy(m.material.color);
    if(a.color)dye[t].multiply(new T.Color().fromBufferAttribute(a.color,i));
   }
   d.subVectors(verts[1],verts[0]);e.subVectors(verts[2],verts[0]);
   const count=Math.floor(n.crossVectors(d,e).length()*units*units*density+rand());
   for(let k=0;k<count&&positions.length<limit;k++){
    let u=rand(),v=rand();if(u+v>1){u=1-u;v=1-v}
    const w=1-u-v;
    point.copy(verts[0]).addScaledVector(d,u).addScaledVector(e,v);
    n.copy(norms[0]).multiplyScalar(w).addScaledVector(norms[1],u).addScaledVector(norms[2],v).normalize();
    const {x,y,z}=point,xx=x*units,yy=y*units,zz=z*units;
    const clump=sin(xx*40+yy*22+cos(zz*17))*cos(29*yy-xx*18);
    const theta=sin(23*xx+3*sin(8*yy)+13*zz);
    const len=(back?.043:fuzzy?(p.n===6170?.021:.017):joy?.009:.012)*(.51+1.08*rand()+.13*clump)/units;
    const dx=fuzzy?.35*theta+.37*xx:.15*theta,dy=fuzzy?-.56+.2*clump:-.22;
    const scale=fuzzy?.79:.95,noise=fuzzy?.72:1;
    positions.push(x,y,z,x+len*(n.x*scale+dx+(rand()-.5)*noise),y+len*(n.y*scale+dy+(rand()-.5)*noise),z+len*(n.z*scale+(rand()-.5)*noise));
    let f=((back?.735:fuzzy?.672:.694)+rand()*.51+.105*clump)*(1+.079*n.y);
    const r=(dye[0].r*w+dye[1].r*u+dye[2].r*v)*f,g=(dye[0].g*w+dye[1].g*u+dye[2].g*v)*f,b=(dye[0].b*w+dye[1].b*u+dye[2].b*v)*f;
    colors.push(r*.89,g*.89,b*.89,r*1.14,g*1.14,b*1.14);
   }
  }
 });
 for(let i=0;i<2;i++){
  if(!data[i].length)continue;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(data[i],3));g.setAttribute('color',new T.Float32BufferAttribute(rgb[i],3));
  const tuft=new T.LineSegments(g,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:i?(p.n===6170?.345:.26):p.n>=8717?.207:.217,depthWrite:false}));
  tuft.name=i?'long fur':'short pile';root.add(tuft);
 }
}
// Preserve a representative layer of tapered strands in downloadable GLBs.
// Thin triangles have better support in modelling tools than GL_LINES.
export function exportPile(root,p){
 if(root.userData.sculpt||!multiview(p.n))return;
 combPile(root,p);
 for(const line of [...root.children]){
  if(!line.isLineSegments)continue;
  const a=line.geometry.attributes,isLong=line.name==='long fur',step=isLong?6:16;
  const ps=[],cs=[],ns=[],u=v3(),v=v3(),axis=v3(),width=v3(),w=v3();
  for(let i=0;i<a.position.count;i+=step){
   u.fromBufferAttribute(a.position,i);v.fromBufferAttribute(a.position,i+1);
   axis.subVectors(v,u).normalize();
   const k=i*1.618;
   width.set(cos(k),sin(k),.33).cross(axis);
   if(width.lengthSq()<1e-6)continue;
   width.setLength((isLong?.00375:.00172)/root.scale.x);
   w.copy(u).sub(width);ps.push(w.x,w.y,w.z);
   w.copy(u).add(width);ps.push(w.x,w.y,w.z,v.x,v.y,v.z);
   for(const j of [i,i,i+1]){
    cs.push(a.color.getX(j),a.color.getY(j),a.color.getZ(j));
    ns.push(axis.x,axis.y,axis.z);
   }
  }
  const g=new T.BufferGeometry();
  for(const [key,values] of [['position',ps],['normal',ns],['color',cs]])g.setAttribute(key,new T.Float32BufferAttribute(values,3));
  const tuft=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1,metalness:0}));
  tuft.name=line.name;root.remove(line);root.add(tuft);line.material.dispose();line.geometry.dispose();
 }
}
