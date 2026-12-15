// All dimensions in mm. See docs/watch-reference.md for measured dimensions and estimates.
export const BODY = Object.freeze({ radius:20, lugHalfWidth:10.5, lugReach:23.25,
  springY:21.65, springZ:-2, crownRadius:3.5, glassTop:5.45, backFace:-6.15 });

const TAU = Math.PI * 2;

// A continuous polished flank from one horn to the other. Each blind hole is
// drilled into the inner wall only, leaving the outside of the lug unbroken.
function middleCase(T) {
  const {radius:R, lugHalfWidth:L, lugReach:Y, springY, springZ}=BODY;
  const xy=[], uv=[], indices=[], positions=[], groups=[];
  const v=(x,y,z)=>{
    positions.push(x,y,z);
    uv.push(.5+x/30, .5+y/19);
    return positions.length/3-1;
  };
  const quad=(a,b,c,d)=>indices.push(a,b,d,b,c,d);
  let start=0;
  const group=material=>{groups.push([start,indices.length-start,material]); start=indices.length;};
  // A circle tangent to a gently tapering horn. Inward offsets below follow
  // the same normal around the tiny radii at the two corners of the tip.
  const q=[];
  const put=(x,y,nx,ny)=>q.push({x,y,nx,ny});
  const arc=(x,y,r,a,b,n,skip=1)=>{
    for(let i=skip;i<=n;i++){
      const t=a+(b-a)*i/n, c=Math.cos(t),s=Math.sin(t);
      put(x+r*c,y+r*s,c,s);
    }
  };
  const a=.388, r=.55, cx=R*Math.cos(a),cy=R*Math.sin(a);
  arc(0,0,R,0,a,28,0);
  const x0=cx-Math.tan(a)*(Y-r-cy)-r/Math.cos(a);
  const x1=x0+r*Math.cos(a), y1=Y-r+r*Math.sin(a);
  for(let k=1;k<=48;k++){
    const steps=k>43?6:1;
    for(let j=1;j<=steps;j++){
      const t=(k-1+j/steps)/48;
      put(cx+(x1-cx)*t,cy+(y1-cy)*t,Math.cos(a),Math.sin(a));
    }
  }
  arc(x0,Y-r,r,a,Math.PI/2,16);
  put(L+r,Y,0,1);
  arc(L+r,Y-r,r,Math.PI/2,Math.PI,16);
  const inner=Math.sqrt(R*R-L*L);
  for(const y of [22.68,22.62,22.5,22.3,21,20.6,20.2,19.8,19.4,19,18.6,18.2,17.8,17.4,inner])put(L,y,-1,0);
  const join=Math.acos(L/R);
  // Intersection of the two offset walls.
  Object.assign(q.at(-1),{nx:-1,ny:(R+L)/inner});
  arc(0,0,R,join,Math.PI/2,32);
  for(const [sx,sy] of [[1,1],[-1,1],[-1,-1],[1,-1]]){
    for(const p of (sx===sy?q:[...q].reverse()).slice(0,-1))
      xy.push({x:sx*p.x,y:sy*p.y,nx:sx*p.nx,ny:sy*p.ny});
  }
  const ease=u=>{const t=Math.min(1,Math.max(0,u));return t*t*(3-2*t);};
  // The seal has a flat seat. Outside it the underside rises towards the
  // flanks, then falls away more slowly than the top of each horn.
  const H=(x,y,top)=>{
    const radius=Math.hypot(x,y), d=Math.max(0,Math.abs(y)-12.25);
    const fall=ease((radius-19.32)/1.65);
    if(!top)return -3.55+.68*ease((radius-16.43)/2.78)-.0106*d*d*fall;
    // A slight crown across the shoulder blends the wing of the first
    // link into the brushed face while the outer flank slopes away.
    const u=Math.abs(y), a=Math.abs(x), blend=ease((a-8)/2.6)*ease((14.65-a)/3.68);
    const lip=Math.max(0,(u-22.56)/.69);
    const seat=.054*Math.max(0,u-15.75)**2+.98*ease((u-20.1)/2.83)+1.63*lip*lip;
    const outside=(.022+.00014*d*d)*d*d+1.28*Math.max(0,(u-21.8)/1.45)**2;
    return 2.55-fall*(outside+(seat-outside)*blend);
  };
  // Convex case band. Extra roll on the polished outer cheeks fades
  // to zero at the inner faces to retain the full 21 mm end-link opening.
  const roll=({x,nx,y})=>ease((x*nx-4)/7)*(1-.82*ease((Math.abs(y)-13)/9.5));
  const curve=t=>t<.4 ? .43*((t-.4)/.4)**2 : .64*((t-.4)/.6)**2;
  const edge=(p,top)=>.135+curve(top?1:0)*roll(p);
  const profile=[[.135,0],[.086,.002],[.045,.008],[.018,.016],[.005,.026],[0,.043],
    [0,.88],[.005,.924],[.012,.954],[.024,.975],[.044,.989],[.081,.997],[.135,1]];
  const rows=profile.map(([inset,t])=>xy.map(p=>{
    const {x,y,nx,ny}=p;
    const depth=inset+curve(t)*roll(p);
    const px=x-depth*nx,py=y-depth*ny;
    return v(px,py,H(px,py,false)*(1-t)+H(px,py,true)*t);
  }));
  // Share every vertex around the barrel so its highlights stay continuous
  // across the tangent between the circular section and the tapered lug.
  const count=xy.length;
  const rolls=xy.map(point=>{
    if(!roll(point))return [];
    const {x,y,nx,ny}=point;
    return [.1,.16,.22,.28,.34,.4,.46,.52,.58,.64,.70,.76,.82].map(t=>{
      const inset=curve(t)*roll(point);
      const px=x-inset*nx,py=y-inset*ny;
      return v(px,py,H(px,py,false)*(1-t)+H(px,py,true)*t);
    });
  });
  // Triangulate a wall with a circular opening in (y,z) space. A normal
  // offset of the inner ring gives the counterbore a true cylindrical wall.
  function pierced(rim,sx,cy,cz,r,depth){
    const yz=i=>new T.Vector2(positions[3*i+1],positions[3*i+2]);
    const circle=Array.from({length:48},(_,i)=>{
      const a=TAU*i/48; return new T.Vector2(cy+r*Math.cos(a),cz+r*Math.sin(a));
    });
    const front=circle.map(({x:y,y:z})=>v(sx*L,y,z));
    const back=circle.map(({x:y,y:z})=>v(sx*(L+depth),y,z));
    const all=[...rim,...front],tri=(a,b,c)=>sx<0?indices.push(a,b,c):indices.push(a,c,b);
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(rim.map(yz),[circle]))tri(all[a],all[b],all[c]);
    const floor=v(sx*(L+depth),cy,cz);
    for(let i=0;i<front.length;i++){
      const j=(i+1)%front.length;
      tri(front[i],front[j],back[j]);tri(front[i],back[j],back[i]);tri(floor,back[i],back[j]);
    }
  }
  for(let k=0;k<rows.length-1;k++) for(let i=0;i<count;i++){
    const j=(i+1)%count,p=xy[i],q=xy[j];
    const rim=[rows[k][i],rows[k][j],rows[k+1][j],rows[k+1][i]];
    if(k===5 && (i<5 || i>=count-5))continue; // through-bore below
    if(k===5 && Math.abs(p.x)===L && p.x===q.x && Math.min(Math.abs(p.y),Math.abs(q.y))===21){
      pierced(rim,Math.sign(p.x),Math.sign(p.y)*springY,springZ,.385,.85);
    }else if(k===5 && (rolls[i].length||rolls[j].length)){
      const a=[rim[0],...rolls[i],rim[3]],b=[rim[1],...rolls[j],rim[2]];
      for(let t=0;t<Math.max(a.length,b.length)-1;t++){
        if(a.length===b.length)quad(a[t],b[t],b[t+1],a[t+1]);
        else if(a.length===2)indices.push(a[0],b[t],b[t+1]);
        else indices.push(a[t],b[0],a[t+1]);
      }
      if(a.length===2)indices.push(a[0],b.at(-1),a[1]);
      if(b.length===2)indices.push(a.at(-1),b[0],b[1]);
    }else quad(...rim);
  }
  group(1);
  // The annular faces are tessellated locally at the downward bend. No
  // coincident cylinder / separate lug caps or seams in the brushed shoulders.
  const faceRadius=15.82;
  const bore=Array.from({length:256},(_,i)=>new T.Vector2(faceRadius*Math.cos(TAU*i/256),faceRadius*Math.sin(TAU*i/256)));
  const borders=[],faceNormals=[];
  for(const top of [false,true]){
    const outer=xy.map(p=>new T.Vector2(p.x-edge(p,top)*p.nx,p.y-edge(p,top)*p.ny));
    const all=outer.concat(bore),grid=new Map();
    const id=p=>{
      if(!grid.has(p)){
        const {x,y}=p, id=v(x,y,H(x,y,top)), h=.0005, sign=top?1:-1;
        const normal=new T.Vector3(H(x-h,y,top)-H(x+h,y,top),
          H(x,y-h,top)-H(x,y+h,top),2*h).normalize().multiplyScalar(sign);
        grid.set(p,id);faceNormals.push([id,normal]);
      }
      return grid.get(p);
    };
    const emit=(a,b,c)=>{
      const ab=a.distanceToSquared(b),bc=b.distanceToSquared(c),ac=a.distanceToSquared(c);
      const maxEdge = top ? (Math.max(Math.abs(a.y),Math.abs(b.y),Math.abs(c.y))>22 ? .028 : .27) : .55;
      if(Math.max(ab,bc,ac)>maxEdge && (!top||[a,b,c].some(p=>Math.abs(p.y)>12 && p.length()>19.32))){
        if(bc>ab && bc>=ac) [a,b,c]=[b,c,a];
        else if(ac>ab && ac>=bc) [a,b,c]=[c,a,b];
        const m=a.clone().lerp(b,.5);
        emit(a,m,c);emit(m,b,c);return;
      }
      indices.push(id(a),id(top?b:c),id(top?c:b));
    };
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(outer,[bore]))emit(all[a],all[b],all[c]);
    borders.push(bore.map(p=>v(p.x,p.y,H(p.x,p.y,top))));
  }
  group(0);
  for(let i=3;i<bore.length-3;i++){
    const j=i+1;quad(borders[0][j],borders[0][i],borders[1][i],borders[1][j]);
  }
  // A horizontal through-hole through both curved faces of the case. All
  // vertices on each lip follow the corresponding cylinder, not a flat disk.
  const cutStem=(bottom,top,n,radius,outer)=>{
    const edge=[];
    for(let i=-n;i<=n;i++)edge.push(bottom[(bottom.length+i)%bottom.length]);
    if(outer)edge.push(...rolls[n]);
    for(let i=n;i>=-n;i--)edge.push(top[(top.length+i)%top.length]);
    if(outer)edge.push(...rolls[count-n].slice().reverse());
    const hole=Array.from({length:64},(_,i)=>new T.Vector2(.934*Math.cos(TAU*i/64),.934*Math.sin(TAU*i/64)));
    const ring=hole.map(p=>{
      const r=outer?radius-curve((p.y+2.87)/5.42):radius;
      return v(Math.sqrt(r*r-p.x*p.x),p.x,p.y);
    });
    const all=edge.concat(ring),face=edge.map(i=>new T.Vector2(positions[3*i+1],positions[3*i+2]));
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(face,[hole]))
      indices.push(all[a],all[outer?b:c],all[outer?c:b]);
    // Keep the specular band uninterrupted around the flat bore wall.
    // The tube and the polished cheek meet at a sharp machined edge.
    if(outer)for(const i of all){
      const x=positions[i*3], y=positions[i*3+1], t=(positions[i*3+2]+2.87)/5.42;
      const slope=(curve(t+.0001)-curve(t-.0001))/(5.42*.0002);
      const n=new T.Vector3(x,y,Math.hypot(x,y)*slope).normalize();
      faceNormals.push([i,n]);
    }
    return ring.map(i=>v(positions[3*i],positions[3*i+1],positions[3*i+2]));
  };
  const first=cutStem(rows[5],rows[6],5,R,true);
  const last=cutStem(...borders,3,faceRadius,false);
  for(let i=0;i<first.length;i++){
    const j=(i+1)%first.length;
    quad(first[i],first[j],last[j],last[i]);
  }
  group(1);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);
  groups.forEach(group=>g.addGroup(...group));
  g.computeVertexNormals();
  // Continue the analytic flank normals past the crown bore to the
  // tangent point on each lug. The lighting should not kink at the
  // transition between the pierced strip and the regularly spaced rows.
  for(let i=0;i<xy.length;i++){
    if(Math.abs(xy[i].y)>cy||Math.abs(xy[i].x)<cx)continue;
    const normals=g.attributes.normal;
    for(const j of [rows[5][i],...rolls[i],rows[6][i]]){
      const x=positions[3*j],y=positions[3*j+1],t=(positions[3*j+2]+2.87)/5.42;
      const slope=(curve(t+.0001)-curve(t-.0001))/(5.42*.0002);
      const n=new T.Vector3(x,y,Math.hypot(x,y)*slope).normalize();
      normals.setXYZ(j,n.x,n.y,n.z);
    }
  }
  // Evaluate the curved face once per point. This removes faceted highlights
  // across the varying triangulation of the satin top and the wrist side.
  for(const [i,n] of faceNormals)g.attributes.normal.setXYZ(i,n.x,n.y,n.z);
  return g;
}

// Short straight lands between tangent arcs avoid Catmull-Rom overshoot at
// gasket seats, the back face, and the contact plane of the crystal.
export function buildCase({T,part,mat,extrude,rounded,emblemHeight}) {
  const turn=(points,n=240)=>{
    const g=new T.LatheGeometry(points.map(([r,z])=>new T.Vector2(r,z)),n);
    g.rotateX(Math.PI/2);return g;
  };
  const steel=mat.polish.clone();
  Object.assign(steel,{roughness:.082,anisotropy:0,envMapIntensity:1.025});
  const satin=mat.satin.clone();
  satin.color.set(0xdfe1e3);
  Object.assign(satin,{roughness:.53,anisotropy:.53,envMapIntensity:.915,bumpScale:.0016});
  part('middle-case','일체형 미들 케이스와 러그','case',middleCase(T),[satin,steel]);
  // The domed face follows one continuous curve from the vertical outer
  // lip to the flat at the crystal. Keep the skirt hidden below its equator.
  const dome=new T.CubicBezierCurve(new T.Vector2(19.32,2.706),new T.Vector2(19.32,3.31),
    new T.Vector2(17.96,4.71),new T.Vector2(16.399,4.71));
  part('bezel','돔형 폴리시 베젤','bezel',turn([
    [16.28,2.56],[19.11,2.56],[19.19,2.566],[19.25,2.586],[19.292,2.617],[19.312,2.659],
    ...dome.getPoints(36).map(p=>[p.x,p.y]),
    [16.36,4.707],[16.325,4.696],[16.3,4.68],[16.284,4.657],[16.28,4.62],[16.28,2.56]
  ],320),steel);
  part('bezel-seat','베젤 안착 턱','bezel',turn([[16.16,2.551],[19.03,2.551],[19.03,2.559],[16.16,2.559],[16.16,2.551]]),mat.dark);
  const flange=mat.satin.clone();
  Object.assign(flange,{anisotropy:.24,roughness:.39,bumpScale:.0006});
  part('rehaut','경사형 리하우트','bezel',turn([[15.62,3.29],[16.14,3.29],[16.14,4.49],[15.98,4.49],
    [15.93,4.45],[15.62,3.39],[15.62,3.29]]),flange);
  part('sapphire','사파이어 크리스털','crystal',turn([[0,4.52],[15.93,4.52],[16.05,4.57],
    [16.09,4.64],[16.09,5.01],[16.075,5.11],[16.01,5.24],[15.91,5.34],[15.74,5.40],[15.42,5.43],[14.68,BODY.glassTop],[0,BODY.glassTop]],320),mat.glass);
  part('crystal-gasket','크리스털 가스켓','crystal',turn([[16.15,3.3],[16.27,3.3],[16.27,4.69],[16.10,4.69],
    [16.10,4.52],[15.99,4.52],[15.99,4.5],[16.15,4.5],[16.15,3.3]]),mat.gasket);
  // The inner, screw-in rim is separate from the external tool engagement
  // flutes. The latter must be an open ring, never a gear through the rotor.
  const back=turn([[0,BODY.backFace],[12.85,BODY.backFace],[13.14,-6.14],[13.26,-6.10],[13.34,-6.04],
    [13.49,-5.9],[14.08,-5.68],[14.31,-5.52],[14.46,-5.31],[14.98,-4.26],[15.33,-4.241],
    [15.47,-4.193],[15.71,-4.097],[15.953,-3.99],[16.14,-3.89],[16.245,-3.804],
    [16.292,-3.73],[16.306,-3.67],[16.31,-3.57],[16.16,-3.57],
    [16.16,-3.727],[16.12,-3.75],[15.64,-3.75],
    [15.64,-3.62],[15.53,-3.62],...[0,1,2,3].flatMap(k=>[[15.52,-3.6+k*.24],[15.72,-3.51+k*.24],[15.72,-3.46+k*.24]]),
    [15.52,-2.64],[14.92,-2.64],[14.92,-4.08],[14.53,-4.73],[14.16,-5.23],[13.93,-5.4],[0,-5.4]],256);
  const backFinish=satin.clone();
  Object.assign(backFinish,{roughness:.436,anisotropy:.2,bumpScale:.00095,envMapIntensity:1.175,
    roughnessMap:mat.rotorSteel.roughnessMap,bumpMap:mat.rotorSteel.bumpMap});
  // Radiating hairlines on the flat back. The polished chamfer is a separate cut.
  const p=back.attributes.position;
  for(let i=0;i<p.count;i++)back.attributes.uv.setXY(i,p.getX(i)/32.6+.5,p.getY(i)/32.6+.5);
  part('caseback','솔리드 스크루다운 케이스백','back',back,backFinish);
  part('caseback-step','케이스백 경면 테두리','back',turn([[13.28,-6.11],[13.38,-6.065],[13.58,-5.97],
    [14.17,-5.77],[14.37,-5.60],[14.33,-5.56],[14.11,-5.70],[13.51,-5.935],[13.28,-6.11]]),steel);
  // A shallow fluted cone, with each cut fading out as it approaches
  // the chamfer and seating rim. Leave the bore circular throughout.
  const fluteProfile=[
    [14.50,-5.303,0],[14.594,-5.285,0],[14.653,-5.245,.015],
    [14.703,-5.177,.078],[14.758,-5.092,.112],[15.138,-4.474,.112],
    [15.188,-4.387,.084],[15.232,-4.311,.019],[15.251,-4.278,0],
    [15.008,-4.278,0],[14.50,-5.303,0],
  ];
  const grip=turn(fluteProfile,126*8);
  const gp=grip.attributes.position;
  for(let i=0;i<gp.count;i++){
    const row=i%fluteProfile.length, k=Math.floor(i/fluteProfile.length);
    const [radius,,depth]=fluteProfile[row];
    const factor=1+depth*(.5-.5*Math.cos(k*TAU/8))/radius;
    gp.setXY(i,gp.getX(i)*factor,gp.getY(i)*factor);
  }
  grip.computeVertexNormals();
  const cutSteel=steel.clone();
  Object.assign(cutSteel,{roughness:.323,envMapIntensity:1.17});
  part('caseback-grip','케이스백 공구 결합 홈','back',grip,cutSteel);
  part('back-gasket','케이스백 O링','back',new T.TorusGeometry(16.045,.095,12,240),mat.gasket,0,0,-3.65);
  // Concentric sleeve supports the calibre inside the much wider case.
  const sleeve=new T.Shape();
  sleeve.absarc(0,0,15.772,.069,TAU-.069,false);
  sleeve.lineTo(15.11*Math.cos(.069),-15.11*Math.sin(.069));
  sleeve.absarc(0,0,15.11,-.069,.069,true);sleeve.closePath();
  const spacer=new T.ExtrudeGeometry(sleeve,{depth:5.28,bevelSize:.035,bevelThickness:.035,bevelSegments:3,curveSegments:118});
  spacer.translate(0,0,-2.45);
  part('movement-seat','무브먼트 고정 링','case',spacer,flange);

  const axial=(id,name,g,m,x)=>{const o=part(id,name,'case',g,m,x);o.rotation.y=Math.PI/2;return o;};
  axial('crown-tube','나사식 용두 튜브',turn([[.36,0],[.89,0],[.89,4.445],[1.43,4.445],[1.43,4.70],
    [.36,4.70],[.36,4.405],[.67,4.405],[.67,4.095],[.36,4.095],[.36,3.11],[.57,3.11],[.57,2.8],[.36,2.8],[.36,0]],80),satin,15.58);
  for(const [id,x,r,section] of [['stem-seal',18.53,.415,.115],['tube-seal',19.83,.485,.13],['crown-seal',20.42,1.35,.127]]){
    axial(id,'용두 방수 패킹',new T.TorusGeometry(r,section,12,80),mat.gasket,x);
  }
  // Threaded end of the stem, captured in the crown. The train-side stem
  // ends at 19.5, inside the tube. A shoulder joins it to the wider socket.
  axial('stem-extension','용두 체결축',turn([[0,0],[.235,0],[.235,.80],[1.2,.80],[1.2,1.06],[1.57,1.06],
    [1.57,1.927],[0,1.927]],80),steel,19.505);
  const gripShape=new T.Shape();
  // Broad flutes with narrow rounded crests, cut into the skirt. The
  // clearance under each root preserves the raised face and its roll.
  const teeth=20, ridge=[[0,3.447],[.065,3.442],[.121,3.429],[.162,3.405],[.198,3.369],[.36,3.129],[.40,3.091],[.46,3.078],[.54,3.078],[.60,3.091],[.64,3.129],[.802,3.369],[.838,3.405],[.879,3.429],[.935,3.442]];
  for(let i=0;i<teeth;i++)for(const [f,r] of ridge){
    const a=(i+f)*TAU/teeth;gripShape[i||f?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a));
  }
  gripShape.closePath();
  gripShape.holes.push(new T.Path().absarc(0,0,1.69,0,TAU,true));
  const knurl=new T.ExtrudeGeometry(gripShape,{depth:1.62,bevelThickness:.09,bevelSize:.052,bevelSegments:4,curveSegments:32});
  // The machining flutes are rounded sweeps. Blend adjacent face normals
  // across the knurl while leaving its planar end faces undisturbed.
  const kp=knurl.attributes.position,kn=knurl.attributes.normal;
  const normals=new Map(),key=i=>[kp.getX(i),kp.getY(i),kp.getZ(i)].join(',');
  for(let i=0;i<kp.count;i++){
    if(Math.abs(kn.getZ(i))>.999)continue;
    const k=key(i);
    if(!normals.has(k))normals.set(k,new T.Vector3());
    normals.get(k).add(new T.Vector3().fromBufferAttribute(kn,i));
  }
  for(let i=0;i<kp.count;i++){
    if(Math.abs(kn.getZ(i))>.999)continue;
    const n=normals.get(key(i)).normalize();
    kn.setXYZ(i,n.x,n.y,n.z);
  }
  axial('crown','톱니형 스크루다운 용두',knurl,steel,20.22);
  axial('crown-collar','용두 안쪽 칼라',turn([[1.5,0],[2.7,0],[2.89,.05],[2.98,.09],[2.98,.114],[1.5,.114],[1.5,0]],96),steel,20.01);
  const die=steel.clone();
  Object.assign(die,{roughness:.206,envMapIntensity:1.025,
    roughnessMap:satin.roughnessMap,bumpMap:satin.bumpMap,bumpScale:.00032});
  const cap=axial('crown-cap','볼록한 용두 끝면',turn([[0,-.49],[1.59,-.49],[1.59,0],[2.95,0],[3.006,.015],[3.024,.045],
    [3.022,.085],[3.004,.164],[2.961,.237],[2.898,.307],[2.826,.359],[2.737,.408],
    [2.64,.446],[2.53,.483],[2.408,.503],[2.30,.51],[0,.51]],160),die,21.935);
  const {position:dp,uv:du}=cap.geometry.attributes;
  for(let i=0;i<dp.count;i++)du.setXY(i,dp.getX(i)/8+.5,dp.getY(i)/8+.5);
  const dash=extrude(rounded(1.83,.14,.065),.068,.035);
  const notch=axial('crown-dash','용두 밀폐 표시',dash,steel,22.484);
  notch.rotateZ(Math.PI/2);
  notch.position.z=-1.69;
  if(emblemHeight){
    // Original PPADA relief on the crown die, with no added brand emblem.
    const relief=new T.MeshPhysicalMaterial({color:0xe3e5e8,metalness:1,roughness:.154,
      alphaMap:emblemHeight,alphaTest:.01,transparent:true,
      displacementMap:emblemHeight,displacementScale:.11});
    // Preserve subpixel strokes in the small die. The top of the relief
    // remains opaque, with a soft transition across the foot of each ridge.
    relief.onBeforeCompile=shader=>{
      // Sample the crest independently of the satin background. Use
      // screen-pixel derivatives on the die, even between mesh vertices.
      const basis='varying vec3 punchX; varying vec3 punchY;\n';
      shader.vertexShader=basis+shader.vertexShader.replace('#include <defaultnormal_vertex>',`
        #include <defaultnormal_vertex>
        punchX=normalize(normalMatrix[0]);
        punchY=normalize(normalMatrix[1]);`);
      shader.fragmentShader=basis+shader.fragmentShader
        .replace('#include <alphamap_fragment>',`
          #include <alphamap_fragment>
          diffuseColor.a=smoothstep(.015,.245,diffuseColor.a);`)
        .replace('#include <normal_fragment_maps>',`
          vec2 off=vec2(.0021,0.);
          float u=texture2D(alphaMap,vAlphaMapUv+off,1.05).g-texture2D(alphaMap,vAlphaMapUv-off,1.05).g;
          float v=texture2D(alphaMap,vAlphaMapUv+off.yx,1.05).g-texture2D(alphaMap,vAlphaMapUv-off.yx,1.05).g;
          normal=normalize(normal-1.08*(punchX*u+punchY*v));`);
    };
    const stamp=axial('crown-relief','PPADA 용두 부조',new T.PlaneGeometry(3.66,3.66,248,248),relief,22.45);
    stamp.rotateZ(Math.PI/2);
    stamp.position.z=.38;
  }
}
