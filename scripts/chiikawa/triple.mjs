// Registered assembly in a 345-unit product frame. Standalone pendants have their
// own bored outlines and fittings. UV 2 contains the prints in the same frame.
export function triple(T, p) {
  if (!p?.triple || !p.extraPaint) return null;
  if(p.triple.hotel || p.triple.bow) return souvenir(T,p.triple);
  const {ring:[cx,cy,r],parts}=p.triple;
  const group=new T.Group();
  group.name='detachable acrylic charms';
  group.scale.setScalar(1/100);
  const silver=p.n>=9621 || p.n===835;
  const black=p.n===1548 || p.n===4186;
  const metal=new T.MeshStandardMaterial({
    color:black?'#33323a':silver?'#e3e2df':p.n===1549?'#b37842':'#f3c367',
    metalness:black?.78:.87, roughness:.24
  });
  const gloss=new T.MeshPhysicalMaterial({color:'#eaf3ff',roughness:.11,transparent:true,
    opacity:.065,depthWrite:false,clearcoat:.75,clearcoatRoughness:.12,side:T.DoubleSide});
  const glass=new T.MeshPhysicalMaterial({color:'#ebf9ff',ior:1.49,transmission:.92,
    thickness:.067,attenuationColor:'#cff2ff',attenuationDistance:1.55,roughness:.095,clearcoat:.75,clearcoatRoughness:.13});
  const print=new T.MeshStandardMaterial({color:0xffffff,roughness:.45,metalness:0,side:T.DoubleSide,alphaTest:.32});
  function mesh(parent,name,g,m=metal) {
    const a=new T.Mesh(g,m);a.name=name;parent.add(a);return a;
  }
  // Two flattened turns meet at the lower edge and leave two split lips.
  const points=[];
  for(let i=0;i<=160;i++){
    const u=i/160, a=-.64+u*3.92*Math.PI;
    points.push(new T.Vector3(r*Math.cos(a),r*Math.sin(a),r*.087*(2*u-1)));
  }
  const band=new T.TubeGeometry(new T.CatmullRomCurve3(points),160,r*.043,10,false);
  // Flattened steel strip, a little wider along the local radius than in depth.
  const pos=band.getAttribute('position');
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),radius=Math.hypot(x,y);
    const outward=(radius-r)*.65/radius;
    pos.setXY(i,x*(1+outward),y*(1+outward));
  }
  band.computeVertexNormals();
  mesh(group,'split ring • twin winding',band);
  function connect(parent,x,y,z,i) {
    const span=Math.hypot(x,y), length=span-r;
    const joint=new T.Group();joint.name='rotating clasp '+(i+1);parent.add(joint);
    joint.rotation.z=Math.atan2(y,x);
    joint.position.set(r*x/span,r*y/span,0);
    const rad=length<23?.82:1.12;
    function loop(name,x0,x1,width,angle,wire,offset=0,taper=0) {
      const pts=[];
      for(let j=0;j<40;j++){
        const a=j*2*Math.PI/40, u=.5+.5*Math.cos(a);
        const height=width*Math.sin(a)*(1+taper*(.5-u));
        pts.push(new T.Vector3(x0+(x1-x0)*u,Math.cos(angle)*height+offset,Math.sin(angle)*height));
      }
      const path=new T.CatmullRomCurve3(pts,true);
      return mesh(joint,name,new T.TubeGeometry(path,40,wire,8,true));
    }
    if(length<19){
      loop('direct jump ring',-5,length+1.2,7.1,1.47,1.13).position.z=z*.5;
      return;
    }
    const pivot=Math.max(length-15.7,length*.45);
    loop('spring gate',-7.4,pivot,6.1,1.04,rad*1.3,0,.58);
    const pin=mesh(joint,'swivel axle',new T.CylinderGeometry(1.7,1.9,6.8,14));
    pin.rotation.z=Math.PI/2;pin.position.x=pivot-.95;
    loop('clasp eye',pivot+.1,pivot+8,4.2,-.47,rad);
    loop('jump ring through pendant',pivot+4,length+1,6.7,1.32,rad).position.z=z;
    const lever=mesh(joint,'spring latch',new T.SphereGeometry(1,10,6));
    lever.position.set(pivot*.28,3.7,6.05);
    lever.scale.set(3.6,1.15,1.24);
  }
  for(const [i,part] of parts.entries()){
    const holder=new T.Group();
    holder.name='pendant '+(i+1);
    group.add(holder);
    const edge=part.edge, shape=new T.Shape();
    // Each plaque's local origin is its suspension aperture.
    for(let k=0;k<edge.length;k+=2){
      const u=edge[k]*.1-part.x,v=part.y-edge[k+1]*.1;
      if(k===0)shape.moveTo(u,v);else shape.lineTo(u,v);
    }
    shape.closePath();
    const hole=new T.Path();
    hole.absarc(0,0,3.85,0,Math.PI*2,true);
    shape.holes.push(hole);
    const depth=(r>=37?6.6:5.85);
    const body=new T.ExtrudeGeometry(shape,{steps:1,depth,curveSegments:12,bevelSegments:2,bevelSize:.42,bevelThickness:.45});
    for(const {start,count,materialIndex} of body.groups){
      const partGeo=new T.BufferGeometry();
      for(const key of ['position','normal']){
        const a=body.getAttribute(key);
        partGeo.setAttribute(key,new T.BufferAttribute(a.array.slice(start*3,(start+count)*3),3));
      }
      mesh(holder,materialIndex?'polished acrylic edge':'polished faces',partGeo,materialIndex?glass:gloss).position.z=-depth/2;
    }
    body.dispose();
    const face=new T.ShapeGeometry(shape,12);
    const uv=face.getAttribute('uv');
    for(let j=0;j<uv.count;j++)uv.setXY(j,(uv.getX(j)+part.x)/345,1-(part.y-uv.getY(j))/345);
    const ink=mesh(holder,'registered print '+(i+1),face,print);
    ink.position.z=-depth*.38;
    ink.userData.paint=2;
    holder.position.set(part.x-cx,cy-part.y,(i%2?.38:-.38));
    connect(group,holder.position.x,holder.position.y,holder.position.z,i);
  }
  return group;
}

function souvenir(T,d){
  const root=new T.Group();
  root.scale.setScalar(.01);
  const gold=new T.MeshStandardMaterial({color:'#f6ca69',metalness:.85,roughness:.22});
  const ink=new T.MeshStandardMaterial({color:0xffffff,roughness:.32});
  const part=(par,name,geo,x,y,z,mat=gold)=>{
    const o=new T.Mesh(geo,mat);
    par.add(o);o.name=name;o.position.set(x,y,z);
    if(mat===ink)o.userData.paint=2;
    return o;
  };
  const loop=(par,x,y,r,t,ang=0)=>{
    const o=part(par,'jump ring',new T.TorusGeometry(r,t,9,44),x,y,0);
    o.rotation.y=ang;
    return o;
  };
  const wire=(par,pts,r,closed=false)=>{
    const path=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q)),closed);
    return part(par,'formed wire',new T.TubeGeometry(path,48,r,8,closed),0,0,0);
  };
  const cylinder=(par,x,y,r1,r2,h)=>part(par,'swivel',new T.CylinderGeometry(r1,r2,h,28),x,y,0);
  if(d.hotel){
    root.name='hotel key with engraved acrylic bar';
    root.rotation.z=.765;
    const resin=new T.MeshPhysicalMaterial({color:d.tint,roughness:.13,transmission:.35,
      ior:1.49,clearcoat:.96,clearcoatRoughness:.1,thickness:.25,attenuationDistance:1.0,attenuationColor:d.tint});
    const shape=new T.Shape();
    shape.moveTo(-18,-2);shape.lineTo(18,-2);shape.lineTo(18,-228);shape.lineTo(-18,-228);shape.closePath();
    part(root,'chamfered key',new T.ExtrudeGeometry(shape,{depth:33,bevelSize:2,bevelThickness:2,bevelSegments:4}),0,0,-16.5,resin);
    part(root,'inscription',new T.PlaneGeometry(36,226),0,-115,18.58,ink);
    wire(root,[[-18,-10,0],[-25,-8,0],[-25,8,0],[-18,14,0],[18,14,0],[25,8,0],[25,-8,0],[18,-10,0]],2.2);
    for(const side of [-1,1]){
      const pin=cylinder(root,21*side,-9,3.8,3.8,4);pin.rotation.z=Math.PI/2;
    }
    loop(root,0,19,7,1.85,1.3);
    cylinder(root,0,32,5,4.3,16);
    cylinder(root,0,32,6.3,6.3,4);
    loop(root,0,44,7.2,1.8,.22);
    loop(root,0,56,11.1,1.8,1.24);
    const latch=new T.Shape();
    latch.moveTo(-30,119);
    latch.bezierCurveTo(-28,146,5,156,24,136);
    latch.bezierCurveTo(40,119,27,84,10,63);
    latch.bezierCurveTo(3,54,-5,61,-10,68);
    latch.lineTo(-24,90);latch.lineTo(-22,92);
    latch.bezierCurveTo(6,65,42,110,16,134);
    latch.bezierCurveTo(1,146,-22,138,-26,119);
    latch.closePath();
    const hole=new T.Path();hole.absarc(2,68,4,0,Math.PI*2,true);latch.holes.push(hole);
    part(root,'lobster clasp',new T.ExtrudeGeometry(latch,{depth:3,bevelSize:1,bevelThickness:1.45,bevelSegments:4,curveSegments:16}),0,0,-1.5);
    wire(root,[[-28,120,0],[-26,105,0],[-22,90,0]],1.25);
    return root;
  }
  root.name='tassel with enamel charm';
  const [cx,cy]=d.ring,[bx,by,bowColor,ang]=d.bow;
  const frame=new T.Group();root.add(frame);frame.position.set(cx,-cy,0);
  for(const z of [-1.25,1.25])loop(frame,0,0,26,1.6).position.z=z;
  loop(frame,0,27.4,5.3,1.12,1.16);
  loop(frame,0,42,12.4,2);
  loop(frame,0,53,4.8,1.2,1.27);
  cylinder(frame,0,59,5.7,4.6,7);
  wire(frame,[[-7,78,0],[-10,91,0],[-5,99,0],[6,99,0],[10,92,0],[6,69,0],[4,63,0],[-4,63,0],[-6,68,0]],2.3);
  wire(frame,[[-8,80,0],[-5,69,0],[-4,66,0]],1.2);
  const chain=(x,y)=>{
    const dx=x-cx,dy=cy-y,length=Math.hypot(dx,dy)-26;
    const links=Math.max(2,Math.round(length/5.5));
    for(let j=0;j<links;j++){
      const t=(26+length*j/(links-1))/(length+26);
      const link=loop(frame,dx*t,dy*t,j===0||j===links-1?5.2:3.7,.94);
      link.rotation.order='ZYX';link.rotation.z=Math.atan2(dx,-dy);
      link.rotation.y=j%2?.12:1.24;
    }
  };
  chain(...d.anchor);
  chain(bx,by);
  loop(root,d.anchor[0],-d.anchor[1]+.2,4.7,1.2);
  for(const edge of d.edges){
    const shape=new T.Shape();
    for(let i=0;i<edge.length;i+=2){
      const x=edge[i]/10,y=-edge[i+1]/10;
      if(i)shape.lineTo(x,y);else shape.moveTo(x,y);
    }
    shape.closePath();
    part(root,'metal charm',new T.ExtrudeGeometry(shape,{depth:3.2,bevelThickness:.5,bevelSize:.5,bevelSegments:2}),0,0,-1.6);
    const face=new T.ShapeGeometry(shape),uv=face.getAttribute('uv');
    for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/345,1+uv.getY(i)/345);
    part(root,'enamel inlay',face,0,0,2.18,ink);
  }
  const tassel=new T.Group();root.add(tassel);tassel.position.set(bx,-by,0);
  tassel.rotation.z=ang;
  loop(tassel,0,-9,6.3,1.13);
  loop(tassel,0,-16,4.4,1.2,1.32);
  cylinder(tassel,0,-23,6.8,8.5,13);
  cylinder(tassel,0,-29,9.3,9.3,3);
  cylinder(tassel,0,-21,7.9,7.9,2);
  const silk=new T.MeshPhysicalMaterial({color:bowColor,roughness:.64,sheen:.66,sheenColor:bowColor,side:T.DoubleSide});
  const knot=part(tassel,'satin knot',new T.SphereGeometry(1,20,14),0,0,3,silk);
  knot.scale.set(6,5.7,4.5);
  for (const side of [-1,1]){
    for(const tail of [false,true]){
      const patch=new T.PlaneGeometry(1,1,22,6),v=patch.getAttribute('position');
      for(let i=0;i<v.count;i++){
        const t=v.getX(i)+.5,f=v.getY(i)*2;
        const x=tail?27*t+(3+7*t)*f:4+17*Math.sin(Math.PI*t),
              y=tail?-26*t+Math.sin(t*5)*3+(3+6*t)*f:4*Math.sin(Math.PI*t)+(4+6*Math.sin(Math.PI*t))*f,
              z=tail?1+2.3*Math.sin(t*6)-1.4*f*f:5+6*Math.sin(2*Math.PI*t)+1.3*Math.cos(3*f);
        v.setXYZ(i,x*side,y,z);
      }
      patch.computeVertexNormals();part(tassel,tail?'ribbon tail':'satin bow',patch,0,0,0,silk);
    }
  }
  for(let j=0;j<20;j++){
    const theta=j*2.4,r=3+5*((j*7)%20)/20,h=119+15*Math.sin(j*1.8)**2;
    const strip=new T.BoxGeometry(4,h,1,1,12,1),v=strip.getAttribute('position');
    const stripMat=new T.MeshStandardMaterial({color:new T.Color(d.tint).multiplyScalar(.71+.36*(j%5)/4),roughness:.54});
    for(let i=0;i<v.count;i++){
      const x=v.getX(i),t=Math.max(0,.5-v.getY(i)/h),z=r+v.getZ(i)+(j%3+1)*6*t**1.8;
      const a=theta+.28*t;
      v.setXYZ(i,x*Math.cos(a)+z*Math.sin(a),-28-t*h,z*Math.cos(a)-x*Math.sin(a));
    }
    strip.computeVertexNormals();part(tassel,'leather fringe',strip,0,0,0,stripMat);
  }
  return root;
}
