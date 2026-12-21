import * as T from 'three';
// Planes and solids share one projected UV atlas. Parts keep independent
// transforms and closed bevels so the display also works from the side.
export function tracing(p){
 if(!p.match)return null;
 const {type,plate,ring,clasp,chain,size,cx,top,gate}=p.match;
 const g=new T.Group();g.name='Individually traced parts';
 const mat=(color,metalness=.1,roughness=.46)=>new T.MeshStandardMaterial({color,metalness,roughness});
 const gold=mat('#f4cc74',.76,.27),silver=mat('#dcdbd7',.79,.25),blue=mat(p.gear?.tint||'#c4ecff',.58,.27);
 const add=(label,geo,m,x=0,y=0,z=0)=>{
  const o=new T.Mesh(geo,m);o.name=label;o.position.set(x,-y,z);g.add(o);return o
 };
 function oval(label,x,y,z,rx,ry,r,m,rot=0,tilt=0){
  const path=new T.CatmullRomCurve3(Array.from({length:28},(_,i)=>new T.Vector3(rx*Math.cos(i*Math.PI/14),ry*Math.sin(i*Math.PI/14),0)),true);
  const o=add(label,new T.TubeGeometry(path,64,r,8,true),m,x,y,z);o.rotation.order='ZYX';o.rotation.z=-rot;o.rotation.y=tilt;return o
 }
 function strand(label,m,pts,r){
  const path=new T.CatmullRomCurve3(pts.map(([x,y,z=0])=>new T.Vector3(x,-y,z)));
  add(label,new T.TubeGeometry(path,Math.max(20,pts.length*7),r,12),m);
  return path;
 }
 const ballGeo=new T.SphereGeometry(1,20,12);
 const dot=(label,m,x,y,z,rx,ry=rx,rz=rx)=>{const a=add(label,ballGeo,m,x,y,z);a.scale.set(rx,ry,rz);return a};
 const contour=flat=>{const a=[];for(let i=0;i<flat.length;i+=2)a.push(new T.Vector2(flat[i],-flat[i+1]));return a};
 function ink(geom,z,label,back=false){
  const uv=geom.attributes.uv,pos=geom.attributes.position;
  for(let i=0;i<pos.count;i++)uv.setXY(i,pos.getX(i)/size,1+pos.getY(i)/size);
  const paint=mat(0xffffff,0,.67);
  if(back)paint.side=T.BackSide;
  const o=add(label,geom,paint,0,0,z);o.userData.paint=4;
 }
 function flat(item,i){
  const form=new T.Shape(contour(item.poly));for(const loop of item.holes||[])form.holes.push(new T.Path(contour(loop)));
  const plated=type==='enamel',latch=type==='wire';
  const thickness=plated?3.4:latch?12:5;
  const rim=plated?gold:latch?mat(p.second,.03,.41):mat(type==='star'&&i===1?'#ffe424':'#e1edf6',.06,.22);
  const body=add(plated?'cast initial':latch?'carabiner body':'acrylic charm '+(i+1),new T.ExtrudeGeometry(form,{depth:thickness,bevelSize:plated?.205:.315,bevelThickness:.31,bevelSegments:3}),rim,0,0,-thickness/2);
  // Keep projections clear of both curved lips.
  ink(new T.ShapeGeometry(form),thickness/2+.35,'print');
  if(!plated)ink(new T.ShapeGeometry(form),-thickness/2-.35,'print • reverse',true);
  if(plated)for(const c of [item.poly,...(item.holes||[])]){
   const path=contour(c).map(v=>[v.x,-v.y,thickness/2+.36]);
   path.push(path[0]);strand('cloisonne edge',gold,path,.39)
  }
 }
 function beadChain(x,y,top,r,finish){
  const pts=[[x,y],[x-r,y-10],[x-r,top+5],[x-r*.7,top],[x+r*.7,top],[x+r,top+5],[x+r,y-10],[x,y]];
  const curve=strand('flexible wire',finish,pts,.48);
  for(let i=0;i<=27;i++){const a=curve.getPointAt(i/27);dot('ball chain',finish,a.x,-a.y,a.z,1.78)}
  add('connector',new T.BoxGeometry(11,3.5,3.8),finish,x,top);
 }
 if(type==='pair'){
  const pink=p.n===9555,cl=pink?mat('#eea7b4',.02,.96):mat('#04aacf',.02,.96);
  const [x,y]=pink?[89,144]:[83,150];
  const T1=(a,b)=>[x+a,y+b,0];
  const end=pink?168:178;
  strand('ivory velour handle',mat('#eae8e5',.01,.94),[T1(6,10),T1(27,19),T1(50,30)],10);
  dot('end cap',mat('#eae7e6',0,.94),x+9,y+11,0,11,10,10);
  strand('stuffed handle',cl,[T1(47,28),T1((end+43)/2,26+(end-43)*.245),T1(end,30+(end-47)*.50)],9.3);
  const a=x+end,b=y+30+(end-47)*.5;
  for(const sign of [-1,1]){
   const points=sign>0?[[a,b],[a-2,b+16],[a+4,b+24],[a+28,b+34],[a+34,b+51]]:[[a,b],[a+15,b-14],[a+29,b-16],[a+57,b-10],[a+66,b-16]];
   strand('soft trim',cl,points,8.6);
   const [xx,yy]=points.at(-1);dot('rounded end',cl,xx,yy,0,8.55);
   for(let j=0;j<4;j++){const l=sign===1?a+7+j*6.2:a+31+j*6.2,v=sign===1?b+34+2.9*j:b-26+j*1.44;
    const tooth=add('felt detail',new T.ConeGeometry(4.1,10,16),mat(pink?'#e7d8dd':'#d3e1e8',0,.97),l,v,2.6);tooth.rotation.z=sign===1?2.8:-.32}
  }
  const finish=mat(pink?'#e79bab':'#83c4d6',.55,.32);
  beadChain(x,y,y-77,8.8,finish);
  oval('eyelet',x,y+3,0,3.4,6,1,gold);
  oval('jump ring',x-1,y+14,0,4,6,1,gold,.22);
  oval('woven loop',x-1,y+(pink?19:24),0,3.3,pink?5:8.4,1.26,mat(pink?'#ddd5de':'#77a2c5',0,.89));
  const poly=plate[0].poly,vs=contour(poly);
  // Build continuous paired panels with a curved crown and a soft ear profile.
  const shape=new T.Shape(vs),path=new T.CatmullRomCurve3(vs.map(v=>new T.Vector3(v.x,v.y,0)),true);
  const centerX=pink?82:81,centerY=pink?205:216;
  const y0=pink?164:175,rows=29,cols=152;
  const edge=path.getSpacedPoints(cols),pos=[],uv=[],ix=[];
  for(let row=0;row<=rows;row++){
   const theta=row/rows*Math.PI/2,amount=Math.cos(theta);
   for(let i=0;i<cols;i++){
    const v=edge[i],x=centerX+(v.x-centerX)*amount,y=-centerY+(v.y+centerY)*amount;
    const z=34*Math.sin(theta)*(1-.34*Math.exp(-Math.pow((-y-y0-5)/8,2)));
    pos.push(x,y,z);uv.push(x/size,1+y/size);
    let a=row*cols+i,b=row*cols+(i+1)%cols;
    if(row<rows){ix.push(a,b,b+cols);if(row+1<rows)ix.push(a,b+cols,a+cols)}
   }
  }
  for(const sign of [1,-1]){
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos.map((x,i)=>i%3===2?x*sign:x),3));
   geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(sign>0?ix:ix.slice().reverse());geo.computeVertexNormals();
   const m=mat(sign>0?'#ffffff':'#f0efeb',0,.97);m.side=T.DoubleSide;
   const panel=add(sign>0?'fabric • embroidered face':'plush backing',geo,m);if(sign>0)panel.userData.paint=4
  }
  return g
 }
 plate.forEach(flat);
 if(type==='radial'){
  const [x,y,r]=ring;
  const metal=p.n===173?mat('#eb94b2',.39,.3):p.n===174?mat('#89cee8',.37,.32):gold;
  oval('split ring',x,y,0,r,r,2.5,metal);
  oval('spiral second turn',x,y,-2,r-.55,r-.55,1.7,metal);
  for(const {pin:[a,b]} of plate){
   const t=Math.atan2(b-y,a-x),u=Math.cos(t),v=Math.sin(t),l=Math.hypot(b-y,a-x)-r;
   const num=Math.max(1,Math.round(l/11));
   for(let j=0;j<num;j++){
    const d=r+(j+.48)*l/num;
    oval('articulated link',x+u*d,y+v*d,0,l/num*.56+1.5,5.35,1.34,metal,t,j%2?.27:.84);
   }
   oval('pendant eye',a+u*1.55,b+v*1.55,2,3.86,3.77,1.28,metal,t,.21)
  }
 }
 if(type==='wire'){
  const [x,y,u,v]=gate;
  for(const d of [-1.42,1.42])strand('gate • steel wire',silver,[[x,y,d],[u,v,d]],p.n===4895?.84:1.5);
  for(const [a,b] of [[x,y],[u,v]])dot('pivot',silver,a,b,0,1.95,1.95,4.1)
 }
 if(type==='enamel'){
  const x=cx,y=top-39;
  strand('round spring snap',gold,[[x-14,y-5],[x-11,y-20],[x-4,y-27],[x+8,y-26],[x+15,y-17],[x+13,y-5],[x+4,y+1],[x,y+3],[x-8,y+1],[x-12,y-6]],1.6);
  strand('spring closure',gold,[[x-12,y-5,1],[x-13,y-14,1],[x-11,y-19,1]],1.13);
  strand('thumb lever',gold,[[x-11.5,y-17,1],[x-16,y-13.5,1],[x-17,y-10,1]],1.18);
  dot('pivot',gold,x-12,y-5,1.5,1.78);
  if(p.n===8977||p.n===8979){
   for(let j=0;j<2;j++)oval('lower extension',x,top+4+j*7,0,2.85,4.7,.87,gold,0,j?.45:1.12)
  }
  for(let i=0;i<5;i++)oval('link',x,y+5+i*8,0,3.3,5.1,.91,gold,0,i%2?.96:.28);
  oval('top lug',x,top-1,0,4,4,1.42,gold);
 }
 if(type==='star'){
  const [x,y,t]=clasp,[u,v,angle]=chain;
  const lock=mat(['#2656a8','#444348','#d68435','#80ba48','#a374b7','#dbb13a','#499ecb','#d57699'][p.n-1500],.69,.29);
  const a=y+41;
  strand('plated clasp',lock,[[x-11,a],[x-11,y+10],[x-7,y+2],[x,y],[x+8,y+2],[x+11,y+11],[x+11,y+15]],1.84);
  strand('pivoting spring gate',lock,[[x+10.5,a-3,0],[x+10.5,y+14,0]],1.65);
  dot('gate hinge',silver,x+10.5,y+16,0,1.95);
  add('swivel • spring',new T.BoxGeometry(25,9,7),lock,x,a);
  dot('axle',gold,x+7,a,4,2.3);
  oval('key ring',x,a+13,0,12.2,11.5,1.57,lock);
  oval('acrylic loop',x,(t+a+18)*.5,0,4,Math.max(6,Math.abs(t-a-18)*.5+4),1.38,lock,.1,.91);
  oval('star hoop',x-14,a+10,1,12,5,1.27,lock,-.23,.52);
  const cream=mat('#f4efe7',.11,.16),aqua=mat('#6bdaed',.23,.19);
  const star=(x,y,r)=>{
   const s=new T.Shape();
   for(let i=0;i<10;i++){const a=i*Math.PI/5+.21,r0=r*(i%2?.53:1);s[i?'lineTo':'moveTo'](Math.sin(a)*r0,Math.cos(a)*r0)}
   s.closePath();
   add('star bead',new T.ExtrudeGeometry(s,{depth:r*.42,bevelSize:r*.116,bevelThickness:r*.114,bevelSegments:4}),gold,x,y,-r*.21)
  };
  const pts=[];
  for(let i=0;i<=26;i++){
   const f=i*Math.PI/13,dx=-50*Math.cos(f),dy=32*Math.sin(f),px=u+dx*Math.cos(angle)-dy*Math.sin(angle),py=v+dx*Math.sin(angle)+dy*Math.cos(angle);
   pts.push([px,py,0]);
   if(i===26)break;
   if(i%7===3)star(px,py,6);else dot('bead',i%5===1?gold:i%4===2?cream:aqua,px,py,0,i%5===1?3.2:5.7)
  }
  strand('beading wire',gold,[[x+10,a+10,0],...pts],1.02);
  star((x+10+pts[0][0])*.5,(a+10+pts[0][1])*.5,15)
 }
 return g;
}
