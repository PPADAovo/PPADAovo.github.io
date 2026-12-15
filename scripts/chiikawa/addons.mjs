// Each independent fitting uses the coordinate frame of its product reference.
// +Z faces the camera. Small rings go through the eyelets of adjacent parts.
export function makeAddon(T,p){
 if(!p.addon||![515,961,1113,1192].includes(p.n))return null;
 const group=new T.Group(),tau=2*Math.PI;
 group.scale.setScalar(.002);
 const pt=(x,y,z=0)=>new T.Vector3(x-550,550-y,z);
 const std=(color,metalness=.08,roughness=.38)=>new T.MeshStandardMaterial({color,metalness,roughness});
 const enamel=(color,metalness=.1,roughness=.23)=>new T.MeshPhysicalMaterial({color,metalness,roughness,clearcoat:.8,clearcoatRoughness:.16});
 const bright=std('#cacedf',.82,.23),steel=std('#bcc5e2',.59,.2);
 function put(name,geo,mat,x=550,y=550,z=0,paint=0){
  const mesh=new T.Mesh(geo,mat);
  mesh.name=name;mesh.position.copy(pt(x,y,z));
  if(paint)mesh.userData.paint=paint;
  group.add(mesh);return mesh;
 }
 function tube(name,mat,r,points,closed=false,steps=44){
  const path=new T.CatmullRomCurve3(points.map(x=>pt(...x)),closed,'centripetal');
  return put(name,new T.TubeGeometry(path,steps,r,10,closed),mat);
 }
 function torus(name,mat,x,y,z,r,t,angle=0){
  const mesh=put(name,new T.TorusGeometry(r,t,12,52),mat,x,y,z);
  mesh.rotation.y=angle;return mesh;
 }
 function sphere(name,mat,x,y,z,rx,ry=rx,rz=rx){
  const mesh=put(name,new T.SphereGeometry(1,26,16),mat,x,y,z);
  mesh.scale.set(rx,ry,rz);return mesh;
 }
 function column(name,mat,x,y,z,r,h,front=false){
  const g=new T.CylinderGeometry(r,r,h,56);
  if(front)g.rotateX(Math.PI/2);
  return put(name,g,mat,x,y,z);
 }
 function remap(g,box){
  const [x,y,w,h]=box,a=g.attributes.position,u=g.attributes.uv;
  for(let i=0;i<u.count;i++)u.setXY(i,(a.getX(i)+550-x)/w,1-(550-a.getY(i)-y)/h);
 }
 function plate(name,points,depth,edge,z=0,slot=1,box=p.addon.box,smooth=true){
  const knots=points.map(([x,y])=>new T.Vector2(x-550,550-y));
  const loop=new T.Shape();
  if(smooth){
   const mid=(a,b)=>[(a.x+b.x)*.5,(a.y+b.y)*.5];
   loop.moveTo(...mid(knots.at(-1),knots[0]));
   knots.forEach((a,i)=>loop.quadraticCurveTo(a.x,a.y,...mid(a,knots[(i+1)%knots.length])));
  }else{
   loop.moveTo(knots[0].x,knots[0].y);
   for(const v of knots.slice(1))loop.lineTo(v.x,v.y);
  }
  loop.closePath();
  const base=new T.ExtrudeGeometry(loop,{steps:1,depth,bevelSize:1.7,bevelThickness:1.7,bevelSegments:3,curveSegments:4});
  put(name+' • polished edge',base,edge,550,550,z-depth/2);
  const g=new T.ShapeGeometry(loop,4);remap(g,box);
  return put(name+' • print',g,enamel('#ffffff',0,.4),550,550,z+depth/2+1.9,slot);
 }
 if(p.n===515){
  group.name='Holiday plush wreath';
  const {width:w,height:h,box:[x0,y0,W,H]}=p.addon;
  const z=Uint8Array.from(atob(p.addon.grid),c=>c.charCodeAt(0));
  // Clip a pair of sewn cloth panels to the silhouette, leaving each open
  // space empty. Shared boundary samples give both panels the same seam.
  const stride=w+2,vals=new Uint8Array((h+2)*stride);
  for(let j=0;j<h;j++)vals.set(z.subarray(j*w,(j+1)*w),(j+1)*stride+1);
  const samples=[],ids=new Map(),indices=[],neighbors=new Map();
  function sample(a,b=a){
   if(a>b)[a,b]=[b,a];
   const k=a*vals.length+b;
   if(!ids.has(k)){
    const u=(a%stride+b%stride-1)*.5/w;
    const v=(Math.floor(a/stride)+Math.floor(b/stride)-1)*.5/h;
    ids.set(k,samples.length);
    samples.push([u,v,a===b?vals[a]:0]);
   }
   return ids.get(k);
  }
  function triangle(a,b,c){
   if(!(vals[a]||vals[b]||vals[c]))return;
   const corners=[a,b,c,a],faces=[],seam=[];
   for(let i=0;i<3;i++){
    const v=corners[i],u=corners[i+1];
    if(vals[v])faces.push(sample(v));
    if((vals[v]===0)!==(vals[u]===0)){
     const vertex=sample(v,u);
     faces.push(vertex);seam.push(vertex);
    }
   }
   for(let i=2;i<faces.length;i++)indices.push(faces[0],faces[i-1],faces[i]);
   if(seam.length===2){
    for(const j of [0,1]){
     if(!neighbors.has(seam[j]))neighbors.set(seam[j],[]);
     neighbors.get(seam[j]).push(seam[1-j]);
    }
   }
  }
  for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
   const a=j*stride+i;
   triangle(a,a+stride,a+1);triangle(a+1,a+stride,a+stride+1);
  }
  for(let k=0;k<2;k++){
   const updates=[];
   for(const [i,adj] of neighbors){
    if(adj.length!==2)continue;
    const [x,y]=samples[i],a=samples[adj[0]],b=samples[adj[1]];
    updates.push([i,[.5*x+.25*(a[0]+b[0]),.5*y+.25*(a[1]+b[1]),0]]);
   }
   for(const [i,v] of updates)samples[i]=v;
  }
  const green=new T.Color('#9bb952'),red=new T.Color('#bb1732'),cream=new T.Color('#e8c08f'),offwhite=new T.Color('#e9dfd6'),blue=new T.Color('#a5c8df');
  for(const front of [true,false]){
   const geometry=new T.BufferGeometry(),pos=[],uv=[],rgb=[];
   for(const [u,v,d] of samples){
    const x=x0+u*W,y=y0+v*H;
    pos.push(x-550,550-y,d*(front?1:-.72));uv.push(u,1-v);
    const radial=Math.sqrt((x-546)**2+(y-509)**2),a=Math.atan2(y-509,x-546);
    let tone=green;
    if(y>807){
     tone=x<571+(960-y)*.18?red:cream;
     if((x-666)**2+(y-1042)**2<29**2||(x-833)**2+(y-856)**2<15**2)tone=offwhite;
     else if(x>725&&y<862)tone=red;
    }
    else if(radial<125)tone=y<590?(x>548&&y<484?blue:offwhite):red;
    else if(Math.cos(a*6)>.87)tone=red;
    const fuzzy=1+.032*Math.sin(x*.36)*Math.cos(y*.38);
    rgb.push(fuzzy*tone.r,fuzzy*tone.g,fuzzy*tone.b);
   }
   geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   if(front)geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   else geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
   geometry.setIndex(front?indices:indices.slice().reverse());geometry.computeVertexNormals();
   const textile=new T.MeshPhysicalMaterial({color:'#ffffff',vertexColors:!front,sheen:.34,sheenRoughness:.84,sheenColor:'#fff2cf',roughness:.94});
   put(front?'wreath • printed plush':'wreath • reverse fabric',geometry,textile,550,550,0,front?1:0);
  }
  const cord=new T.CatmullRomCurve3([[540,225,0],[516,81,0],[524,41,0],[546,27,0],[567,41,0],[573,81,0],[554,225,0]].map(a=>pt(...a)));
  const frame=cord.computeFrenetFrames(160,false);
  for(let strand=0;strand<3;strand++){
   const path=[];
   for(let i=0;i<=160;i++){
    const theta=tau*(i/6+strand/3);
    path.push(cord.getPointAt(i/160).addScaledVector(frame.normals[i],3.6*Math.cos(theta)).addScaledVector(frame.binormals[i],3.6*Math.sin(theta)));
   }
   put('twisted gold strand',new T.TubeGeometry(new T.CatmullRomCurve3(path),280,3.1,7,false),std(strand===0?'#c89a43':'#ecc481',.58,.36));
  }
 }
 if(p.n===961){
  group.name='Star bead bracelet';
  const lilac=std('#b9a7ed',.62,.21),wire=std('#ecd9cd',.35,.31),purple=std('#9e96ec',.55,.24);
  tube('swivel clasp',lilac,6.3,[[499,125],[499,77],[501,47],[514,32],[532,27],[550,35],[560,50],[562,78],[562,125]]);
  put('clasp gate housing',new T.BoxGeometry(72,29,15),lilac,531,139);
  column('clasp rivet',bright,505,143,10,7,5,true);
  column('swivel bearing',lilac,533,166,0,18,23);
  torus('swivel attachment',lilac,535,194,0,36,4.4);
  torus('wrist loop',purple,529,242,1,23,3.4,1.16);
  torus('jump ring',steel,529,278,0,12,2.9,.34);
  const centers=[[446,311,-.16],[650,326,.24],[788,526,.51],[796,672,-.17],[622,888,.11],[458,879,-.25],[309,657,.17],[310,500,-.34]];
  tube('clear elastic threading',wire,3.3,[[530,278],[650,326],[730,401],[788,526],[812,592],[796,672],[724,809],[622,888],[538,917],[458,879],[361,800],[309,657],[294,566],[310,500],[357,379],[446,311]],true,182);
  function star(cx,cy,angle,k){
   const points=Array.from({length:10},(_,i)=>{
    const a=tau*i/10+angle,r=i%2?40:72;
    return new T.Vector2(Math.sin(a)*r,Math.cos(a)*r);
   });
   const paths=new T.Shape();
   const middle=(a,b)=>[(a.x+b.x)*.5,(a.y+b.y)*.5];
   paths.moveTo(...middle(points[9],points[0]));
   points.forEach((v,i)=>paths.quadraticCurveTo(v.x,v.y,...middle(v,points[(i+1)%10])));
   const shape=new T.ExtrudeGeometry(paths,{depth:15,bevelSize:9,bevelThickness:16,bevelSegments:8,curveSegments:10});
   const xyz=shape.attributes.position,colors=[];
   const a=new T.Color(k%2?'#ffcedd':'#ddaef4'),b=new T.Color(k%2?'#cabef4':'#ffdfb8');
   for(let j=0;j<xyz.count;j++){
    const x=xyz.getX(j),y=xyz.getY(j),z=xyz.getZ(j);
    const u=.5+.44*Math.sin((x*.022+y*.026+k*1.9));
    const c=a.clone().lerp(b,u);
    colors.push(c.r,c.g,c.b);
    xyz.setZ(j,z+(z>7.5?1:-1)*Math.max(0,1-(x*x+y*y)/4000)*6);
   }
   shape.computeVertexNormals();shape.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   const m=enamel('#ffffff',.07,.19);m.vertexColors=true;m.iridescence=.28;m.iridescenceIOR=1.34;
   put('iridescent star '+(k+1),shape,m,cx,cy,-7.5);
  }
  centers.forEach((a,k)=>star(...a,k));
  const clear=enamel('#eae1f4',.14,.21),aqua=enamel('#9ddbdf',.17,.18),pink=enamel('#f4d4dc',.16,.15);
  for(const [x,y] of [[358,377],[730,400],[725,808],[359,799]])sphere('opal bead',clear,x,y,0,31);
  for(const [x,y] of [[390,341],[326,420],[708,359],[754,447],[776,736],[751,769],[698,844],[382,839],[336,760],[327,724]])sphere('aqua bead',aqua,x,y,0,18);
  for(const [x,y] of [[517,278],[539,278],[562,283],[583,287],[813,577],[813,600],[574,915],[550,916],[526,916],[505,911],[293,562],[295,583]])sphere('pearl spacer',pink,x,y,0,11);
  const edge=enamel('#c1e5ea',.13,.19);
  plate('pudding charm',[[115,356],[148,288],[204,236],[229,235],[250,245],[300,311],[288,359],[307,378],[290,409],[257,394],[224,419],[151,391],[118,379]],15,edge);
  plate('bunny charm',[[780,395],[811,376],[833,366],[844,322],[882,310],[915,332],[941,387],[914,427],[874,423],[850,408],[812,423],[785,426]],15,edge);
  plate('fish cake charm',[[791,768],[828,776],[856,769],[854,724],[896,713],[945,693],[958,718],[976,797],[939,871],[877,904],[809,912],[793,850],[828,813],[791,794]],15,edge);
  plate('blue charm',[[173,749],[210,727],[257,733],[287,740],[299,755],[282,790],[243,838],[207,843],[176,804]],15,edge);
  plate('white charm',[[509,977],[516,947],[555,943],[560,979],[584,995],[596,1047],[558,1076],[496,1071],[476,1045],[482,997]],15,edge);
  plate('mini glitter coin',Array.from({length:32},(_,i)=>[650+66*Math.cos(i*tau/32),185+66*Math.sin(i*tau/32)]),14,edge,-6);
  torus('pendant attachment',bright,537,925,3,13,3.6,1.16);
  for(const [x,y,angle] of [[301,391,.3],[778,413,-.56],[791,769,.6],[297,753,-.55],[537,954,1.55],[584,187,0]]){
   const hoop=torus('charm jump ring',purple,x,y,7,23,3.6);
   hoop.scale.y=.55;hoop.rotation.z=-angle;hoop.rotation.x=.47;
  }
 }
 if(p.n===1113){
  group.name='Blue slide viewer';
  const black=enamel('#1c2530',.23,.34),rubber=std('#2d343f',.16,.57),body=enamel('#08529e'),navy=enamel('#092e60'),sky=enamel('#38abe1');
  column('wheel',rubber,226,179,-12,123,15,true);
  const tooth=new T.BoxGeometry(6,5,13);
  for(let i=0;i<78;i++){
   const a=i*tau/78;
   put('knurled wheel',tooth,rubber,226+123*Math.sin(a),179-123*Math.cos(a),-12).rotation.z=-a;
  }
  for(let i=0;i<8;i++){
   const a=i*tau/8;
   for(const [name,w,h,z,mat] of [['slide mount',40,42,-3,black],['slide glass',25,26,0,enamel(i%2?'#80705c':'#4b554c')]]){
    put(name,new T.BoxGeometry(w,h,3),mat,226+78*Math.sin(a),179-78*Math.cos(a),z).rotation.z=-a;
   }
  }
  column('blue housing',body,226,336,60,61,430);
  sphere('rounded cap',body,226,122,60,61,25,61);
  column('lens mount',body,226,253,109,83,50,true);
  torus('housing lip',body,226,253,135,73,10);
  column('viewer bezel',rubber,226,253,144,60,23,true);
  torus('rubber ring',black,226,253,156,47,5);
  sphere('glass',enamel('#131f32',.35,.085),226,253,157,44,44,14);
  column('front screw',bright,227,152,123,8,4,true);
  put('screw groove',new T.BoxGeometry(10,1.6,1),rubber,227,152,126).rotation.z=.55;
  const strip=new T.CylinderGeometry(61.5,61.5,185,42,1,true,-.87,1.74);
  const a=strip.attributes.position,u=strip.attributes.uv;
  const [x,y,w,h]=p.addon.box;
  for(let k=0;k<a.count;k++)u.setXY(k,(226+a.getX(k)-x)/w,1-(455-a.getY(k)-y)/h);
  put('printed barrel',strip,enamel('#ffffff',0,.36),226,455,60,1);
  column('navy cap',navy,226,586,60,62,76);
  sphere('cap base',navy,226,623,60,62,7,62);
  column('retaining eye',navy,226,639,60,22,32);
  torus('link',std('#c89952',.71,.19),226,677,60,36,4,1.45);
  torus('blue eye',sky,226,713,60,25,7);
  column('neck',sky,226,761,60,16,55);
  sphere('collar',sky,226,772,60,30,13,24);
  tube('snap hook',sky,15,[[219,782,60],[202,843,60],[139,932,60],[145,985,60],[187,1028,60],[264,1028,60],[306,984,60],[309,928,60],[247,843,60],[232,782,60]],false,110);
  tube('snap spring',sky,9,[[158,903,73],[142,946,73],[151,975,73]]);
 }
 if(p.n===1192){
  group.name='Kabutomushi double keyring';
  const black=std('#192c29',.55,.3),trim=std('#141e1b',.42,.23),rose=enamel('#fadada'),rim=enamel('#ecebe9');
  tube('swivel hook',black,10,[[460,112],[493,71],[550,57],[601,87],[619,145],[590,199],[546,220],[499,210],[481,192]]);
  tube('spring latch',trim,6,[[468,99],[504,231]]);
  tube('lower bail',black,11,[[480,195],[520,252],[546,260],[580,230],[608,177]]);
  torus('attachment',black,539,281,0,32,5,.5);
  tube('upper swivel',black,5,[[516,365],[522,315],[546,302],[568,315],[566,364]]);
  column('swivel barrel',black,543,372,0,29,43);
  torus('swivel seam',trim,543,372,0,27,3).rotation.x=Math.PI/2;
  tube('lower swivel',black,5,[[518,392],[520,433],[541,448],[561,437],[567,392]]);
  const [x,y,w,h]=p.addon.box,pts=[];
  for(let i=0;i<p.outline.length;i+=2)pts.push([x+w*p.outline[i]/4095,y+h*p.outline[i+1]/4095]);
  plate('character acrylic',pts,30,rose,-5,1,p.addon.box,false);
  plate('inscription tag',[[581,415],[590,382],[643,367],[658,348],[942,364],[985,381],[978,474],[919,485],[880,506],[789,500],[757,478],[692,489],[648,459],[595,457]],26,rim,3,2,[578,348,413,166]);
  torus('pendant link',trim,543,470,8,32,6,1.34);
  const tag=torus('tag link',black,593,414,11,35,5);
  tag.scale.y=.62;tag.rotation.x=.86;tag.rotation.z=.14;
 }
 return group;
}
