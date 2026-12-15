// Section dimensions are a reconstruction in scene millimetres.
// Each half of the screw crown terminates at the wall of the driver slot.
// The slot floor is part of the screw, so the recess remains visible at grazing angles.
export function screwHeadGeometry(T, r) {
  const w = .105 * r, base = .058, count = 48;
  const profile = [[r,base],[r,.113],[.94*r,.155],[.88*r,.183],[.83*r,.198],[.77*r,.205],[.48*r,.212],[w,.216]];
  const pos=[], idx=[], slot=[];
  const vertex=(x,y,z)=>{pos.push(x,y,z);return pos.length/3-1;};
  const join=(a,b,c,d)=>idx.push(a,b,d,b,c,d);
  for (const sign of [1,-1]) {
    const rows=[];
    for (const [radius,z] of profile) {
      const min=Math.asin(w/radius), row=[];
      for (let i=0;i<=count;i++) {
        const a=min+(Math.PI-2*min)*i/count;
        row.push(vertex(sign*radius*Math.cos(a),sign*radius*Math.sin(a),z));
      }
      const prev=rows.at(-1);
      if(prev) for(let i=0;i<count;i++) join(prev[i],prev[i+1],row[i+1],row[i]);
      rows.push(row);
    }
    // Separate vertices keep the lip sharp against the rounded screw head.
    const wall=rows.slice(1).map(row=>row[0]).concat(rows.slice(1,-1).reverse().map(row=>row[count]));
    let prev;
    for(const id of wall){
      const x=pos[3*id],z=pos[3*id+2],land=.029*r;
      const lo=vertex(x,sign*(w-land),base);
      const lip=vertex(x,sign*(w-land),z-land);
      const hi=vertex(x,sign*w,z);
      const rim=vertex(x,sign*(w-land),z-land);
      if(prev){
        slot.push(lo,prev[0],lip,prev[0],prev[1],lip);
        idx.push(rim,prev[2],hi,prev[2],prev[3],hi);
      }
      prev=[lo,lip,rim,hi];
    }
  }
  // Turned underside with a short cylindrical land. Only the slot exposes its flat top.
  const a0=Math.asin(w/r);
  const azimuths=[];
  for(const a of [0,Math.PI]){
    for(let i=0;i<=count;i++)azimuths.push(a+a0+(Math.PI-2*a0)*i/count);
    azimuths.push(a+Math.PI);
  }
  const bottom=vertex(0,0,0), rim=[], lower=[], upper=[];
  for(const a of azimuths){
    const x=r*Math.cos(a),y=r*Math.sin(a);
    rim.push(vertex(x*.96,y*.96,0));
    lower.push(vertex(x,y,.012));
    upper.push(vertex(x,y,base));
  }
  for(let i=0;i<rim.length;i++){
    const j=(i+1)%rim.length;
    idx.push(bottom,rim[j],rim[i]);
    join(rim[i],rim[j],lower[j],lower[i]);
    join(lower[i],lower[j],upper[j],upper[i]);
  }
  const floor=[0,count,count+1,count+2,2*count+2,2*count+3].map(i=>{
    const v=upper[i];return vertex(pos[v*3],pos[v*3+1],base);
  });
  const centre=vertex(0,0,base);
  for(let i=0;i<floor.length;i++)slot.push(centre,floor[i],floor[(i+1)%floor.length]);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  const uv=[];
  for(let i=0;i<pos.length;i+=3)uv.push(.5+.5*pos[i]/r,.5+.5*pos[i+1]/r);
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(idx.concat(slot));
  g.addGroup(0,idx.length,0);
  g.addGroup(idx.length,slot.length,1);
  g.computeVertexNormals();
  return g;
}

// The hub in the manufacturer's rear view shows three swept facets around
// a dark central socket. This reconstruction keeps the same bearing envelope.
export function rotorCapGeometry(T,r) {
  const count=120, period=2*Math.PI/3;
  const vertices=[],uv=[],metal=[],recess=[];
  const vertex=(radius,a,z)=>{
    const x=radius*Math.cos(a),y=radius*Math.sin(a);
    uv.push(.5+.5*x/r,.5+.5*y/r);
    vertices.push(x,y,z);
    return vertices.length/3-1;
  };
  // Turn the underside, a narrow polished rim and the recessed socket floor.
  const rings=[[.01,0],[.94,0],[1,.036],[1,.115],[.97,.16],[.92,.17],
    [.90,.145],[.90,.071],[.32,.071],[.27,.058],[.01,.058]];
  let prev;
  for(const [j,[f,z]] of rings.entries()){
    const row=Array.from({length:count},(_,i)=>vertex(f*r,i*2*Math.PI/count,z));
    if(prev)for(let i=0;i<count;i++){
      const k=(i+1)%count, faces=j>=7?recess:metal;
      faces.push(prev[i],prev[k],row[k],prev[i],row[k],row[i]);
    }
    if(j===0||j===rings.length-1){
      const centre=vertex(0,0,z);
      for(let i=0;i<count;i++){
        const k=(i+1)%count;
        if(j===0)metal.push(centre,row[k],row[i]);
        else recess.push(centre,row[i],row[k]);
      }
    }
    prev=row;
  }
  for(let wing=0;wing<3;wing++){
    const rows=[],steps=38;
    for(const [f,h] of [[.272,.057],[.312,.17],[.36,.20],[.44,.206],[.52,.211],[.60,.214],[.68,.213],[.77,.208],[.87,.186],[.899,.069]]){
      const row=[];
      for(let i=0;i<=steps;i++){
        // Sweep each channel from the hub out to the polished rim.
        const sweep=.44*f+1.22*(f-.6)**2;
        const t=i/steps, a=period*(wing+t)+sweep+(.5-t)*.065/f;
        row.push(vertex(f*r,a,h+(h>.10 ? .068*(.5-t)+.012*Math.sin(t*Math.PI) : 0)));
      }
      const last=rows.at(-1);
      if(last)for(let i=0;i<steps;i++)
        metal.push(last[i],row[i],row[i+1],last[i],row[i+1],last[i+1]);
      rows.push(row);
    }
    for(const side of [0,steps]){
      let last;
      for(const row of rows){
        const hi=row[side],x=vertices[3*hi],y=vertices[3*hi+1];
        const lo=vertex(Math.hypot(x,y),Math.atan2(y,x),.056);
        if(last){
          const face=[last.lo,lo,hi,last.lo,hi,last.hi];
          recess.push(...(side===0?face:face.reverse()));
        }
        last={hi,lo};
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(metal.concat(recess));
  g.addGroup(0,metal.length,0);g.addGroup(metal.length,recess.length,1);
  g.computeVertexNormals();
  return g;
}

// The first band is the shadowed clearance at the head. The second is
// the bright outer chamfer cut into the surrounding bridge.
export function countersink(T,r,depth=0) {
  const section=[[r+.015,0],[r+.021,.068],[r+.044,.068],
    [r+.126,.176],[r+.144,.176],[r+.185,.115],[r+.185,0],[r+.015,0]];
  const g=new T.LatheGeometry(section.reverse().map(([x,z])=>new T.Vector2(x,z+depth)),56);
  g.rotateX(Math.PI/2);
  const faces=[[],[]];
  for(let i=0;i<g.index.count;i++){
    const band=Math.floor(i/6)%(section.length-1);
    faces[band>=5?0:1].push(g.index.getX(i));
  }
  g.setIndex(faces.flat());
  g.addGroup(0,faces[0].length,0);
  g.addGroup(faces[0].length,faces[1].length,1);
  return g;
}

// Slender opposing arms spring over the cap, leaving a round opening.
export function balanceRetainer(T) {
  const s=new T.Shape();
  // Opposing flared spring ends with slotted pads. The shoulder follows the
  // endstone's edge, leaving a clear opening over the centre of the jewel.
  s.moveTo(.795,-.164);s.lineTo(.795,.164);s.lineTo(.703,.164);
  s.quadraticCurveTo(.572,.063,.433,.131);
  s.bezierCurveTo(.252,.51,-.252,.51,-.433,.131);
  s.quadraticCurveTo(-.572,.063,-.703,.164);
  s.lineTo(-.795,.164);s.lineTo(-.795,-.164);s.lineTo(-.703,-.164);
  s.quadraticCurveTo(-.572,-.063,-.433,-.131);
  s.bezierCurveTo(-.252,-.51,.252,-.51,.433,-.131);
  s.quadraticCurveTo(.572,-.063,.703,-.164);s.closePath();
  const h=new T.Path();h.absarc(0,0,.303,0,2*Math.PI,true);s.holes.push(h);
  for(const sign of [-1,1]){
    const slot=new T.Path();
    slot.absellipse(sign*.63,0,.112,.044,0,2*Math.PI,true);
    s.holes.push(slot);
  }
  const g=new T.ExtrudeGeometry(s,{depth:.035,bevelEnabled:true,
    bevelSize:.014,bevelThickness:.007,bevelSegments:2,curveSegments:24});
  g.rotateZ(.19);
  return g;
}

// Convex ruby around an oil sink, polished seat and thin raised gold lip.
// Local z = 0 is the rear face of the bridge, positive z enters the bridge.
export function jewelMount(T, radius) {
  const turned=profile=>{
    const g=new T.LatheGeometry(profile.map(([r,z])=>new T.Vector2(r,z)),48);
    g.rotateX(Math.PI/2);return g;
  };
  const r=radius;
  return {
    jewel:turned([[.078,.012],[.14,-.016],[r*.70,-.025],[r-.028,-.014],[r,.005],
      [r,.078],[r-.016,.093],[.11,.093],[.078,.065],[.078,.012]]),
    seat:turned([[r+.005,-.012],[r+.07,-.012],[r+.116,.02],[r+.116,.097],
      [r+.005,.097],[r+.005,-.012]]),
    lip:turned([[r+.006,-.016],[r+.074,-.081],[r+.093,-.092],[r+.107,-.092],
      [r+.139,-.067],[r+.172,-.016],[r+.201,-.008],[r+.205,-.001],
      [r+.121,-.001],[r+.075,-.016],[r+.006,-.016]]),
  };
}

export function finishRadial(g, diameter) {
  const {position:p,uv}=g.attributes;
  for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/diameter+.5,p.getY(i)/diameter+.5);
  return g;
}
