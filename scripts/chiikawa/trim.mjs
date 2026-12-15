import * as T from 'three';
const pi=Math.PI;
function mesh(g,name,geo,mat,x=0,y=0,z=0){
 const m=new T.Mesh(geo,mat);m.name=name;m.position.set(x,y,z);g.add(m);return m
}
function finish(c,metalness=.08,roughness=.31){
 return new T.MeshStandardMaterial({color:c,metalness,roughness});
}
function round(g,mat,x,y,z,r,t,name='jump ring'){
 return mesh(g,name,new T.TorusGeometry(r,t,10,48),mat,x,y,z);
}
function pipe(g,mat,pts,thickness,name,closed=false){
 const line=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),closed);
 return mesh(g,name,new T.TubeGeometry(line,Math.max(44,pts.length*7),thickness,10,closed),mat);
}
function bead(g,mat,r,x,y,z){
 return mesh(g,'bead',new T.SphereGeometry(r,20,14),mat,x,y,z)
}
function clasp(type,g,chrome,tint){
 const opaque=finish(tint,.25,.26);
 if(type==='strap'){
  const line=finish(tint,0,.79);
  pipe(g,line,[[0,.15,0],[-.052,.29,.015],[-.104,1.12,0],[-.082,1.33,0],[0,1.38,0],[.082,1.33,.008],[.104,1.12,0],[.052,.29,-.015]],.022,'waxed lanyard',true);
  mesh(g,'crimp',new T.CylinderGeometry(.053,.042,.125,30),chrome,0,.212,0);
 }else if(type==='star'){
  const path=[];
  for(let i=0;i<10;i++){
   const a=i*pi/5,r=i%2?.258:.413;
   path.push([Math.sin(a)*r,.973+Math.cos(a)*r,0]);
  }
  pipe(g,chrome,path,.046,'five point spring gate',true);
  round(g,chrome,0,.458,0,.134,.036);
  mesh(g,'pivot',new T.CylinderGeometry(.08,.083,.119,18),chrome,0,.616,0)
 }else if(type==='loop'){
  const band=mesh(g,'folded cloth tab',new T.BoxGeometry(.222,.806,.092),opaque,0,.38,0);
  band.rotation.z=-.03;
  round(g,chrome,0,.881,0,.143,.026);
  pipe(g,chrome,[[.03,.892,.013],[-.075,1.089,0],[-.128,1.273,0],[.027,1.36,0],[.102,1.251,0],[.028,.948,.013]],.026,'suspension clip',true);
 }else{
  const drop=type==='drop';
  const pts=drop?[[0,.277,0],[-.057,.556,0],[-.235,.889,0],[-.233,1.187,.01],[0,1.33,0],[.233,1.187,0],[.235,.889,0],[.057,.556,0]]:[[0,.472,0],[-.195,.54,0],[-.205,.86,0],[-.193,1.236,0],[0,1.344,0],[.193,1.236,0],[.205,.86,0],[.192,.54,0]];
  pipe(g,opaque,pts,drop?.049:.058,'resin snap hook',true);
  mesh(g,'rotating collar',new T.CylinderGeometry(.121,.113,.093,30),opaque,0,drop?.368:.539,0);
  round(g,opaque,0,drop?.207:.289,0,drop?.129:.158,.035);
  const pivot=bead(g,chrome,.045,.088,drop?.566:.56,.035);pivot.scale.z=.38;
 }
}
export function molded(g,p,chrome){
 const type=p.gear?.type;
 if(!['strap','star','loop','clip','drop'].includes(type))return false;
 clasp(type,g,chrome,p.gear.tint);
 if(type==='star'||type==='clip'||type==='strap')round(g,chrome,0,.155,0,.154,.024).rotation.y=1.35;
 return true
}
function dental(group,n){
 const l=new T.Group();l.name='toothbrush charm';group.add(l);
 l.position.set(.216,.796,.082);l.rotation.z=.789;
 const grip=finish([102,103,104,106,202,203,204,206].includes(n)?'#f7b4ba':'#72b8d9',.04,.28),
 edge=finish('#483842',.09,.42),tooth=finish('#f8f6eb',.04,.65);
 if(n%100===1){
  const shell=new T.Shape();
  shell.moveTo(-.04,.044);shell.quadraticCurveTo(-.23,-.046,-.215,-.306);
  shell.quadraticCurveTo(-.187,-.705,.004,-.789);shell.lineTo(.049,-.65);
  shell.quadraticCurveTo(-.144,-.267,.023,-.076);shell.closePath();
  mesh(l,'floss pick',new T.ExtrudeGeometry(shell,{depth:.037,bevelSize:.009,bevelThickness:.004}),grip);
  pipe(l,edge,[[-.03,0,0],[.016,-.32,0],[.04,-.68,0]],.008,'floss');
  return
 }
 for(const [m,z,rad] of [[edge,.005,.046],[grip,.031,.035]]){
  pipe(l,m,[[0,-.061,z],[0,-.53,z],[0,-.892,z]],rad,'brush handle');
  bead(l,m,rad,0,-.892,z);
 }
 mesh(l,'brush head',new T.BoxGeometry(.132,.247,.044),edge,-.093,-.18,-.005);
 for(let i=0;i<7;i++)mesh(l,'bristles',new T.BoxGeometry(.097,.021,.055),tooth,-.096,-.083-i*.032,.019);
 round(l,edge,0,-.019,0,.033,.01);
 round(l,finish('#bdaf81',.83,.2),-.012,.008,0,.047,.011).rotation.y=1.05
}
export function pendant(g,p){
 const n=p.n;
 if((n>=101&&n<=109)||(n>=201&&n<=209))dental(g,n);
 const tag=(n>=5455&&n<=5463)||(n>=5499&&n<=5501)||(n>=6806&&n<=6813)||(n>=2228&&n<=2235);
 if(tag){
  const flag=n>=6806,nameplate=n>=2228&&n<=2235;
  const c=finish(flag?'#ed3148':nameplate?'#f098ce':n>=5499?'#ebcb58':'#c68d76',.03,.6);
  const l=new T.Group();g.add(l);l.position.set(nameplate?-.18:.13,.817,.055);l.rotation.z=flag?.44:nameplate?-.53:.77;
  mesh(l,'woven tag',new T.BoxGeometry(nameplate?.31:.58,nameplate?.49:.255,.026),c,.278,0,0);
  round(l,finish('#d3b279',.76,.19),.036,0,.006,.038,.009);
  if(flag)for(const dy of [-.09,.09])mesh(l,'edging',new T.BoxGeometry(.46,.016,.012),finish('#fff2db'),.314,dy,.014)
 }
 if(n===9096){
  const disc=mesh(g,'round rose tag',new T.CylinderGeometry(.2,.2,.039,40),finish('#ed9fc3'),.22,.62,.092);
  disc.rotation.x=pi/2
 }
 if((n>=651&&n<=658)||(n>=506&&n<=510)||(n>=2430&&n<=2432)){
  const chain=finish('#c69833',.76,.22),disc=finish(n>=651&&n<=658?'#25404d':'#393544');
  round(g,chain,.19,1.061,.03,.073,.014);
  const medal=mesh(g,'secondary tag',new T.CylinderGeometry(.212,.212,.04,54),disc,.398,.88,.018);
  medal.rotation.x=pi/2;round(g,finish('#c2cac4'),.398,.88,.041,.179,.009,'tag border');
  round(g,chain,.398,.88,.044,.083,.012,'tag medallion');
 }
 if((n>=7230&&n<=7238)||(n>=6338&&n<=6338)){
  const shape=new T.Shape();shape.moveTo(0,-.14);shape.bezierCurveTo(-.38,.12,-.12,.27,0,.106);shape.bezierCurveTo(.12,.27,.38,.12,0,-.14);
  const obj=mesh(g,'heart charm',new T.ExtrudeGeometry(shape,{depth:.029,bevelThickness:.009,bevelSize:.007}),finish('#f5a6bd'),.284,.87,.071);
  obj.rotation.z=-.43;round(g,finish('#deccc4',.8),.173,1,.064,.07,.013)
 }
}
export function garment(g,p,w,h){
 const n=p.n;
 if(n===6170||n===6172||n===6173){
  const mat=finish(n===6170?'#b7dbea':n===6172?'#82afcf':'#fffaf1',.01,.97);
  if(n===6172){
   pipe(g,mat,[[.05*w,-.359*h,-.11*w],[.195*w,-.37*h,-.177*w],[.249*w,-.245*h,-.168*w]],.053*w,'plush tail');
   bead(g,mat,.053*w,.249*w,-.245*h,-.168*w)
  }else{
   const tail=bead(g,mat,1,0,n===6170?-.164*h:-.343*h,n===6170?-.21*w:-.178*w);
   tail.name='plush tail';
   if(n===6170){tail.scale.set(.247*w,.274*h,.16*w);tail.rotation.z=.26}
   else tail.scale.setScalar(.083*w)
  }
 }
}
