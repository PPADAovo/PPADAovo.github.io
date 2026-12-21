export function details(T,g,p,w,h) {
 const n=p.n,pi=Math.PI;
 const surface=(color,metalness=.05,roughness=.56)=>new T.MeshStandardMaterial({color,metalness,roughness});
 const add=(name,geo,material,x=0,y=0,z=0)=>{
  const o=new T.Mesh(geo,material);o.name=name;o.position.set(x,y,z);g.add(o);return o
 };
 const tube=(name,coords,r,m)=>{
  const curve=new T.CatmullRomCurve3(coords.map(x=>new T.Vector3(...x)));
  return add(name,new T.TubeGeometry(curve,Math.max(20,coords.length*3),r,9),m)
 };
 const sphere=(name,m,r,x,y,z)=>add(name,new T.SphereGeometry(r,18,14),m,x,y,z);
 const dark=surface('#262331',.06,.8),chrome=surface('#dadde0',.85,.27),gold=surface('#eac677',.77,.23);
 const ballType=p.gear?.type==='ball',height=Math.max(w,h),scale=Math.min(w,h);
 const pinX=(p.spot[0]-.5)*w,pinY=(.5-p.spot[1])*h;
 const tag=p.detail;
 if(n>=1424&&n<=1426){
  const mint=surface('#bad578',.04,.52),vine=[];
  for(let i=0;i<=24;i++){
   const t=i/24,x=pinX-.06-.72*Math.sqrt(t),y=pinY+.217-.93*t;
   vine.push([x,y,.147]);
   if(i%4===1){const leaf=sphere('vine • bead',mint,.055,x+.04,y,.144);leaf.scale.set(.73,1.38,.6);leaf.rotation.z=.51}
  }
  tube('embroidered vine',vine,.017,mint);
  const heart=new T.Shape();heart.moveTo(0,-.108);heart.bezierCurveTo(-.254,.098,-.092,.162,0,.069);heart.bezierCurveTo(.092,.162,.254,.098,0,-.108);
  add('cocoa heart pendant',new T.ExtrudeGeometry(heart,{depth:.025,bevelSegments:3,bevelSize:.01,bevelThickness:.01}),surface('#986349'),pinX-.78,pinY-.79,.14)
 }
 if(n>=1500&&n<=1507){
  const outline=new T.Shape();
  for(let i=0;i<10;i++){
   const a=i*pi/5,r=i%2?.212:.342;
   outline[i===0?'moveTo':'lineTo'](-r*Math.sin(a),r*Math.cos(a));
  }
  outline.closePath();
  const charm=add('lemon star • moulded acrylic',new T.ExtrudeGeometry(outline,{depth:.05,bevelSize:.038,bevelThickness:.014,bevelSegments:5}),surface('#f9e44e',.11,.32),pinX-.504,pinY+.243,.04);
  charm.rotation.z=.33;
  add('small swivel',new T.TorusGeometry(.092,.015,9,32),chrome,pinX-.149,pinY+.182,0);
 }
 if(tag){
  const {poly,at,ratio}=tag;
  const x=at[0]*height,y=.5*h-height*at[1],ww=height*at[2]*Math.min(1,ratio),hh=ww/ratio;
  const rim=[];
  for(let i=0;i<poly.length;i+=2)rim.push(new T.Vector2((poly[i]/4095-.5)*ww,(.5-poly[i+1]/4095)*hh));
  const shape=new T.Shape(rim);
  const base=n>=8141&&n<=8144;
  const z=tag.towel?-.505:base?0:p.soft?.097:.068;
  const m=surface(n===7984?'#4474c8':n>=1550&&n<=1557?'#aa7847':'#e0d7d2',.18,.36);
  const obj=add('secondary charm • polished edge',new T.ExtrudeGeometry(shape,{depth:.027,bevelThickness:.005,bevelSize:.004,bevelSegments:2}),m,x,y,z);
  const face=new T.ShapeGeometry(shape),uv=face.getAttribute('uv');
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/ww+.5,uv.getY(i)/hh+.5);
  const ink=surface('#ffffff',.04,.4);ink.side=T.DoubleSide;
  const print=add('charm • separate artwork',face,ink,x,y,z+.033);print.userData.paint=2;
  if(base){
   obj.rotation.x=print.rotation.x=-pi/2;
   obj.position.y=-h*.501;print.position.y=obj.position.y+.034;print.position.z=0;
  }else if(at[1]<.23){
   const v=new T.Vector3(pinX,pinY+.023,0),d=new T.Vector3(x,y,z);
   const c=d.clone().sub(v).normalize();
   const end=d.clone().addScaledVector(c,-Math.min(ww,hh)*.365);
   const start=new T.Vector3(pinX+(x>pinX?.052:-.052),pinY+Math.min(.29,Math.max(0,y-pinY)),0);
   const mid=start.clone().lerp(end,.5);mid.z+=.02;
   const alloy=ballType?surface(p.gear.tint,.65,.23):chrome;
   tube('charm connector',[start.toArray(),mid.toArray(),end.toArray()],.011,alloy);
   add('small loop',new T.TorusGeometry(.035,.009,8,24),alloy,end.x,end.y,end.z);
  }
 }
 if(n>=4983&&n<=4991){
  const coords=[];
  for(let i=0;i<p.outline.length;i+=2)coords.push([p.outline[i]/4095,p.outline[i+1]/4095]);
  const u=Math.min(...coords.filter(a=>a[1]>.57).map(a=>a[0]),.35);
  const x=(u-.46)*w;
  tube('carabiner stainless gate',[[x,-.385*h,0],[x+.012,-.239*h,0],[x+.028,-.055*h,0]],.018,chrome);
  sphere('retaining pin',chrome,.029,x,-.385*h,.01);
 }
 if(n===4895)tube('gate wire',[[-.436*w,-.245*h,0],[-.342*w,-.28*h,0],[-.237*w,-.316*h,0]],.008,chrome);
 if(n===515||n>=6184&&n<=6185||n===3133||n===3134){
  const ant=n===3133||n===3134;
  if(n!==515)for(const s of [-1,1]){
   const x=(ant?0:-.182)*w+s*w*.071,r=ant?.032:.019;
   const tip=[x+(ant?.116:.02)*s*w,.5*h+(ant?.004:.084)*h,.099];
   tube('fabric antenna',[[x,.391*h,.068],[x+.061*s*w,.565*h,.091],tip],r,dark);
   sphere('antenna tuft',surface(ant?'#e7e7ee':'#ffcd38',.03,.85),ant?.049:.069,...tip)
  }
 }
 if(n===5683)for(let side of [-1,1])for(let i=0;i<3;i++){
  const y=(.115-.217*i)*h,x=(.465-i*.037)*w*side;
  const pt=[x*1.37,y-.063,.025];
  tube('stuffed insect leg',[[x*.811,y+.03,0],[x*1.13,y-.079,.023],pt],.031,dark);
  for(const j of [-1,0,1])tube('finger',[pt,[pt[0]+.029*side,pt[1]+j*.032,.029],[pt[0]+.071*side,pt[1]+j*.041,.026]],.017,dark);
 }
 if(n>=1500&&n<=1507){
  const pts=[];
  for(let i=0;i<=56;i++){
   const a=pi*2*i/56;const v=[pinX+.48*(1-Math.cos(a)),pinY+.183+.299*Math.sin(a),Math.sin(a*2)*.034];pts.push(v);
   if(i%2===0)sphere('bracelet bead',i%6===0?gold:surface(i%4?'#9adfec':'#f5ede0'),.041,...v)
  }
  tube('bead cord',pts,.009,chrome);
 }
 if(n===1345||n>=3362&&n<=3365){
  const mat=surface(n===1345?'#efb8c7':p.gear.tint,.04,.6);
  for(const side of [-1,1]){
   let v=sphere('satin bow',mat,.244,side*w*.19,pinY+.32,.066);v.scale.set(w*.74,.55,.22);
   const tail=add('folded end',new T.BoxGeometry(.342,.15,.029),mat,side*w*.277,pinY+.189,.037);tail.rotation.z=-side*.47
  }
  sphere('bow knot',n===1345?gold:mat,.106,0,pinY+.32,.118)
 }
 if(n===8760){
  for(let i=0;i<16;i++)sphere('braided cord',dark,.064-i*.0009,w*(.213+.046*i),h*(.22-.011*i),.19+Math.sin(i*pi*.5)*.021)
 }

 if(n===10296)tube('pennant pole',[[w*.306,-h*.369,.073],[w*.476,-h*.194,.068],[w*.626,-h*.049,.067]],.026,gold);
 if(n>=3068&&n<=3070){
  const coords=[[.27*w,-.33*h,0],[.48*w,-.415*h,.052],[.73*w,-.451*h,.105]];
  for(let i=0;i<53;i++){const a=pi*6*i/52;coords.push([w*.803+.278*Math.cos(a),-.5*h+.063*Math.sin(a*2),.035+.033*Math.sin(a)])}
  coords.push([.57*w,-.516*h,.036],[.405*w,-.566*h,.083]);tube('USB cable',coords,.013,surface('#9aa7a9'));
  add('plug',new T.BoxGeometry(.18,.096,.052),chrome,.37*w,-.566*h,.083)
 }
 if(n>=6295&&n<=6297){
  const s=n===6296?-1:1;
  if(n===6295||n===6296){
   const m=surface('#c3b8ca',.018,.93),cx=n===6296?-.682:.673,cy=n===6296?-.004:-.151;
   tube('velvet accessory',[[.403*s*w,-.205*h,.08],[cx*w,cy*h,.083]],.029,m);
   for(let k=0;k<4;k++)sphere('flower petal',m,.054,(cx+.068*Math.cos(k*pi/2))*w,(cy+.046*Math.sin(k*pi/2))*h,.084);
   sphere('flower centre',surface('#9481a8'),.058,cx*w,cy*h,.11);
   tube('velvet cord',(n===6296?[[cx,cy],[-.79,.211],[-1.017,.309],[-1.168,.187],[-1.1,.037],[-.867,-.162],[-.944,-.292],[-1.131,-.327]]:[[cx,cy],[.833,-.048],[.776,.053],[.48,.218],[.372,.346],[.426,.421],[.532,.42]]).map(([x,y])=>[x*w,y*h,.074]),.018,m);
   return
  }
  if(n===6297){
   const v=surface('#c9c2ce',.015,.85);
   tube('wand handle',[[.414*w,-.187*h,.075],[.6*w,-.21*h,.068],[.797*w,-.239*h,.069]],.028,v);
   sphere('flower • center',surface('#88719c'),.073,.79*w,-.24*h,.069);
   for(let i=0;i<4;i++)sphere('flower • petal',v,.057,(.794+.061*Math.cos(i*pi/2))*w,(-.241+.05*Math.sin(i*pi/2))*h,.045);
   tube('velvet ribbon',[[.79*w,-.237*h,.066],[1.02*w,-.293*h,.064],[1.11*w,-.236*h,.053],[.981*w,-.133*h,.04],[.68*w,-.016*h,.026],[.612*w,.124*h,.029],[.644*w,.213*h,.05]],.019,v);
   sphere('soft loop tip',v,.045,.644*w,.213*h,.05).scale.y=1.55;
   return;
  }
  tube('ribbon',[[s*.28*w,-.251*h,.092],[s*.502*w,-.19*h,.137],[s*.807*w,-.028*h,.11],[s*.609*w,.302*h,.074],[s*.777*w,.401*h,.094]],.021,surface('#bfb3c5'));
  sphere('fabric ribbon knot',surface('#a491bc'),.067,s*.553*w,-.172*h,.122)
 }
 if(n===4309) {
  const col=surface('#e7769e');
  tube('pendant cord',[[0,-h*.462,0],[.001,-h*.608,.041],[0,-h*.926,.04]],.054,col);
  sphere('flower drop',col,.208,0,-h*.99,.034);
 }
 if(n>=7739&&n<=7744){
  const mat=surface(p.second,0,.97);
  const panel=add('terry towel • separate panel',new T.BoxGeometry(2.54,2.54,.034),mat,.724,0,-.55);
  for(let i=0;i<4;i++){
   const e=add('folded hem',new T.CylinderGeometry(.017,.017,2.53,10),mat,.724+(i===0?-1.26:i===1?1.26:0),i===2?1.26:i===3?-1.26:0,-.528);
   if(i>1)e.rotation.z=pi/2
  }
 }
}
