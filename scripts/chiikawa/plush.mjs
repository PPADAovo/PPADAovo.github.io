import {multiview,shadeCloth,combPile} from './nap.mjs';
import * as T from 'three';
const C=(c)=>new T.Color(c);
function material(c){
 return new T.MeshStandardMaterial({color:c,roughness:.96,metalness:0})
}
export function seated(){
 const plush=new T.Group(),pi=Math.PI,skin='#f6e5df',pink='#ffb6aa',hat='#d7e1ea',brown='#3e211d',cream='#f7e6de';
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
 // JAN 4582662949843, shop frames 1 & 7. The back is uninterrupted
 // between the neck and the elliptical seat insert. Cross sections are
 // [height, half-width, centre depth, half-depth], in front photo units.
 const rings=[
  [-1.429,0,-.173,0],[-1.415,.24,-.164,.189],[-1.379,.45,-.146,.337],
  [-1.336,.598,-.137,.458],[-1.27,.69,-.126,.536],[-1.205,.735,-.116,.573],
  [-1.09,.762,-.094,.612],[-.922,.758,-.084,.639],[-.728,.764,-.069,.649],
  [-.577,.766,-.042,.666],[-.523,.783,-.029,.69],[-.451,.842,-.012,.728],
  [-.311,.922,.003,.783],[-.146,.977,.006,.823],[.042,.996,.006,.854],
  [.155,1,.006,.863],[.335,.981,.006,.843],[.435,.955,.006,.817],
  [.585,.892,.006,.755],[.726,.799,.006,.668],[.842,.685,.006,.554],
  [.952,.541,.006,.432],[1.027,.356,.006,.291],[1.074,.148,.006,.123],[1.085,0,.006,0]
 ];
 const sections=new T.CatmullRomCurve3(rings.map(([,x,c,z])=>new T.Vector3(x,c,z)),false,'catmullrom',.41);
 const heights=new T.CatmullRomCurve3(rings.map(([y])=>new T.Vector3(y,0,0)),false,'catmullrom',.41);
 const scan=heights.getPoints(480);
 function cross(y){
  let i=scan.findIndex(v=>v.x>=y);if(i<1)return sections.getPoint(i<0?1:0);
  return sections.getPoint((i-1+(y-scan[i-1].x)/(scan[i].x-scan[i-1].x))/480)
 }
 const ridge=(delta,width)=>Math.exp(-((delta/width)**2));
 const front=(x,y)=>{const s=cross(y);return s.y+s.z*Math.sqrt(Math.max(0,1-(x/s.x)**2))};
 const slices=176,rows=172;
 const geo=new T.SphereGeometry(1,slices,rows),pos=geo.attributes.position,tint=[];
 for(let i=0;i<pos.count;i++){
  const t=1-Math.floor(i/(slices+1))/rows,s=sections.getPoint(t),y=heights.getPoint(t).x;
  const a=(i%(slices+1))*2*pi/slices,dx=-Math.cos(a),dz=Math.sin(a);
  const x=dx*s.x,back=Math.max(0,-dz);
  // Slight tightening under the stitches. The rear centre seam continues
  // across the bottom gusset. No tail or bow on the reverse.
  const centre=ridge(x-.004*Math.sin(y*9),.021)*(back+Math.max(0,dz)*T.MathUtils.smoothstep(y,.706,1.02));
  const neck=ridge(y+.537-.058*back*back,.022);
  const base=ridge(y+1.272-.024*dz*dz,.018)*(1-.74*Math.max(0,dz));
  const temple=Math.pow(Math.abs(dx),11)*Math.exp(-Math.abs(dz)*6.1);
  const boundary=y+.306*x*x+.014*x-.004*Math.cos(x*13)-.649-.082*back+.097*temple;
  const sideSeam=ridge(dz-.008*Math.sin(25*y),.023)*T.MathUtils.smoothstep(.48-y,0,.24);
  const seamTint=ridge(boundary,.018)*(.72+.28*Math.cos(62*x+dz*31));
  const pinch=.008*neck+.012*base+.011*centre+.014*seamTint+.007*sideSeam;
  const thread=back*ridge(x-.003*Math.sin(36*y),.014)*ridge(y+.24,.23)*(.42+.58*Math.cos(y*65));
  const r=1-pinch-.012*thread;
  const low=T.MathUtils.smoothstep(-y,1.26,1.42);
  // The forward edge of the oval base rises between the feet.
  const down=T.MathUtils.smoothstep(-y,1.04,1.36);
  const py=y+(.114+.019*dz*s.z)*down*ridge(x,.575)+.005*low*ridge(x,.021)*s.z;
  const nap=.009*Math.sin(x*211+Math.sin(y*54))*Math.cos(y*123+dz*103);
  const collar=.047*ridge(y+.619,.109)*Math.max(0,dz);
  const capShadow=.073*ridge(y-.875+.49*(x-.49),.088)*T.MathUtils.smoothstep(x,-.04,.16);
  pos.setXYZ(i,x*r,py,s.y+dz*s.z*r);
  const c=C(skin).lerp(C(pink),T.MathUtils.smoothstep(boundary,-.012,.011));
  c.multiplyScalar(.977+.065*down+.023*Math.max(0,dz)-.065*neck-.09*base-.078*centre-.19*thread-.138*seamTint-.113*sideSeam-collar-capShadow+nap);
  tint.push(c.r,c.g,c.b);
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(tint,3));geo.computeVertexNormals();
 const shell=add(plush,geo,0xffffff,'two-colour brushed velour',0,0,0);shell.material.vertexColors=true;
 for(const side of [-1,1]){
  // Rolled toe, tapered at the leg, with an inset circular sole seam.
  const foot=ball(plush,'foot',cream,side*.551,-1.149,.625,.27,.304,.502,-side*.34,60);
  foot.rotation.y=side*.132;foot.rotation.x=.174;
  const v=foot.geometry.attributes.position;
  for(let i=0;i<v.count;i++){
   const z=v.getZ(i),r=1-.036*ridge(z-.625,.052)+.055*z;
   const y=v.getY(i)*r;
   v.setXYZ(i,r*v.getX(i),y<-.865?-.865+.6*(y+.865):y,z-.108*z**3);
  }
  foot.geometry.computeVertexNormals();
  const arm=ball(plush,'arm',skin,side*.131,-.846,.48,.179,.206,.107,side*.758,40);
  const av=arm.geometry.attributes.position;
  for(let i=0;i<av.count;i++){
   const y=av.getY(i);
   av.setXYZ(i,av.getX(i)*(1-.172*y),y,av.getZ(i)-.228*y);
  }
  arm.geometry.computeVertexNormals();
 }
 // Conform the embroidered pieces to the actual curved face.
 function applique(name,color,x,y,w,h,bias,loft){
  const patch=new T.SphereGeometry(1,46,36),v=patch.attributes.position;
  for(let i=0;i<v.count;i++){
   const u=x+w*v.getX(i),t=y+h*v.getY(i);
   const thread=.00145*Math.sin(390*t-26*u)*Math.max(0,v.getZ(i));
   v.setXYZ(i,u,t,front(u,t)+bias+loft*v.getZ(i)+thread);
  }
  patch.computeVertexNormals();add(plush,patch,color,name,0,0,0)
 }
 function stitch(name,clr,points,r){
  return cord(plush,name,clr,points.map(([x,y])=>[x,y,front(x,y)+.009]),r,16)
 }
 for(const side of [-1,1]){
  const ex=.289*side+.004,ey=.126;
  applique('raised embroidered eye',brown,ex,ey,.106,.105,.003,.013);
  applique('ivory thread','#fffaf4',ex,ey+.022,.056,.046,.016,.007);
  stitch('catchlight','#fffbf6',[[ex-.047,ey-.062],[ex,ey-.072],[ex+.047,ey-.061]],.010);
  for(const dy of [0,.037])stitch('brow',brown,[[side*.257,.359+dy],[side*.296,.351+dy],[side*.334,.331+dy]],.0125);
  applique('plush cheek','#ff9d9e',side*.495,-.043,.14,.108,.003,.013);
  for(const d of [-.064,-.021,.021,.064])cord(plush,'cheek thread','#502628',[-.072,-.043,-.012].map(y=>{const x=side*.499+d+(y+.048)*.52;return [x,y,front(x,y)+.023]}),.0104,7);
  stitch('smile',brown,[[0,-.054],[side*.023,-.091],[side*.065,-.097],[side*.087,-.081],[side*.09,-.065]],.019);
 }
 stitch('chin',brown,[[-.039,-.197],[0,-.199],[.039,-.197]],.0146);
 stitch('embroidered nose',brown,[[.001,-.062],[0,-.031]],.016);
 const claw=new T.Group();plush.add(claw);claw.position.set(-.584,1.039,-.026);claw.rotation.z=.396;
 const pad=ball(claw,'plush claw',pink,0,.03,0,.312,.324,.216,0,64);
 const meshPos=pad.geometry.attributes.position;
 for(let i=0;i<meshPos.count;i++){
  const x=meshPos.getX(i),y=meshPos.getY(i);
  if(y>0)meshPos.setY(i,y-.168*Math.exp(-(((x+.045)/.195)**2))*y+.107*x*y);
  else meshPos.setY(i,y*.854);
  meshPos.setX(i,x*(1.085-.033*y));
 }
 pad.geometry.computeVertexNormals();
 for(const s of [-1,1])ball(plush,'tuft','#422932',s*.042-.038,1.082,.183,.032,.068,.029,s<0?.715:.4,16);
 const cap=new T.Group();cap.position.set(.465,.818,.054);cap.rotation.z=-.506;cap.scale.set(1.012,1.023,1.21);plush.add(cap);
 // Six individually bulged beret panels, rolled welt underneath.
 const capGeo=new T.SphereGeometry(1,108,50),cv=capGeo.attributes.position,shades=[];
 for(let i=0;i<cv.count;i++){
  const x=cv.getX(i),y=cv.getY(i),z=cv.getZ(i),a=Math.atan2(z,x);
  const seam=ridge(Math.sin(3*(a-.52)),.233)*(1-y*y),bulge=1-.075*seam-.085*y;
  const rim=ridge(y+.42,.046);
  cv.setXYZ(i,.484*x*bulge*(1-.02*rim),.151+.286*y-.024*seam*Math.max(0,y)-.026*(1-y*y),.446*z*bulge*(1-.02*rim));
  const dye=C(hat).multiplyScalar(.99-.19*seam-.05*rim);shades.push(dye.r,dye.g,dye.b);
 }
 capGeo.setAttribute('color',new T.Float32BufferAttribute(shades,3));capGeo.computeVertexNormals();
 const crown=add(cap,capGeo,0xffffff,'beret',0,0,0);crown.material.vertexColors=true;
 // The raised lower welt and the small folded cloth label are visible in
 // m19336974188 frame 3 and m26629817651 frame 2.
 const piping=[];
 for(let i=0;i<=80;i++){
  const a=i*pi/40;
  piping.push([.462*Math.cos(a),.003-.016*Math.cos(a)**2,.424*Math.sin(a)]);
 }
 cord(cap,'beret welt','#becddd',piping,.011,85);
 const tabGeo=new T.PlaneGeometry(1,1,5,26),tv=tabGeo.attributes.position;
 for(let i=0;i<tv.count;i++){
  const u=tv.getX(i),t=(tv.getY(i)+.5)*pi;
  const out=.102*Math.sin(t),off=.024*Math.cos(t);
  tv.setXYZ(i,.435+u*.138+out*.46,-1.257-.069*Math.sin(t)+off+.017*u,-.522+u*.085-out);
 }
 tabGeo.computeVertexNormals();
 const tag=add(plush,tabGeo,'#b4becf','folded satin label',0,0,0);tag.material.side=T.DoubleSide;tag.material.roughness=.645;
 const band=ball(cap,'felt band','#cdd9ea',0,-.042,0,.483,.09,.44,0,72);
 const bv=band.geometry.attributes.position;
 for(let i=0;i<bv.count;i++){
  const x=bv.getX(i),y=bv.getY(i),z=bv.getZ(i);
  // A rolled edge with a flatter underside sitting on the crown.
  const r=1+.29*y*y;
  bv.setXYZ(i,r*x,y-.27*x*x,r*z);
 }
 band.geometry.computeVertexNormals();
 ball(cap,'covered button',hat,.017,.466,0,.059,.083,.054,0,28);
 // Curved ribbon bands with turned-back edges, separate tails and a tied knot.
 const bow=new T.Group();plush.add(bow);bow.position.set(-.01,-.541,.665);
 const textileUV=(x,y)=>[(557+300*(x+.002)-258)/601,1-(545-300*(y-.558)-110)/870];
 for(const s of [-1,1]){
  for(const tail of [false,true]){
   const path=[],uv=[],ix=[];
   const steps=30;
   for(let j=0;j<=steps;j++){
    const u=j/steps,t=u*2*Math.PI;
    const axis=tail
     ?[s*(.023+(s>0?.463:.45)*u),-(s>0?.337:.406)*u+(s>0?.017:-.009)*Math.sin(u*pi),.083-.142*u+.021*Math.sin(u*pi)]
     :[s*(.036+.24*(1-Math.cos(t))),.008+.042*(1-Math.cos(t))+.02*s*Math.sin(t),.091*Math.sin(t)-.04*(1-Math.cos(t))];
    const width=tail?.099:.048+.03*(1-Math.cos(t));
    for(const i of [-1,0,1]){
     const curl=tail?.021*Math.sin(u*pi)*s*i:-.024*i*Math.sin(t);
     path.push(axis[0]+(tail?i*width*.72:-i*width*.232)*s,axis[1]+(tail?.69:.973)*i*width,axis[2]+(i===0?.009:0)+curl);
     // Project the matching lettering onto the curved ribbon only.
     uv.push(...textileUV(path[path.length-3],path[path.length-2]));
    }
    for(let i=0;i<2&&j>0;i++){let k=j*3+i;ix.push(k-3,k,k+1,k-3,k+1,k-2)}
   }
   const ribbon=new T.BufferGeometry();ribbon.setAttribute('position',new T.Float32BufferAttribute(path,3));ribbon.setAttribute('uv',new T.Float32BufferAttribute(uv,2));ribbon.setIndex(ix);ribbon.computeVertexNormals();
   const band=add(bow,ribbon,0xeaf0f4,tail?'ribbon tail':'folded ribbon',0,0,0);band.material.side=T.DoubleSide;band.material.roughness=.74;band.userData.paint=1;
   for(const i of [0,2]){
    const pts=[];
    for(let j=0;j<=steps;j++){const k=j*9+i*3;pts.push([path[k],path[k+1],path[k+2]])}
    cord(bow,'ribbon selvedge','#d4deec',pts,.004,32)
   }
  }
 }
 // The gathered centre wraps over the tails. Retain the weave on its face.
 const knot=ball(bow,'bow knot',0xd7e0ed,0,0,.048,.089,.071,.098,0,42);
 const {position:kp,uv:ku}=knot.geometry.attributes;
 for(let i=0;i<kp.count;i++){
  const x=kp.getX(i),y=kp.getY(i),z=kp.getZ(i),fold=1-.115*ridge(x+.46*y-.49,.17);
  const rounded=x=>Math.sign(x)*Math.pow(Math.abs(x),.67);
  kp.setXYZ(i,rounded(x)-.23*y,rounded(y)*(1+.09*x*x),z*fold);
  ku.setXY(i,...textileUV(.069*x,.065*y));
 }
 knot.geometry.computeVertexNormals();knot.material.roughness=.74;knot.userData.paint=1;
 // Preserve optical front registration. Depth is constrained by the
 // manufacturer's approximate 180 mm height and 95 mm depth.
 const extent=new T.Box3().setFromObject(plush,true).getSize(new T.Vector3());
 plush.scale.z=extent.y*95/(180*extent.z);
 plush.scale.x=extent.y*124.5/(180*extent.x);
 return plush;
}
export function surfaceFinish(group,p){
 shadeCloth(group,p);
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
   finish.roughness=.948;finish.sheen=o.userData.paint?.23:.43;finish.sheenColor.set(o.userData.paint?'#a09291':'#ccae96');finish.sheenRoughness=.8;
   if((p.n===8717||p.n===8718)&&m.color.r<.023&&m.color.g<.023&&m.color.b<.04){
    finish.sheen=.038;finish.specularIntensity=.18;
   }
   if(o.geometry.attributes.uv){finish.bumpMap=pile();finish.bumpScale=multiview(p.n)?.014:.0056}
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
 if(group.userData.sculpt||!p.soft||p.sewn===false)return;
 if(multiview(p.n))return combPile(group,p);
 // Use matching panel UVs at the root and tip. This preserves the colour
 // of embroidery and keeps the reverse colours off the face.
 let seed=11877+p.n,budget=96000;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 group.updateMatrixWorld(true);
 const panels=[];
 group.traverse(m=>{if(m.isMesh&&/^plush • (front|reverse) panel$/.test(m.name))panels.push(m)});
 for(const m of panels){
  const {position,normal,uv,color}=m.geometry.attributes,index=m.geometry.index;
  if(!index||!normal||!uv)continue;
  const scale=m.getWorldScale(new T.Vector3()).x;
  const pos=[],rgb=[],tex=[];
  const a=new T.Vector3(),b=a.clone(),c=a.clone(),ab=a.clone(),ac=a.clone(),d=a.clone(),v=a.clone();
  const long=p.n>=4014&&p.n<=4021;
  const weight=(attr,k,i,j,l,w,u,t)=>attr.array[i*attr.itemSize+k]*w+attr.array[j*attr.itemSize+k]*u+attr.array[l*attr.itemSize+k]*t;
  for(let f=0;f<index.count&&budget>0;f+=3){
   const i=index.getX(f),j=index.getX(f+1),l=index.getX(f+2);
   a.fromBufferAttribute(position,i);b.fromBufferAttribute(position,j);c.fromBufferAttribute(position,l);
   ab.subVectors(b,a);ac.subVectors(c,a);
   const count=Math.floor(d.crossVectors(ab,ac).length()*scale*scale*3350+rand());
   for(let k=0;k<count&&budget>0;k++,budget--){
    let u=rand(),t=rand();if(u+t>1){u=1-u;t=1-t}
    const w=1-u-t,at=(attr,axis)=>weight(attr,axis,i,j,l,w,u,t);
    v.copy(a).addScaledVector(ab,u).addScaledVector(ac,t);
    d.set(at(normal,0),at(normal,1),at(normal,2)).normalize();
    const x=at(uv,0),y=at(uv,1),hood=long&&y>.25&&Math.hypot((x-.5)*1.2,y-.55)>.205;
    const len=(hood?.024:.010)*(.38+rand()*.87)/scale;
    const sweep=.25*Math.sin(43*y+Math.sin(23*x))+.12*Math.sin(59*x);
    pos.push(v.x,v.y,v.z,v.x+(d.x+sweep+rand()*.56-.28)*len,v.y+(d.y+rand()*.46-.55)*len,v.z+(d.z+rand()*.46-.23)*len);
    tex.push(x,y,x,y);
    const shade=.60+.57*rand();
    for(const fac of [shade*.84,shade*1.1])for(let ch=0;ch<3;ch++)rgb.push(fac*(color?at(color,ch):1));
   }
  }
  if(!pos.length)continue;
  const geo=new T.BufferGeometry();
  for(const [key,data,size] of [['position',pos,3],['color',rgb,3],['uv',tex,2]])geo.setAttribute(key,new T.Float32BufferAttribute(data,size));
  const line=new T.LineSegments(geo,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:long?.32:.225,depthWrite:false}));
  line.name='Brushed pile';line.userData.panelMap=m.userData.paint;m.add(line);
 }
}
