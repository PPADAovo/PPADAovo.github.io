// JoyPalette 4975201331726 and 4975201331719. Geometry in front photo
// coordinates. Rear and side proportions from m70112441825 views 5–7,
// base from m46299422615 view 5 and the shop's demonstration at 8.2 s.
// No product photos are embedded in these parts.
export function joytail(T,n,point,add,mat,fabric,cyl,metal){
  const hachi=n===8717,halfPi=Math.PI/2;
  const turn=(line,segments=64)=>new T.LatheGeometry(line.map(v=>new T.Vector2(...v)),segments);
  // One continuous stuffed tail. Hachiware's tail curves up and towards
  // the viewer's left in the rear photograph. Chiikawa's is a short pom.
  const rings=hachi?
    [[0,225],[41,235],[58,251],[59,268],[59,289],[60,310],[62,333],[64,350],[64,365],[61,379],[53,393],[43,405],[30,414],[17,419],[0,421]]:
    [[0,236],[28,249],[42,264],[51,278],[59,298],[62,315],[61,330],[54,346],[44,358],[30,368],[15,374],[0,376]];
  const tail=turn(rings,48),a=tail.attributes.position;
  for(let i=0;i<a.count;i++){
    const x=a.getX(i),z=a.getY(i),y=a.getZ(i);
    const t=T.MathUtils.smoothstep(z,244,410);
    const dart=1-.03*Math.exp(-((x/6)**2));
    a.setXYZ(i,x+(hachi?79*t:0),z,y*dart+(hachi?52*t:7*t));
  }
  tail.computeVertexNormals();
  add(hachi?'tail • blue velour':'tail • white pom',tail,hachi?mat('#558bc8',.95):fabric,0,point(0,hachi?946:951,0)[1],0).rotation.x=-halfPi;

  // The fabric rolls into a narrow ABS lip visible between the feet.
  const floor=point(0,hachi?1147:1145,0)[1],center=-18;
  const plastic=mat('#e1e4e6',.48),rim=mat('#b5bdc3',.55),recess=mat('#807f83',.54);
  const lip=[[0,3],[170,3],[173,2],[174,0],[178,0],[182,2],[185,7],[185,15],[184,22],[177,31],[165,45],[0,45]];
  const base=turn(lip,88);
  // A single quiet contact shadow on the recessed sidewall. Keep the
  // underside ivory so that the moulded door and clips remain distinct.
  const sidewall=plastic.clone(),tints=[];
  for(let i=0;i<base.attributes.position.count;i++){
    const fade=T.MathUtils.smoothstep(Math.hypot(base.attributes.position.getX(i),base.attributes.position.getZ(i)),169,181);
    tints.push(1-.42*fade,1-.39*fade,1-.38*fade);
  }
  sidewall.vertexColors=true;
  base.setAttribute('color',new T.Float32BufferAttribute(tints,3));
  add('ABS • rounded support rim',base,sidewall,0,floor,center);
  const box=(name,m,x,z,w,d,y,thick=1)=>add(name,new T.BoxGeometry(w,thick,d),m,x,floor+y,center+z);
  // Moulded cover with rounded corners, offset screw tab and release catch.
  function panel(m,margin,y){
    const w=131+margin,d=90+margin,r=8;
    const path=new T.Shape();
    path.moveTo(-w+r,-d);path.lineTo(w-r,-d);path.quadraticCurveTo(w,-d,w,-d+r);
    path.lineTo(w,d-r);path.quadraticCurveTo(w,d,w-r,d);
    path.lineTo(-w+r,d);path.quadraticCurveTo(-w,d,-w,d-r);
    path.lineTo(-w,-d+r);path.quadraticCurveTo(-w,-d,-w+r,-d);
    const g=new T.ExtrudeGeometry(path,{depth:.85,steps:1,bevelThickness:.35,bevelSize:.55,bevelSegments:2,curveSegments:5});
    add('battery door • inset',g,m,0,floor+y,center).rotation.x=halfPi;
  }
  panel(rim,2.5,3.4);panel(plastic,0,2.5);
  for(const s of [-1,1]){
    box('battery door • retaining notch',recess,s*124,-13,16,12,1.37);
    box('battery door • clip',rim,s*129,-13,9,10,.96);
  }
  box('door tab',plastic,-18,96,31,22,1.3);
  cyl('moulded screw tab',plastic,-18,floor+1.1,center+107,15.5,1.4);
  cyl('single fastener • counterbore',rim,-18,floor+.52,center+107,9.8,1);
  cyl('single fastener • steel',metal,-18,floor+.27,center+107,7.4,1.2);
  for(const s of [1,-1])box('cross recess',recess,-18,107,10,2,-.39,.3).rotation.y=s*.7854;
  box('release catch',rim,24,95,33,17,1.5);
  box('release catch • raised face',plastic,24,98,28,17,.79);
  box('switch • insert',rim,0,-119,77,31,2.7);
  box('switch • slot',mat('#252426',.54),0,-119,36,18,1.85);
  const key=mat('#383739',.59);
  box('switch • slider',key,-7,-119,19,15,.92);
  for(let i=-13;i<=-1;i+=3)box('switch • raised grip',key,i,-119,1.65,14,.13);
}
