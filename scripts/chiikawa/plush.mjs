import * as T from 'three';
const C=(c)=>new T.Color(c);
function material(c){
 return new T.MeshStandardMaterial({color:c,roughness:.96,metalness:0})
}
export function seated(){
 const plush=new T.Group(),pi=Math.PI,skin='#ffede1',pink='#ffbca5',hat='#dce4f2',brown='#422934',cream='#ffebde';
 plush.name='Seated Kani · Tokyo';
 function add(group,geo,c,label,x,y,z){
  const obj=new T.Mesh(geo,material(c));obj.position.set(x,y,z);obj.name=label;group.add(obj);return obj
 }
 function ball(group,name,c,x,y,z,rx,ry,rz,rot=0,n=30){
  const m=add(group,new T.SphereGeometry(1,n,Math.ceil(n*.69)),c,name,x,y,z);m.scale.set(rx,ry,rz);m.rotation.z=rot;return m
 }
 function cord(group,name,c,points,r=.012,n=16){
  const curve=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
  const mesh=add(group,new T.TubeGeometry(curve,n,r,8),c,name,0,0,0);
  for(const a of [points[0],points.at(-1)])ball(group,name,c,...a,r,r,r,0,10);
  return mesh;
 }
 // A curved, flattened seat and two forward-facing padded paws.
 const body=ball(plush,'body • seat',cream,0,-.765,-.055,.755,.616,.639,0,48);
 const seat=body.geometry.attributes.position;
 for(let i=0;i<seat.count;i++)if(seat.getY(i)<-.83)seat.setY(i,-.83+(seat.getY(i)+.83)*.26);
 body.geometry.computeVertexNormals();
 for(const side of [-1,1]){
  ball(plush,'foot',cream,side*.574,-1.108,.354,.262,.266,.305,-side*.34,36);
  ball(plush,'arm',skin,side*.195,-.911,.486,.181,.166,.135,side*.57,32);
 }
 const geo=new T.SphereGeometry(1,144,114),pos=geo.attributes.position,tint=[];
 for(let i=0;i<pos.count;i++){
  const y=pos.getY(i),x=pos.getX(i),z=pos.getZ(i);
  const roll=.097*Math.exp(-((y+.25)**2)/.19);
  pos.setXYZ(i,x*(.919+roll),y*.865,z*(.833+roll*.57));
  const blend=T.MathUtils.smoothstep(y+.48*(1-Math.max(z,0))+.04*x,.432,.503);
  const c=C(skin).lerp(C(pink),blend);c.multiplyScalar(.96+.04*Math.max(0,z));tint.push(c.r,c.g,c.b);
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(tint,3));geo.computeVertexNormals();
 const head=add(plush,geo,0xffffff,'two-colour brushed velour',0,.168,.006);head.material.vertexColors=true;
 const front=(x,y)=>{const v=(y-.168)/.865,roll=.097*Math.exp(-((v+.25)**2)/.19);return .006+(.833+roll*.57)*Math.sqrt(Math.max(.001,1-(x/(.919+roll))**2-v*v))};
 function stitch(name,clr,points,r){
  return cord(plush,name,clr,points.map(([x,y])=>[x,y,front(x,y)+.009]),r,16)
 }
 for(const side of [-1,1]){
  const ex=.288*side,ey=.119,ez=front(ex,ey);
  const eye=ball(plush,'raised embroidered eye',brown,ex,ey,ez-.003,.107,.114,.013);
  eye.rotation.y=side*.267;eye.rotation.x=.07;
  const catchLight=ball(plush,'ivory thread','#fffaf4',ex,ey+.025,ez+.012,.075,.073,.009,0,22);
  catchLight.rotation.y=side*.25;
  stitch('catchlight','#fffbf6',[[ex-.047,ey-.065],[ex,ey-.077],[ex+.047,ey-.065]],.012);
  for(const dy of [0,.037])stitch('brow',brown,[[side*.246,.37+dy],[side*.295,.358+dy],[side*.335,.34+dy]],.0115);
  const blush=ball(plush,'plush cheek','#ff9d9e',side*.495,-.05,front(side*.495,-.05)-.005,.158,.101,.019,-side*.24);
  blush.rotation.y=side*.52;blush.rotation.x=.21;
  for(const d of [-.064,-.021,.021,.064])cord(plush,'cheek thread','#794446',[-.077,-.048,-.019].map(y=>{const x=side*.494+d+(y+.048)*.52;return [x,y,front(x,y)+.023]}),.0077,7);
  stitch('smile',brown,[[0,-.054],[side*.023,-.091],[side*.065,-.097],[side*.087,-.081],[side*.09,-.065]],.014);
 }
 stitch('chin',brown,[[-.039,-.194],[0,-.186],[.039,-.194]],.011);
 const claw=new T.Group();plush.add(claw);claw.position.set(-.54,.993,-.054);claw.rotation.z=.435;
 const pad=ball(claw,'plush claw',pink,0,.032,0,.322,.346,.218,0,40);
 const meshPos=pad.geometry.attributes.position;
 for(let i=0;i<meshPos.count;i++){
  const x=meshPos.getX(i),y=meshPos.getY(i);
  if(y>0)meshPos.setY(i,y-.21*Math.exp(-((x/.22)**2))*y*y);
 }
 pad.geometry.computeVertexNormals();
 for(const s of [-1,1])ball(plush,'tuft','#422932',s*.036,1.014,.089,.027,.078,.026,s<0?.58:-.1,16);
 const cap=new T.Group();cap.position.set(.543,.935,.096);cap.rotation.z=-.422;plush.add(cap);
 ball(cap,'beret',hat,0,.103,0,.484,.282,.441,0,54);
 ball(cap,'felt band','#cdd9ea',0,.005,0,.492,.074,.453);
 ball(cap,'covered button',hat,.011,.4,0,.052,.072,.052);
 for(let k=0;k<6;k++){
  const a=k*pi/3+.37,l=[];
  for(let j=0;j<=10;j++){const t=(.5-j/20)*pi;l.push([.484*Math.cos(t)*Math.cos(a),.103+.282*Math.sin(t),.441*Math.cos(t)*Math.sin(a)])}
  cord(cap,'cap panel seam','#ced8e9',l,.006);
 }
 // Curved ribbon bands with turned-back edges, separate tails and a tied knot.
 const bow=new T.Group();plush.add(bow);bow.position.set(0,-.558,.551);
 for(const s of [-1,1]){
  for(const tail of [false,true]){
   const path=[],uv=[],ix=[];
   const steps=30;
   for(let j=0;j<=steps;j++){
    const u=j/steps,t=u*2*Math.PI;
    const axis=tail?[s*(.032+.394*u),-.53*u,.023-.044*u+.077*Math.sin(u*pi)]:[s*(.046+.228*(1-Math.cos(t))),.012+.068*(1-Math.cos(t)),.078*Math.sin(t)-.029*(1-Math.cos(t))];
    const width=tail?.073:.047+.032*(1-Math.cos(t));
    for(const i of [-1,0,1]){
     path.push(axis[0]+(tail?i*width*.72:-i*width*.27)*s,axis[1]+(tail?.69:.973)*i*width,axis[2]+(i===0?.009:0));
     uv.push(u,(i+1)/2);
    }
    for(let i=0;i<2&&j>0;i++){let k=j*3+i;ix.push(k-3,k,k+1,k-3,k+1,k-2)}
   }
   const ribbon=new T.BufferGeometry();ribbon.setAttribute('position',new T.Float32BufferAttribute(path,3));ribbon.setAttribute('uv',new T.Float32BufferAttribute(uv,2));ribbon.setIndex(ix);ribbon.computeVertexNormals();
   const band=add(bow,ribbon,'#9baeca',tail?'ribbon tail':'folded ribbon',0,0,0);band.material.side=T.DoubleSide;band.material.roughness=.59;
   for(const i of [0,2]){
    const pts=[];
    for(let j=0;j<=steps;j++){const k=j*9+i*3;pts.push([path[k],path[k+1],path[k+2]])}
    cord(bow,'ribbon selvedge','#d4deec',pts,.004,32)
   }
  }
 }
 ball(bow,'bow knot','#a4b7d7',0,0,.012,.091,.082,.076);
 return plush;
}
export function surfaceFinish(group,p){
 // A small stochastic fibre height field is shared by all soft materials in one inspection.
 let fibre=null;
 function pile(){
  if(fibre)return fibre;
  let a=84721;const v=new Uint8Array(128*128);
  for(let i=0;i<v.length;i++){a=(Math.imul(a,1664525)+1013904223)>>>0;v[i]=a>>>24}
  fibre=new T.DataTexture(v,128,128,T.RedFormat);fibre.wrapS=fibre.wrapT=T.RepeatWrapping;
  fibre.magFilter=T.LinearFilter;fibre.minFilter=T.LinearMipmapLinearFilter;fibre.generateMipmaps=true;fibre.repeat.set(3.8,3.8);fibre.needsUpdate=true;return fibre
 }
 const done=new Map();
 group.traverse(o=>{
  if(!o.isMesh)return;
  const m=o.material;
  if(done.has(m)){o.material=done.get(m);return}
  if(m.metalness>.4||m.isMeshPhysicalMaterial)return;
  const velvet=p.sewn!==false&&(p.soft||p.kind==='plush'||p.kind==='mascot')&&m.roughness>.76;
  const lacquer=o.name==='print'&&!velvet;
  if(!(velvet||lacquer))return;
  const finish=new T.MeshPhysicalMaterial();
  T.MeshStandardMaterial.prototype.copy.call(finish,m);finish.defines={STANDARD:'',PHYSICAL:''};
  if(velvet){
   finish.roughness=.948;finish.sheen=o.userData.paint?.38:.65;finish.sheenColor.set(o.userData.paint?'#a09291':'#ccae96');finish.sheenRoughness=.8;
   if(o.geometry.attributes.uv){finish.bumpMap=pile();finish.bumpScale=.0056}
  }else{
   finish.clearcoat=.255;finish.clearcoatRoughness=.27;
   if(/ホログラム|ホロ缶|プリズム/.test(p.jp)){finish.iridescence=.96;finish.iridescenceIOR=1.52;finish.iridescenceThicknessMinimum=150;finish.iridescenceThicknessMaximum=545;finish.iridescenceThicknessMap=pile();finish.metalness=.21;finish.roughness=.246;finish.clearcoat=.79}
  }
  done.set(m,finish);o.material=finish;m.dispose()
 });
}

// Short individual pile fibres on the large velvet parts. Kept out of the
// exchange mesh, so a modelling app can substitute its own fur shader.
export function fibres(group,p){
 if(p.n!==6166||group.userData.sculpt)return;
 const positions=[],rgb=[],wa=new T.Vector3(),wb=new T.Vector3(),wc=new T.Vector3(),ab=new T.Vector3(),ac=new T.Vector3();
 let seed=11877;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 group.updateMatrixWorld(true);
 const inverse=group.matrixWorld.clone().invert();
 group.traverse(m=>{
  if(!m.isMesh||!['two-colour brushed velour','body • seat','arm','foot','plush claw','beret','felt band'].includes(m.name))return;
  const g=m.geometry,vertices=g.attributes.position,normals=g.attributes.normal,index=g.index;
  const transform=inverse.clone().multiply(m.matrixWorld),normal=new T.Matrix3().getNormalMatrix(transform);
  const v=new T.Vector3(),n=new T.Vector3(),base=new T.Color(),shade=new T.Color();
  const attr=g.attributes.color;
  for(let t=0;t<index.count;t+=3){
   const i=index.getX(t),j=index.getX(t+1),k=index.getX(t+2);
   wa.fromBufferAttribute(vertices,i).applyMatrix4(transform);wb.fromBufferAttribute(vertices,j).applyMatrix4(transform);wc.fromBufferAttribute(vertices,k).applyMatrix4(transform);
   ab.subVectors(wb,wa);ac.subVectors(wc,wa);const hairs=Math.floor(n.crossVectors(ab,ac).length()*2070+rand());
   n.fromBufferAttribute(normals,i).applyMatrix3(normal).normalize();
   if(attr)base.fromBufferAttribute(attr,i);else base.copy(m.material.color);
   for(let l=0;l<hairs;l++){
    let u=rand(),b=rand();if(u+b>1){u=1-u;b=1-b}
    v.copy(wa).addScaledVector(ab,u).addScaledVector(ac,b);
    const len=.005+rand()*.011;
    positions.push(v.x,v.y,v.z,v.x+(n.x+rand()-.5)*len,v.y+(n.y+rand()-.72)*len,v.z+(n.z+rand()-.5)*len);
    shade.copy(base).multiplyScalar(.55+.65*rand());
    rgb.push(shade.r,shade.g,shade.b,shade.r*1.08,shade.g*1.08,shade.b*1.08)
   }
  }
 });
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 group.add(new T.LineSegments(geo,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.29,depthWrite:false})));
}
