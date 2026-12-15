// Front reference measurements drive the component layout. Lengths are
// in image units; create.mjs normalizes the assembled item once at the end.
export function customShape(T,p){
 const spec=p.custom;
 if(!spec?.style)return null;
 const n=p.n,group=new T.Group(),pi=Math.PI,tau=2*pi;
 const [ox,oy,w,h]=spec.box;
 const V=(x,y,z=0)=>new T.Vector3(x,-y,z);
 const mat=(color,roughness=.46,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const coat=(color,extra={})=>new T.MeshPhysicalMaterial({color,roughness:.215,clearcoat:.95,clearcoatRoughness:.08,...extra});
 const silver=mat('#d5cabb',.217,.82),gold=mat('#f3bc58',.24,.75);
 const add=(name,geo,m,x=0,y=0,z=0,paint=0)=>{
   const o=new T.Mesh(geo,m);o.name=name;o.position.set(x,-y,z);group.add(o);
   if(paint)o.userData.paint=paint;
   return o;
 };
 const ring=(name,x,y,z,r,d,m,a=0)=>{
   const o=add(name,new T.TorusGeometry(r,d,12,56),m,x,y,z);o.rotation.y=a;return o;
 };
 const tube=(name,coordinates,r,m,closed=false,segments=48)=>{
   const route=new T.CatmullRomCurve3(coordinates.map(v=>V(...v)),closed);
   return add(name,new T.TubeGeometry(route,segments,r,10,closed),m);
 };
 const sphere=(name,x,y,z,a,b,c,m)=>{const o=add(name,new T.SphereGeometry(1,32,22),m,x,y,z);o.scale.set(a,b,c);return o};
 const chassis=(name,x,y,z,sx,sy,sz,m)=>add(name,new T.BoxGeometry(sx,sy,sz),m,x,y,z);
 function outline(){
   const loop=[];
   for(let i=0;i<p.outline.length;i+=2)loop.push(new T.Vector2(ox+p.outline[i]*w/4095,-oy-p.outline[i+1]*h/4095));
   return new T.Shape(loop);
 }
 function profile(pts){
   const route=new T.CatmullRomCurve3(pts.map(v=>V(...v)),true);
   return new T.Shape(route.getPoints(pts.length*5).map(v=>new T.Vector2(v.x,v.y)));
 }
 function punch(shape,[x,y],r){
   const cut=new T.Path();cut.absarc(x,-y,r,0,tau,true);shape.holes.push(cut);
 }
 function slab(label,shape,m,z,depth,b=1.6){
   return add(label,new T.ExtrudeGeometry(shape,{depth,bevelSegments:3,bevelSize:b,bevelThickness:b,steps:1,curveSegments:30}),m,0,0,z);
 }
 function printed(label,shape,z,clr=0xffffff){
   const g=new T.ShapeGeometry(shape,30),a=g.attributes.position,u=g.attributes.uv;
   for(let i=0;i<a.count;i++)u.setXY(i,(a.getX(i)-ox)/w,1+(a.getY(i)+oy)/h);
   const m=coat(clr,{roughness:.41,clearcoat:.38,side:T.DoubleSide});
   return add(label,g,m,0,0,z,1);
 }
 function acrylic(shape,d,color,z=0,name='acrylic'){
   slab(name+' • cast edge',shape,coat(color,{transparent:true,opacity:.193,depthWrite:false,side:T.DoubleSide}),z-d*.5,d,1.5);
   printed(name+' • print',shape,z-d*.38);
 }
 function dcRing(x,y,z,r,d,yaw=0,tilt=0){
   const path=[];
   for(let i=0;i<=126;i++){
     const a=(1.86*i/126+.016)*tau;
     path.push([r*Math.cos(a),r*Math.sin(a),d*(1.83-3.66*i/126)]);
   }
   const o=tube('rolled steel split ring',path,d,silver,false,184);
   o.position.copy(V(x,y,z));o.rotation.set(0,yaw,tilt,'ZYX');
 }
 function snap(x,y,a,m,k=1){
   const offset=group.children.length;
   tube('enamel snap • open bow',[[30,-65,0],[30,-143,0],[21,-159,0],[0,-167,0],[-21,-159,0],[-30,-144,0],[-30,-117,0]],6.7,m);
   tube('enamel snap • spring bar',[[-30,-68,0],[-30,-117,0]],6.7,m);
   chassis('lock',0,-56,0,72,32,20,m);
   sphere('pivot surround',-24,-56,10,9,9,2.8,m);
   sphere('pivot',-24,-56,12,5,5,2.2,silver);
   add('swivel neck',new T.CylinderGeometry(14,15,21,28),m,0,-32);
   ring('swivel eye',0,0,0,35,5.3,m);
   const sub=new T.Group();sub.name='spring clasp';
   for(const o of group.children.slice(offset))sub.add(o);
   sub.position.copy(V(x,y));sub.rotation.z=a;sub.scale.setScalar(k);group.add(sub);
 }
 function polygonJewel(x,y,r,base,tag,z=0){
   const g=new T.SphereGeometry(r,18,13).toNonIndexed();g.computeVertexNormals();
   const m=coat(base,{roughness:.115,metalness:tag==='pearl'?.235:.09,transparent:true,opacity:tag==='pearl'?.96:.71,depthWrite:false});
   const bead=add(tag,g,m,x,y,z);
   bead.rotation.set((x%19)*.041,(y%19)*.051,0);
   sphere('polished glass • highlight',x-.34*r,y-.39*r,z+.86*r,r*.175,r*.097,r*.019,mat('#fffdfd',.08)).rotation.z=.5;
 }
 function flower(x,y,colour,centre){
   const c=new T.Color(colour),f=new T.Color(centre);
   for(let j=0;j<5;j++){
     const pos=[],ix=[],colors=[];
     for(let a=0;a<=25;a++)for(let b=0;b<=18;b++){
       const t=a/25,s=b/9-1;
       const width=34.5*Math.pow(Math.sin(pi*t),.431)*(t*.52+.61);
       pos.push(s*width+17*t*t,73*t,6+19*t+14*t*s-8*s*s*Math.sin(pi*t));
       const v=c.clone().lerp(f,Math.pow(1-t,2.5));
       colors.push(v.r,v.g,v.b);
       const i=19*a+b;
       if(a&&b)ix.push(i-20,i-19,i,i-20,i,i-1);
     }
     const g=new T.BufferGeometry();
     g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(ix);g.computeVertexNormals();
     const m=mat(0xffffff,.57);m.vertexColors=true;m.side=T.DoubleSide;
     add('plumeria • curled petal',g,m,x,y).rotation.z=j*tau/5-.18;
   }
   sphere('plumeria • throat',x,y,9,7.2,7.2,4,mat(centre,.52));
   sphere('plumeria • receptacle',x,y,0,24,24,8,mat(colour,.44));
 }
 function beads(){
   const sakura=n===2425;
   const i=n-2897;
   const tone=sakura?'#fa8cca':['#ff900d','#ffd700','#7ac5e9','#f5a4c8'][i];
   const enamel=coat(tone,{metalness:.23});
   const shape=outline(),[px,py]=spec.pin;
   punch(shape,spec.pin,10.2);
   acrylic(shape,20,p.second);
   ring('lower enamel jump ring',px,py-18,0,24,4.8,enamel,1.3);
   if(sakura){
     snap(485,668,.91,enamel,.96);
     ring('split connector',507,637,0,18,3.6,enamel);
     tube('wire crimp',[[512,620],[527,594],[534,576]],2,silver);
     const pts=[[534,533,11],[524,502,22],[516,471,10],[501,438,28],[490,405,10],[484,375,22],[481,345,10],[485,322,16],[483,293,10],[501,270,22],[511,238,10],[537,214,28],[564,198,10],[597,190,22],[628,185,10],[655,188,16],[681,192,10],[698,199,10],[723,211,16],[746,225,10],[757,257,22],[777,283,10],[780,320,28],[786,355,10],[772,386,22],[759,412,10],[744,434,16],[731,454,10],[707,476,22],[680,493,10],[644,502,28],[609,507,10],[582,521,22],[553,530,10]];
     tube('elastic bracelet',pts.map(([a,b])=>[a,b,0]),2.45,mat('#efe2df'),true,190);
     for(const [a,b,r] of [...pts,[540,565,28]])polygonJewel(a,b,r,r===16?'#c8c9f0':r===28?'#fab3dd':'#fff8ee',r===16||r===28?'glass':'pearl');
     for(const [a,b,ang] of [[459,303,1.31],[694,173,-.51],[685,521,-2.51]]){
       const petal=profile([[-5,-8],[-29,-35],[-38,-75],[-27,-104],[-16,-114],[0,-104],[15,-114],[28,-105],[37,-72],[29,-35],[5,-8]]);
       const o=slab('cherry petal • rose resin',petal,coat('#f8bedd',{transparent:true,opacity:.69,side:T.DoubleSide}),-4,8,1.9);
       o.position.copy(V(a,b,3));o.rotation.z=ang;
       const q=ring('petal link',a+11*Math.sin(ang),b+11*Math.cos(ang),0,18,2.7,enamel,1.21);
       q.rotation.order='ZYX';q.rotation.z=ang;
     }
     return;
   }
   const shift=[0,-30,7,0][i],y=257+shift;
   snap(552,y,0,enamel);
   ring('swivel • bottom',550,y+45,0,19,3.5,enamel,-.47);
   ring('bead wire eye',549,y+88,0,15,2.8,silver,1.11);
   tube('wire eye • fastening pin',[[550,y+56,0],[550,y+78,4],[549,y+99,0],[549,y+113,0]],2.15,silver);
   const fx=[697,678,683,697][i],fy=[335,316,347,335][i];
   ring('flower link',592,y+22,4,21,3.5,enamel,-.4);
   tube('flower attachment',[[607,y+29,1],[624,y+44,3],[fx-37,fy-15,2],[fx,fy,1]],3.4,silver);
   flower(fx,fy,['#ffb500','#fffdf6','#b9dafa','#ff698d'][i],['#fb3600','#ffb400','#007ac5','#ec1038'][i]);
   const cy=y+132,sy=(py-34-cy)/356;
   const light=['#ffc145','#ffd864','#ace1fb','#ffc3da'][i],heavy=['#ff9f06','#ffbd00','#23bdf9','#ff3196'][i];
   const path=[];
   for(const side of [-1,1]){
     const segment=[];
     for(const [j,[dx,dy,r]] of [[19,40,18],[34,73,18],[52,106,18],[73,141,25],[85,182,18],[86,219,18],[84,255,18],[71,296,25],[54,333,18],[21,355,18]].entries()){
       const x=549+dx*side,Y=cy+dy*sy;
       segment.push([x,Y,0]);
       polygonJewel(x,Y,r,r>20?heavy:[1,5,9].includes(j)?'#f5e8ec':light,'glass');
     }
     path.push(...(side===1?segment.reverse():segment));
   }
   tube('bead wire',[[549,cy,0],...path],2.8,mat('#e0dad2'),true,120);
   polygonJewel(549,cy,25,heavy,'glass');
 }
 function twins(){
   const i=n-3060;
   const heart=profile([[500,131],[441,94],[370,76],[288,89],[234,132],[207,198],[213,269],[250,342],[342,440],[455,528],[499,544],[548,520],[675,426],[758,331],[795,247],[789,176],[744,109],[665,77],[586,83],[536,104]]);
   const backing=['#b6d8a1','#c7bde6','#afdef0','#f6a9ca'][i];
   slab('heart • wall holder',heart,mat(backing,.42),-27,24,2.4);
   printed('heart • striped name plate',heart,-.45);
   const templates=[
    [[[266,270],[281,259],[316,234],[369,223],[444,245],[468,283],[479,354],[464,413],[429,446],[401,489],[389,504],[378,530],[348,530],[319,489],[273,424],[247,352]],
     [[526,269],[553,254],[573,226],[634,236],[716,224],[740,255],[768,280],[773,368],[744,404],[707,442],[681,492],[662,511],[659,532],[620,531],[600,492],[551,455],[524,397],[508,341]]],
    [[[217,321],[232,298],[231,244],[269,201],[327,211],[400,188],[476,224],[505,305],[494,390],[456,435],[420,454],[395,486],[368,511],[362,539],[325,539],[308,503],[246,438],[213,387]],
     [[535,292],[527,247],[543,212],[586,201],[633,235],[690,202],[743,228],[736,293],[748,344],[730,413],[694,462],[685,497],[663,515],[654,542],[620,541],[598,506],[550,449],[522,365]]],
    [[[284,273],[310,228],[362,247],[410,226],[447,275],[478,327],[469,389],[462,431],[422,478],[393,516],[388,541],[353,541],[335,511],[313,473],[274,465],[269,409],[247,335]],
     [[525,309],[558,248],[629,211],[700,235],[747,291],[742,375],[749,429],[752,457],[697,477],[667,516],[657,540],[622,541],[595,494],[537,462],[518,439],[536,400],[507,352]]],
    [[[282,269],[315,236],[361,244],[412,237],[441,264],[474,321],[466,402],[459,431],[414,476],[392,507],[382,538],[348,538],[324,502],[277,441],[263,401],[247,345]],
     [[538,273],[582,241],[600,181],[627,167],[657,174],[679,241],[716,271],[742,333],[731,409],[700,448],[677,491],[656,510],[649,537],[612,537],[590,503],[550,444],[523,408],[511,344]]]
   ];
   for(const [side,[x,y]] of spec.pins.entries()){
     const token=profile(templates[i][side]);
     punch(token,[x,y],10.4);
     acrylic(token,19,'#dce6f4',14,side?'right magnetic token':'left magnetic token');
     const link=ring('jump ring • lower edge',x,y+24,14,26,4.7,silver,1.39);
     for(let j=0;j<4;j++){
       const oval=ring('oval chain link',x,y+64+34*j,14,19.4,4.7,silver,j%2?.99:-.72);
       oval.scale.set(.85,1.21,1);
     }
     ring('terminal link',x,y+209,14,25.3,4.45,silver,.36);
     dcRing(x,y+312,14,89,4.9,side?.117:-.12,.093);
   }
 }
 function frame(){
   const i=n-6470,body=outline(),color=['#c69bd5','#ffd841','#8bd0ea','#ff98b0'][i];
   for(const pin of spec.pins)punch(body,pin,13);
   acrylic(body,37,color);
   const [x,t,bottom]=spec.bridge;
   tube('folded carabiner gate',[[x+4,bottom+21,-8],[x+12,bottom,-25],[x+13,t+22,-31],[x,t,-11],[x-3,t,24],[x-6,bottom,26],[x-5,bottom+16,16]],6.4,silver);
   for(const [j,[a,b]] of spec.pins.entries()){
      dcRing(a+(j?8:-8),b+91,0,93,5.1,[[1.38,1.44],[1.52,1.51],[1.21,1.45],[1.32,1.26]][i][j],j?-.069:.084);
      ring('reinforced grommet',a,b,17,14.6,2.65,silver);
   }
 }
 if(spec.style==='frame')frame();
 else if(spec.style==='double')twins();
 else if(spec.style==='tail')tail();
 else if(spec.style==='flower'||spec.style==='sakura')beads();
 else return null;
 return group;
 function tail(){
   const i=n-5883,[ax,ay]=spec.head;
   const [x,y,u,v]=spec.tail;
   const tint=['#89934b','#c8d8e5','#f5efed','#4388b8','#eae7eb'][i];
   const m=mat('#f6f5f6',.967);
   const warm=mat(n===5885?'#efc8ae':'#eae6ea',.97);
   function velvet(name,cx,cy,z,rx,ry,rz,reverse=warm){
     for(const sign of [-1,1]){
       const geo=new T.SphereGeometry(1,60,42,sign===1?0:pi,pi);
       const attr=geo.attributes.position,uv=geo.attributes.uv;
       for(let j=0;j<attr.count;j++){
         const dx=attr.getX(j)*rx,dy=attr.getY(j)*ry;
         attr.setXYZ(j,dx,dy,attr.getZ(j)*rz);
         uv.setXY(j,(cx+dx-ox)/w,1-(cy-dy-oy)/h);
       }
       geo.computeVertexNormals();
       add(name,geo,sign===1?m:reverse,cx,cy,z,sign===1?1:0);
     }
   }
   const body=[
     [[318,862,0,144,102,104],[220,778,-15,31,22,28],[415,778,-15,31,22,28],[183,871,0,29,51,32],[455,870,0,29,51,32]],
     [[319,903,0,166,108,117],[211,813,-14,34,42,29],[434,813,-14,34,42,29]],
     [[351,897,0,153,131,123],[319,715,-6,25,72,24],[378,715,-6,25,72,24]],
     [[335,917,0,151,124,122],[258,805,-10,36,46,31],[416,804,-10,36,46,31]],
     [[469,827,0,153,127,121],[379,705,-6,25,25,29],[557,704,-6,25,25,29]]
   ][i];
   for(const [j,args] of body.entries())velvet(j?'ear or tuft':'stuffed face',...args);
   if(!i)sphere('ochre horn',319,796,75,16,20,13,mat('#e0993c',.88));
   const guides=[
     [[349,611,3],[399,555,94],[473,382,118],[605,266,125],[797,225,94],[970,176,51],[1033,137,1]],
     [[276,640,3],[367,569,174],[510,457,266],[667,337,253],[808,223,166],[881,152,5]],
     [[264,505,2],[383,485,273],[585,463,370],[810,448,320],[933,438,179],[986,421,1]],
     [[303,685,2],[395,579,146],[535,432,216],[729,292,252],[912,185,153],[999,119,4]],
     [[433,471,3],[503,445,173],[640,398,248],[802,349,200],[917,308,4]]
   ][i];
   const curve=new T.CatmullRomCurve3(guides.map(([a,b,c])=>new T.Vector3(a,b,c)),false,'catmullrom',.49);
   let seed=222+n;
   function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
   const pos=[],uv=[],ix=[],fib=[],col=[],tintColor=new T.Color(tint);
   for(let j=0;j<=88;j++){
     const t=j/88,pt=curve.getPoint(t),a=curve.getTangent(t),r=Math.max(1,pt.z);
     const dl=Math.hypot(a.x,a.y);
     for(let l=0;l<=68;l++){
       const angle=l/68*tau,off=r*Math.cos(angle)*(1+(i?rand()-.5:0)*.02);
       const xx=pt.x-off*a.y/dl,yy=pt.y+off*a.x/dl,z=-52+r*Math.sin(angle)*(i===0?.77:.917);
       pos.push(xx,-yy,z);
       const tx=i===0?xx:i===2?650+(xx-650)*.49:pt.x+(xx-pt.x)*.638;
       const ty=i===0?yy:i===2?393+(yy-393)*.63:pt.y+(yy-pt.y)*.638;
       uv.push(Math.min(.99,Math.max(.01,(tx-x)/(u-x))),1-Math.min(.99,Math.max(.01,(ty-y)/(v-y))));
       const k=j*69+l;
       if(j&&l)ix.push(k-70,k-1,k-69,k-69,k-1,k);
       if(i&&t>.04&&t<.99){
         for(let g=0;g<2;g++){
           const f=4+14*rand(),s=.7+.65*rand(),d=13+28*rand();
           const x0=xx+rand()*11-5.5,y0=yy+rand()*11-5.5;
           fib.push(x0-s,-y0,z-1.4,x0+s,-y0,z+1.4,
             x0+a.x*d-Math.cos(angle)*a.y*f,-y0-a.y*d-Math.cos(angle)*a.x*f,z+Math.sin(angle)*f);
           const shade=.76+.38*rand();
           for(const d of [shade,shade,1.08*shade])col.push(tintColor.r*d,tintColor.g*d,tintColor.b*d);
         }
       }
     }
   }
   const bodyGeo=new T.BufferGeometry();bodyGeo.setAttribute('position',new T.Float32BufferAttribute(pos,3));bodyGeo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   bodyGeo.setIndex(ix);bodyGeo.computeVertexNormals();m.side=T.DoubleSide;
   add('curved plush tail • panel',bodyGeo,m.clone(),0,0,0,2);
   if(fib.length){
     const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(fib,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
     const fuzz=mat('#ffffff',.99);fuzz.vertexColors=true;fuzz.side=T.DoubleSide;
     add('brushed fur • tapered fibres',g,fuzz);
   }
   const [gx,gy]=[[157,493],[205,571],[219,491],[169,530],[314,400]][i];
   const [jx,jy]=[[311,626],[340,703],[316,596],[350,687],[475,544]][i];
   const [bx,by]=guides[0];
   tube('tail attachment • webbing',[[bx,by,-52],[jx,jy,-12],[jx,jy,0]],8,warm);
   const pinX=n===5885?347:ax;
   const pinY=n===5885?712:ay;
   tube('head attachment • grosgrain',[[pinX,pinY+17,0],[pinX,pinY-16,0],[pinX,pinY-28,0]],9,warm);
   function links(x0,y0,x1,y1){
     const d=Math.hypot(x1-x0,y1-y0),count=Math.max(2,Math.round(d/21));
     for(let q=0;q<count;q++){
       const s=(q+.5)/count,o=ring('gold oval connector',x0+s*(x1-x0),y0+s*(y1-y0),0,11,3.4,gold);
       o.rotation.order='ZYX';o.rotation.z=Math.atan2(x1-x0,y1-y0);o.rotation.y=q%2?.92:-.48;o.scale.y=1.46;
     }
   }
   links(gx,gy,jx,jy);links(jx,jy,pinX,pinY-25);
   ring('tail • swivel eye',jx,jy,0,14,3.4,gold,.65);
   const start=group.children.length;
   ring('snap hook • eye',0,0,0,25,4.8,gold);
   chassis('swivel',0,-24,0,46,14,14,gold);
   tube('trigger hook',[[12,-28,0],[15,-75,0],[19,-103,0],[0,-129,0],[-26,-116,0],[-27,-83,0],[-14,-42,0]],5,gold);
   chassis('snap gate',0,-55,0,29,42,14,gold);
   tube('thumb release',[[9,-61,0],[24,-69,0],[33,-70,0]],6,gold);
   sphere('pivot',0,-52,10,8,8,3,gold);
   const hook=new T.Group();
   for(const o of group.children.slice(start))hook.add(o);
   hook.position.copy(V(gx,gy));hook.rotation.z=.81;group.add(hook);
 }
}
