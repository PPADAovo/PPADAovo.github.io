// Tokyo seated series. Coordinates were taken on each 1200 px studio image.
// Rear inserts use the reverse view. Thickness and unseen seams are estimates.
const cuts = [
 // artwork crop at 1100px, face blend, beret [x,y,slope,r], ribbon tips clockwise in pairs
 [[145,116,819,872],[337,857,471,711],[415,390,.636,165],[[589,818],[467,714,434,779],[737,726,771,790],[374,823,392,891],[799,862,776,927]],'#cdb9de','#b094cc'],
 [[173,158,735,825],[347,843,379,688],[601,329,0,160],[[598,778],[486,695,454,753],[730,686,766,730],[399,860,430,888],[778,845,755,891]],'#ffdaa1','#ffcb69'],
 [[231,156,630,809],[346,850,436,689],[753,330,-.54,159],[[600,788],[466,708,446,775],[766,703,795,761],[380,830,400,890],[798,827,782,889]],'#92c5dd','#6a9bc0'],
 [[233,158,619,804],[349,843,397,677],[738,333,-.47,160],[[596,774],[468,682,433,747],[738,675,779,737],[373,847,412,909],[773,900,729,946]],'#f7dfe4','#ffcbdc']
];

export function seatedFit(T,p){
 const spec=cuts[p.n-6170];
 if(!spec || !p.paint)return null;
 const [crop,face,hat,bow,cap,ribbon]=spec;
 const [l,t,w,h]=crop, [x0,x1,y0,y1]=face;
 const momo=p.n===6170,usa=p.n===6171,hachi=p.n===6172,chii=p.n===6173;
 // Forefoot landmarks from the front, rounded underside from the lower obliques.
 const drop=momo?32:usa?27:hachi?17:11;
 const white='#efecea', blue='#9ebdda', skin=usa?'#f6dfc2':white;
 const {sin,cos,PI,abs,max,min}=Math;
 const color=c=>new T.Color(c),mix=T.MathUtils.lerp, smooth=T.MathUtils.smoothstep;
 const root=new T.Group(), fluffy=new T.Group();
 // Reserve pile for the tails before the viewer exhausts the strand budget on the body.
 root.add(fluffy);
 const V=T.Vector3;
 const xy=(u,v,z)=>new V(u-596,600-v,z);
 const UV=(x,y)=>[(x*11/12-l)/w,1-(y*11/12-t)/h];
 function add(g,label,tone,geo,paint=false,fade=false){
  const m=new T.MeshStandardMaterial({color:tone,roughness:.94,vertexColors:!!geo.attributes.color,
    transparent:fade,depthWrite:!fade});
  const mesh=new T.Mesh(geo,m);
  mesh.name=(paint?'Tokyo • ':'Tokyo • plush ')+label;
  if(paint)mesh.userData.paint=1;
  g.add(mesh);
  return mesh;
 }
 // Each row defines a horizontal section [down, radius, depth, centre-x, centre-z].
 function loft(g,name,tone,profile,warp,n=44,k=32,split=0){
  const curve=new T.CatmullRomCurve3(profile.map(([v,r,d])=>new V(v,r,d)),false,'catmullrom',.44);
  const axis=new T.CatmullRomCurve3(profile.map((a,i)=>new V(a[3]??596,a[4]??0,i)),false,'catmullrom',.44);
  const geo=new T.SphereGeometry(1,n,k), pos=geo.attributes.position,tint=[];
  for(let i=0;i<=k;i++){
   const {x:v,y:r,z:d}=curve.getPoint(i/k),{x:u,y:z}=axis.getPoint(i/k);
   for(let j=0;j<=n;j++){
    const idx=i*(n+1)+j,angle=(j/n-.5)*2*PI;
    const a=xy(u+sin(angle)*r,v,z+cos(angle)*d);
    if(warp){
     const c=warp(a,angle,i/k);
     if(c)tint.push(c.r,c.g,c.b);
    }
    pos.setXYZ(idx,a.x,a.y,a.z);
   }
  }
  if(tint.length)geo.setAttribute('color',new T.Float32BufferAttribute(tint,3));
  geo.computeVertexNormals();
  const norms=geo.attributes.normal;
  for(let i=0;i<=k;i++){
   const a=i*(n+1),b=a+n;
   const avg=new V().fromBufferAttribute(norms,a).add(new V().fromBufferAttribute(norms,b)).normalize();
   for(const idx of [a,b])norms.setXYZ(idx,avg.x,avg.y,avg.z);
  }
  if(split){
   // Cut at a shared ring AFTER normal calculation. The seat meets the cheeks
   // without an intersecting cylinder or a hard edge at the sewing line.
   const row=(n+1)*split, face=n*(2*split-1)*3;
   const top=new T.BufferGeometry(),seat=new T.BufferGeometry();
   for(const [attr,a] of Object.entries(geo.attributes)){
    const s=a.itemSize;
    top.setAttribute(attr,new T.BufferAttribute(a.array.slice(0,(row+n+1)*s),s));
    seat.setAttribute(attr,new T.BufferAttribute(a.array.slice(row*s),s));
   }
   top.setIndex(new T.BufferAttribute(geo.index.array.slice(0,face),1));
   seat.setIndex(new T.BufferAttribute(geo.index.array.slice(face).map(i=>i-row),1));
   add(g,'padded seat',0xffffff,seat);
   return add(g,name,0xffffff,top);
  }
  return add(g,name,tint.length?0xffffff:tone,geo);
 }
 function puff(name,c,x,y,z,rx,ry,rz,rot=0,g=root){
  const m=add(g,name,c,new T.SphereGeometry(1,32,22));
  m.position.copy(xy(x,y,z));m.scale.set(rx,ry,rz);m.rotation.z=rot;
  return m;
 }
 function cord(g,name,c,path,r,loop=false){
  const s=new T.CatmullRomCurve3(path,loop);
  return add(g,name,c,new T.TubeGeometry(s,path.length*2,r,6,loop));
 }
 const hp=usa?
  [[302,0,0],[324,119,82],[366,211,165],[446,282,217],[553,312,248],[628,310,246],[692,291,227],[742,267,215]]:
  [[momo?276:hachi?239:255,0,0],[momo?295:273,125,96],[338,236,174],[425,304,224],[531,335,254],[597,336,254],[675,315,238],[736,277,215]];
 // The lower obliques show a rounded belly and the feet extending forward of
 // the base. Use one meridian spline for the crown, neckline, belly and seat.
 hp.push([767,257,208],[787,251,205],[818,249,206],[879,250,211],[943,248,206],
  [976,242,197],[999,222,179],[1013,185,151],[1020,122,100],[1021,0,0]);
 const head=loft(root,'cheeks and crown',skin,hp,(a,angle)=>{
  const v=600-a.y,x=abs(a.x);
  a.z*=mix(momo?.91:hachi?.99:1.045,1,smooth(v,626,780));
  const neck=Math.exp(-((v-787)**2)/46);
  const base=Math.exp(-((v-984)**2)/70);
  a.z*=1-.005*neck-.004*base;
  a.x*=1-.004*neck;
  a.x*=1-(momo?.069:usa?.052:hachi?.01:.008)*smooth(v,693,790)*(1-smooth(v,944,1003));
  // The broad seat is lower at the back and rises behind the forward feet.
  a.y-=(drop+8)*smooth(v,826,1021)*(.67-.33*Math.max(-1,Math.min(1,a.z/154)));
  if(hachi)a.x*=1+.016*Math.exp(-((v-539)**2)/13100)+.035*Math.exp(-((v-716)**2)/1900)+.028*Math.exp(-((v-414)**2)/3600);
  // The centre seam on the rear is a shallow depression.
  if(a.z<0)a.z+=(chii||usa?6+1.5*cos(v*.32):4)*Math.exp(-x*x/65)*smooth(-a.z,0,16);
  const hair=349+103*(1-Math.exp(-x/104))-max(x-207,0)*.28-v;
  const b=hachi?smooth(hair,-6,6):0;
  if(hachi){
   const tuck=.012*Math.exp(-((hair/7)**2));
   a.z*=1-tuck;a.x*=1-tuck;
  }
  const seam=(a.z<0?(chii||usa?.1+.022*cos(v*.32):.056)*Math.exp(-x*x/40):0)+.034*neck+.018*base;
  return color(skin).lerp(color(blue),b).multiplyScalar(1-seam);
 },120,136,72);
 // Drape only the embroidered face, in register with the same curved panels.
 const geo=head.geometry, pos=geo.attributes.position, idx=[], points=[],uv=[],rgba=[], remap=new Map();
 // Local masks keep the plain pile around the face continuous at grazing views.
 const embroidery=momo?
 [[476,580,78,67],[721,580,78,67],[413,640,74,53],[795,636,74,53],[599,616,58,96]]:
 usa?[[597,495,217,113],[502,563,49,54],[686,563,49,54],[423,625,53,49],[775,625,53,49],[599,641,54,51]]:
 hachi?[[490,461,33,20],[695,462,33,20],[490,554,51,58],[703,554,51,58],[414,612,59,51],[774,612,59,51],[597,632,62,47]]:
 [[492,438,46,27],[702,438,46,27],[492,541,49,53],[699,541,49,53],[424,594,57,49],[774,594,57,49],[596,621,54,49]];
 const fade=i=>{
  const x=pos.getX(i)+596,y=600-pos.getY(i);
  const mask=max(...embroidery.map(([u,v,a,b])=>1-smooth(Math.hypot((x-u)/a,(y-v)/b),.85,1.45)));
  return mask*smooth(min(x-x0,x1-x),0,18)*smooth(min(y-y0,y1-y),0,12);
 };
 for(let i=0;i<geo.index.count;i+=3){
  const tri=[0,1,2].map(k=>geo.index.getX(i+k));
  if(!tri.some(j=>pos.getZ(j)>0&&fade(j)>0))continue;
  for(const j of tri){
   if(!remap.has(j)){
    const x=pos.getX(j), y=pos.getY(j);
    remap.set(j,points.length/3);points.push(x,y,pos.getZ(j)+1.4+1.65*fade(j));
    const eyeY=momo?578:usa?565:hachi?553:541;
    const eyeX=(momo?121:usa?91:hachi?107:103)*Math.sign(x);
    const eyeBlend=1-smooth(Math.hypot(x-eyeX,600-y-eyeY),37,71);
    const magnify=eyeBlend*(hachi?.055:chii?.038:0);
    uv.push(...UV(x+596+(momo?1:usa?3:hachi?3:4)-(x-eyeX)*magnify,
     600-y-(600-y-eyeY)*magnify+(chii?2:0)+(momo?.045*(600-y-586)*Math.exp(-(x*x+(600-y-586)**2)/3400):0)));rgba.push(1,.995,.98,fade(j));
   }
   idx.push(remap.get(j));
  }
 }
 const patch=new T.BufferGeometry();
 patch.setAttribute('position',new T.Float32BufferAttribute(points,3));
 patch.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 patch.setAttribute('color',new T.Float32BufferAttribute(rgba,4));patch.setIndex(idx);patch.computeVertexNormals();
 add(root,'embroidered expression',0xffffff,patch,true,true);
 for(const s of [-1,1]){
  const foot=puff('foot',skin,596+s*(usa?179:momo?164:chii?172:168),(momo?961:958)+drop,156,usa?95:chii?91:88,usa?87:82,123,-s*.23);
  foot.rotation.x=.15;
  // Compress the stuffing at ground contact so the base rests on the feet and seat.
  foot.updateMatrix();foot.geometry.applyMatrix4(foot.matrix);
  foot.position.set(0,0,0);foot.rotation.set(0,0,0);foot.scale.setScalar(1);
  const sole=foot.geometry.attributes.position;
  for(let j=0;j<sole.count;j++)if(sole.getY(j)<-416-drop)sole.setY(j,-416-drop+(sole.getY(j)+416+drop)*.65);
  foot.geometry.computeVertexNormals();
  if(chii||usa)continue;
  const arm=puff('paw',skin,596+s*135,momo?792:835,151,85,69,47,-s*.41);
  arm.rotation.y=s*.51;
  // The thumb-side pile broadens where the paws touch. Hide the ball-like
  // ridge under the bow by feathering the shoulder back into the belly.
  const paw=arm.geometry.attributes.position;
  for(let j=0;j<paw.count;j++){
   const lateral=s*paw.getX(j),d=paw.getZ(j);
   paw.setZ(j,d*(1-.32*smooth(lateral,.2,.88)));
  }
  arm.geometry.computeVertexNormals();
 }
 if(chii||usa){
  // One continuous gathered panel for the two meeting paws.
  const hands=puff('paw',skin,596,usa?835:843,172,166,64,56);
  const pos=hands.geometry.attributes.position;
  for(let j=0;j<pos.count;j++){
   const x=pos.getX(j),y=pos.getY(j),z=pos.getZ(j);
   const seam=Math.exp(-x*x*94);
   pos.setXYZ(j,x,y*(1+.31*x*x-.055*seam),z-.39*x*x-.068*seam);
  }
  hands.geometry.computeVertexNormals();
 }
 if(momo){
  for(const s of [-1,1])puff('furry cheek',skin,596+s*287,609,0,139,149,133,-s*.25);
  puff('outer ear',white,812,270,-5,109,144,79,-.5);
  puff('folded ear lining','#c3e1ea',833,271,40,84,114,48,-.47);
  puff('inner ear ridge',white,762,249,61,22,88,24,-.29);
  loft(fluffy,'long brushed tail','#d2ecf0',[[420,0,0],[445,92,45],[514,176,88],[622,198,120],[774,175,114],[895,138,93],[956,82,53],[970,0,0]].map(a=>[...a,596,-195]),(a,t,f)=>{
   const tuft=sin(f*PI)*sin(16*t+33*f)*cos(88*f+8*t);
   a.z+=tuft*1.9;
   a.x*=.961+.009*tuft;
   return color('#d2ecf0').multiplyScalar(.98+.043*tuft);
  },72,52);
 }else if(usa){
  for(const s of [-1,1]){
   loft(root,'floppy ear',skin,[[310,0,0,168],[333,71,43,190],[388,67,54,251],[453,58,53,305],[523,54,49,341],[558,46,42,352],[584,26,24,355],[590,0,0,355]].map(([y,r,d,x])=>[y,r,d,596+s*x,0]),a=>{
    const pink=smooth(-a.z-s*a.x*.65+181,-4,4)*smooth(-a.y,-159,-53);
    return color(skin).lerp(color('#f0a6b2'),pink);
   });
  }
  puff('round white tail',white,596,941,-188,89,77,83,0,fluffy);
 }else if(hachi){
  loft(root,'round pointed ear',blue,[[194,0,0,369],[205,39,37,369],[242,69,61,383],[303,87,78,401],[361,76,61,405],[388,0,0,412]],a=>{
   const fold=Math.exp(-a.z*a.z/85)*smooth(-a.x,180,240);
   a.x+=3.3*fold;
   return color(blue).multiplyScalar(1-.085*fold);
  });
  puff('short blue tail',blue,596,919,-192,41,60,64,0,fluffy);
 }else{
  puff('round ear',white,404,291,0,70,67,64);
  puff('round tail',white,596,946,-191,69,65,76,0,fluffy);
  // Pink folded attachment beside the tail, visible in the rear oblique.
  const tab=new T.PlaneGeometry(1,1,22,3),tp=tab.attributes.position;
  for(let i=0;i<tp.count;i++){
   const u=tab.attributes.uv.getX(i),v=tab.attributes.uv.getY(i);
   const loop=sin(PI*u);
   tp.setXYZ(i,83+49*(v-.5)+5*loop,-369-loop*26+8*cos(u*PI),-154-75*loop);
  }
  tab.computeVertexNormals();
  const tag=add(root,'tail tab','#ecb8c3',tab);tag.material.side=T.DoubleSide;
 }
 // Gathered panels, folded welt, inset headband and cloth button.
 const [cx,cy,theta,r]=hat,hatGroup=new T.Group();root.add(hatGroup);
 hatGroup.position.copy(xy(cx,cy,0));hatGroup.rotation.z=theta;hatGroup.scale.set(r/166,usa?.959:momo?.923:1.009,1);
 function millinery(name,rows,scallop){
  loft(hatGroup,name,cap,rows.map(([v,r,d])=>[v+600,r,d??r*.9]),(a,t,f)=>{
   const radial=(hachi?4:momo?7:usa?5:6)*(t+.09*sin(t*3+.25)+.09*f)+(chii?-.45:hachi?.55:PI);
   const peak=(1+cos(radial))*.5;
   const gather=sin(f*PI)**.83*scallop*(1-smooth(f,.59,.8));
   const groove=peak**(hachi?8:13)*gather, pleat=peak**1.4*gather;
   const wrinkle=Math.pow((1+cos(15*t+.91+3*f+sin(6*t)))/2,7)*gather;
   const crease=sin(PI*f)**1.4*scallop*Math.pow(max(0,cos(t*(hachi?6:4)+.42+1.48*f)),9);
   const dimple=(hachi?22:momo?21:chii?16:12)*groove+3*pleat+wrinkle*(usa?2:5)+crease*(usa?4:11);
   a.y-=dimple;
   const shrink=1-.0038*dimple;
   a.x*=shrink;a.z*=shrink;
   return color(cap).multiplyScalar(1-.14*groove-.06*wrinkle-.04*pleat-.095*crease);
  },scallop?136:64,scallop?39:16);
 }
 millinery('beret panels',[[-145,0],[-141,63],[-126,116],[-95,151],[-73,166],[-50,171],[-22,157],[-12,132],[-5,0]],1);
 const brimDepth=momo?178:usa?159:169;
 millinery('rolled band',[[-39,0],[-32,125,139],[-23,147,brimDepth-7],[-11,154,brimDepth],[2,150,brimDepth-2],[10,135,brimDepth-13],[18,0]],0);
 if(momo)millinery('cylindrical button',[[-180,0],[-177,19],[-171,23],[-144,23],[-135,18],[-133,0]],0);
 else puff('button',cap,596,450,0,hachi?23:22,hachi?28:24,21,0,hatGroup);
 const piping=(r,y)=>Array.from({length:88},(_,i)=>new V(r*sin(i*PI/44),y,.9*r*cos(i*PI/44)));
 cord(hatGroup,'welt',color(cap).multiplyScalar(.90),piping(170,54),1.7,true);
 const rim=piping(154,9);rim.forEach(a=>a.z*=brimDepth/(154*.9));
 cord(hatGroup,'turned edge',color(cap).multiplyScalar(.915),rim,2.8,true);
 // In the overhead oblique the beret fits snugly over the curved crown.
 // Drape the brim and both lines of piping together, keeping the button upright.
 for(const panel of hatGroup.children){
  if(panel.name.endsWith('button'))continue;
  const attr=panel.geometry.attributes.position;
  for(let i=0;i<attr.count;i++){
   const x=attr.getX(i),y=attr.getY(i),z=attr.getZ(i);
   const bend=(usa?9:16)*(x/160)**2+(usa?24:31)*(z/150)**2;
   const lower=/rolled band|turned edge/.test(panel.name);
   attr.setY(i,y-bend*(lower?.48:1-smooth(y,0,118)));
  }
  panel.geometry.computeVertexNormals();
 }
 // Arched ribbon loops and separate curling ends, with the name woven onto the front.
 const [bx,by]=bow[0];
 // Welt between the head and seat. The ribbon is sewn at the front centre.
 const fastening=Array.from({length:72},(_,j)=>{
  const a=j*PI/36;
  return xy(596+(momo?228:usa?232:242)*sin(a),787+max(cos(a),0)*(by-787),199*cos(a));
 });
 cord(root,'neck seam',skin,fastening,3.2,true);
 puff('bow fastening',ribbon,bx,by-3,217,29,25,50);
 puff('bow backing',ribbon,bx,by,253,23,21,26,-.15);
 for(let i=1;i<=4;i++){
  const [ax,ay,ex,ey]=bow[i],side=i%2?-1:1,loop=i<=2;
  const path=(u,v,back)=>{
   const x=mix(bx+side*7,mix(ax,ex,v),u);
   const y=mix(by+(v-.5)*34,mix(ay,ey,v),u);
   const z=loop?264+41*sin(u*PI)-27*u:247+14*sin(u*PI)-(momo||hachi?39:25)*u;
   const curl=loop?0:u*u*(side*(v-.5)*16+8*sin(u*PI*2));
   return [x,y,z+curl+5*sin(PI*v)-(back?loop?4+61*sin(u*PI):3.8:0)];
  };
  // The lettering remains registered to the unbent fabric as the two tails sag.
  const drape=(u,v,back)=>{
   const [x,y,z]=path(u,v,back);
   const ease=sin(PI*u);
   const bend=loop?(chii?11:6)*ease+(hachi||chii?5:0)*u:
    (i===3?-4:3)*ease+(i===4&&chii?13:2)*u*u;
   const pinch=(1-u)**2*(v-.5);
   const pleat=sin(v*PI*2+u)*Math.exp(-((u-.17)**2)/.083);
   const taper=loop?(hachi?9:6):momo?8:1;
   return xy(x+side*(ease*(loop?3:6)-taper*u),y+bend+(v-.5)*(ease*14+(hachi||chii?7:2)*u)-pinch*11,
    z+(loop?13:6)*pleat+ease*(loop?4:2));
  };
  for(const back of [false,true]){
   const plane=new T.PlaneGeometry(1,1,22,8),attr=plane.attributes;
   for(let j=0;j<attr.position.count;j++){
    const u=attr.uv.getX(j),v=1-attr.uv.getY(j),[x,y]=path(u,v,back);
    attr.position.setXYZ(j,...drape(u,v,back).toArray());
    if(!back)attr.uv.setXY(j,...UV(x,y));
   }
   plane.computeVertexNormals();
   const part=add(root,loop?'bow loop':'ribbon end',back?ribbon:0xffffff,plane,!back);
   part.material.side=T.DoubleSide;
  }
  // A folded loop has open sides. Only the free ends have a solid cut edge.
  if(loop){
   for(const v of [0,1]){
    const lip=Array.from({length:24},(_,j)=>drape(j/23,v,false));
    cord(root,'ribbon selvedge',color(ribbon).multiplyScalar(.91),lip,1.25);
   }
  }else for(const v of [0,1]){
   const sidewall=new T.PlaneGeometry(1,1,22,1);
   const a=sidewall.attributes;
   for(let j=0;j<a.position.count;j++){
    const edge=drape(a.uv.getX(j),v,a.uv.getY(j)>.5);
    a.position.setXYZ(j,...edge.toArray());
   }
   sidewall.computeVertexNormals();
   add(root,'ribbon selvedge',ribbon,sidewall).material.side=T.DoubleSide;
  }
  const curve=Array.from({length:13},(_,k)=>drape(1,k/12,false).add(new V(0,0,loop?-2.5:-1.9)));
  cord(root,'folded edge',ribbon,curve,loop?2.7:2);
 }
 // The centre wrap folds obliquely towards a point below the loop roots.
 const fold=chii?1:usa?.48:.72;
 const knot=[[-29,0,0,6],[-27,22,14,7],[-21,25,22,5],[-4,23,25,0],[10,22,24,-4],[20,hachi||usa?21:16,21,-5],[27,hachi||usa?17:8,12,-3],[30,0,0,-2]];
 const wrap=loft(root,'ribbon knot',ribbon,knot.map(([v,r,d,x])=>[by+v,r,d,bx+x*fold,274]),(a,t,f)=>{
  a.y-=.12*(a.x-bx+596);
  return color('#ffffff').multiplyScalar(1-.09*Math.exp(-((f-.2)**2)/.002));
 },32,22);
 const wpos=wrap.geometry.attributes.position;
 for(let i=0;i<wpos.count;i++){
  wrap.geometry.attributes.uv.setXY(i,...UV(wpos.getX(i)+596,600-wpos.getY(i)));
 }
 wrap.userData.paint=1;
 // Set the total depth from the listed dimensions, retaining the photo's front proportions.
 const size=new T.Box3().setFromObject(root,true).getSize(new V());
 root.scale.z=(size.y/size.z)*(momo?95/170:usa?100/170:hachi?110/180:115/170);
 return root;
}
