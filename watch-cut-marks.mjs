// Closed cutter profiles from our 4 by 6 stroke grid. Each glyph has an outside loop
// followed by any islands. Coordinates are interleaved x, y in grid units.
const cuts={
  "P":[[0.0,6.385,3.0,6.385,3.272,6.272,4.272,5.272,4.385,5.0,4.385,4.0,4.272,3.728,3.272,2.728,3.0,2.615,0.385,2.615,0.385,0.0,0.272,-0.272,0.0,-0.385,-0.272,-0.272,-0.385,0.0,-0.385,6.0,-0.272,6.272],[0.385,3.385,2.841,3.385,3.615,4.159,3.615,4.841,2.841,5.615,0.385,5.615]],
  "A":[[1.077,2.015,0.365,-0.122,0.172,-0.344,-0.122,-0.365,-0.344,-0.172,-0.365,0.122,1.635,6.122,1.828,6.344,2.122,6.365,2.365,6.122,4.365,0.122,4.344,-0.172,4.122,-0.365,3.828,-0.344,3.635,-0.122,2.923,2.015],[2.666,2.785,2.0,4.783,1.334,2.785]],
  "D":[[-0.385,0.0,-0.385,6.0,-0.272,6.272,0.0,6.385,2.5,6.385,2.772,6.272,4.272,4.772,4.385,4.5,4.385,1.5,4.272,1.228,2.772,-0.272,2.5,-0.385,0.0,-0.385,-0.272,-0.272],[0.385,0.385,2.341,0.385,3.615,1.659,3.615,4.341,2.341,5.615,0.385,5.615]],
  "U":[[3.0,-0.385,1.0,-0.385,0.728,-0.272,-0.272,0.728,-0.385,1.0,-0.385,6.0,-0.272,6.272,0.0,6.385,0.272,6.272,0.385,6.0,0.385,1.159,1.159,0.385,2.841,0.385,3.615,1.159,3.615,6.0,3.728,6.272,4.0,6.385,4.272,6.272,4.385,6.0,4.385,1.0,4.272,0.728,3.272,-0.272]],
  "T":[[2.272,-0.272,2.0,-0.385,1.728,-0.272,1.615,0.0,1.615,5.615,0.0,5.615,-0.272,5.728,-0.385,6.0,-0.272,6.272,0.0,6.385,4.0,6.385,4.272,6.272,4.385,6.0,4.272,5.728,4.0,5.615,2.385,5.615,2.385,0.0]],
  "O":[[1.0,-0.385,0.728,-0.272,-0.272,0.728,-0.385,1.0,-0.385,5.0,-0.272,5.272,0.728,6.272,1.0,6.385,3.0,6.385,3.272,6.272,4.272,5.272,4.385,5.0,4.385,1.0,4.272,0.728,3.272,-0.272,3.0,-0.385],[0.385,1.159,1.159,0.385,2.841,0.385,3.615,1.159,3.615,4.841,2.841,5.615,1.159,5.615,0.385,4.841]],
  "M":[[-0.236,6.287,0.0,6.385,0.272,6.272,2.0,3.694,3.728,6.272,4.0,6.385,4.272,6.272,4.385,6.0,4.385,0.0,4.272,-0.272,4.0,-0.385,3.728,-0.272,3.615,0.0,3.615,4.728,2.32,2.786,2.214,2.68,2.076,2.622,1.924,2.622,1.786,2.68,1.68,2.786,0.385,4.728,0.385,0.0,0.272,-0.272,0.0,-0.385,-0.272,-0.272,-0.385,0.0,-0.385,6.0,-0.378,6.076]],
  "I":[[3.272,0.272,3.385,0.0,3.272,-0.272,3.0,-0.385,1.0,-0.385,0.728,-0.272,0.615,0.0,0.728,0.272,1.0,0.385,1.615,0.385,1.615,5.615,1.0,5.615,0.728,5.728,0.615,6.0,0.728,6.272,1.0,6.385,3.0,6.385,3.272,6.272,3.385,6.0,3.272,5.728,3.0,5.615,2.385,5.615,2.385,0.385,3.0,0.385]],
  "C":[[1.0,-0.385,0.728,-0.272,-0.272,0.728,-0.385,1.0,-0.385,5.0,-0.272,5.272,0.728,6.272,1.0,6.385,3.0,6.385,3.272,6.272,4.272,5.272,4.385,5.0,4.272,4.728,4.0,4.615,3.728,4.728,2.841,5.615,1.159,5.615,0.385,4.841,0.385,1.159,1.159,0.385,2.841,0.385,3.728,1.272,4.0,1.385,4.272,1.272,4.385,1.0,4.272,0.728,3.272,-0.272,3.0,-0.385]],
  "J":[[0.728,-0.272,-0.272,0.728,-0.385,1.0,-0.272,1.272,0.0,1.385,0.272,1.272,1.159,0.385,1.841,0.385,2.615,1.159,2.615,5.615,1.0,5.615,0.728,5.728,0.615,6.0,0.728,6.272,1.0,6.385,4.0,6.385,4.272,6.272,4.385,6.0,4.272,5.728,4.0,5.615,3.385,5.615,3.385,1.0,3.272,0.728,2.272,-0.272,2.0,-0.385,1.0,-0.385]],
  "E":[[-0.385,0.0,-0.385,6.0,-0.272,6.272,0.0,6.385,4.0,6.385,4.272,6.272,4.385,6.0,4.272,5.728,4.0,5.615,0.385,5.615,0.385,3.385,3.0,3.385,3.272,3.272,3.385,3.0,3.272,2.728,3.0,2.615,0.385,2.615,0.385,0.385,4.0,0.385,4.272,0.272,4.385,0.0,4.272,-0.272,4.0,-0.385,0.0,-0.385,-0.272,-0.272]],
  "W":[[1.656,3.172,1.878,3.365,2.122,3.365,2.344,3.172,2.875,1.592,3.62,6.063,3.776,6.313,4.063,6.38,4.313,6.224,4.38,5.937,3.38,-0.063,3.344,-0.172,3.224,-0.313,3.122,-0.365,2.937,-0.38,2.828,-0.344,2.687,-0.224,2.0,1.783,1.313,-0.224,1.172,-0.344,1.063,-0.38,0.878,-0.365,0.776,-0.313,0.656,-0.172,-0.38,5.937,-0.313,6.224,-0.063,6.38,0.224,6.313,0.38,6.063,1.125,1.592]],
  "L":[[4.272,0.272,4.385,0.0,4.272,-0.272,4.0,-0.385,0.0,-0.385,-0.272,-0.272,-0.385,0.0,-0.385,6.0,-0.272,6.272,0.0,6.385,0.272,6.272,0.385,6.0,0.385,0.385,4.0,0.385]],
  "S":[[0.0,1.385,0.272,1.272,1.159,0.385,2.841,0.385,3.615,1.159,3.615,1.841,2.841,2.615,1.0,2.615,0.728,2.728,-0.272,3.728,-0.385,4.0,-0.385,5.0,-0.272,5.272,0.728,6.272,1.0,6.385,3.0,6.385,3.272,6.272,4.272,5.272,4.385,5.0,4.272,4.728,4.0,4.615,3.728,4.728,2.841,5.615,1.159,5.615,0.385,4.841,0.385,4.159,1.159,3.385,3.0,3.385,3.272,3.272,4.272,2.272,4.385,2.0,4.385,1.0,4.272,0.728,3.272,-0.272,3.0,-0.385,1.0,-0.385,0.728,-0.272,-0.272,0.728,-0.385,1.0,-0.272,1.272]],
  "0":[[1.0,-0.385,0.728,-0.272,-0.272,0.728,-0.385,1.0,-0.385,5.0,-0.272,5.272,0.728,6.272,1.0,6.385,3.0,6.385,3.272,6.272,4.272,5.272,4.385,5.0,4.385,1.0,4.272,0.728,3.272,-0.272,3.0,-0.385],[0.385,1.159,1.159,0.385,2.841,0.385,3.615,1.159,3.615,4.841,2.841,5.615,1.159,5.615,0.385,4.841]],
  "2":[[4.385,0.0,4.272,-0.272,4.0,-0.385,0.0,-0.385,-0.272,-0.272,-0.385,0.0,-0.272,0.272,3.615,4.159,3.615,4.841,2.841,5.615,1.159,5.615,0.272,4.728,0.0,4.615,-0.272,4.728,-0.385,5.0,-0.272,5.272,0.728,6.272,1.0,6.385,3.0,6.385,3.272,6.272,4.272,5.272,4.385,5.0,4.385,4.0,4.272,3.728,0.929,0.385,4.0,0.385,4.272,0.272]],
  "3":[[-0.272,0.728,-0.385,1.0,-0.272,1.272,0.0,1.385,0.272,1.272,1.159,0.385,2.841,0.385,3.615,1.159,3.615,1.841,2.841,2.615,1.5,2.615,1.228,2.728,1.115,3.0,1.228,3.272,1.5,3.385,2.841,3.385,3.615,4.159,3.615,4.841,2.841,5.615,1.159,5.615,0.272,4.728,0.0,4.615,-0.272,4.728,-0.385,5.0,-0.272,5.272,0.728,6.272,1.0,6.385,3.0,6.385,3.272,6.272,4.272,5.272,4.385,5.0,4.385,4.0,4.272,3.728,3.544,3.0,4.272,2.272,4.385,2.0,4.385,1.0,4.272,0.728,3.272,-0.272,3.0,-0.385,1.0,-0.385,0.728,-0.272]],
  "1":[[3.272,0.272,3.385,0.0,3.272,-0.272,3.0,-0.385,1.0,-0.385,0.728,-0.272,0.615,0.0,0.728,0.272,1.0,0.385,1.615,0.385,1.615,5.071,1.272,4.728,1.0,4.615,0.728,4.728,0.615,5.0,0.728,5.272,1.728,6.272,2.0,6.385,2.272,6.272,2.385,6.0,2.385,0.385,3.0,0.385]],
  "G":[[1.0,-0.385,0.728,-0.272,-0.272,0.728,-0.385,1.0,-0.385,5.0,-0.272,5.272,0.728,6.272,1.0,6.385,3.0,6.385,3.272,6.272,4.272,5.272,4.385,5.0,4.272,4.728,4.0,4.615,3.728,4.728,2.841,5.615,1.159,5.615,0.385,4.841,0.385,1.159,1.159,0.385,2.841,0.385,3.615,1.159,3.615,2.365,2.35,2.365,2.078,2.478,1.965,2.75,2.078,3.022,2.35,3.135,4.0,3.135,4.272,3.022,4.385,2.75,4.385,1.0,4.272,0.728,3.272,-0.272,3.0,-0.385]],
  "N":[[-0.37,6.037,-0.272,6.272,-0.214,6.32,0.0,6.385,0.272,6.272,3.615,1.272,3.615,6.0,3.728,6.272,4.0,6.385,4.272,6.272,4.385,6.0,4.385,0.0,4.272,-0.272,4.214,-0.32,3.924,-0.378,3.68,-0.214,0.385,4.728,0.385,0.0,0.272,-0.272,0.0,-0.385,-0.272,-0.272,-0.385,0.0]],
  "V":[[2.344,-0.172,2.122,-0.365,1.878,-0.365,1.635,-0.122,-0.365,5.878,-0.344,6.172,-0.122,6.365,0.172,6.344,0.365,6.122,2.0,1.217,3.635,6.122,3.828,6.344,4.122,6.365,4.344,6.172,4.365,5.878]],
  "R":[[4.214,-0.32,3.924,-0.378,3.68,-0.214,1.794,2.615,0.385,2.615,0.385,0.0,0.272,-0.272,0.0,-0.385,-0.272,-0.272,-0.385,0.0,-0.385,6.0,-0.272,6.272,0.0,6.385,3.0,6.385,3.272,6.272,4.272,5.272,4.385,5.0,4.385,4.0,4.272,3.728,3.272,2.728,3.0,2.615,2.719,2.615,4.32,0.214,4.378,-0.076],[0.385,3.385,2.841,3.385,3.615,4.159,3.615,4.841,2.841,5.615,0.385,5.615]],
  ".":[[0.16,0.385,0.432,0.272,0.545,0.0,0.432,-0.272,0.1,-0.385,-0.172,-0.272,-0.285,0.0,-0.172,0.272]],
  "H":[[-0.272,6.272,0.0,6.385,0.272,6.272,0.385,6.0,0.385,3.385,3.615,3.385,3.615,6.0,3.728,6.272,4.0,6.385,4.272,6.272,4.385,6.0,4.385,0.0,4.272,-0.272,4.0,-0.385,3.728,-0.272,3.615,0.0,3.615,2.615,0.385,2.615,0.385,0.0,0.272,-0.272,0.0,-0.385,-0.272,-0.272,-0.385,0.0,-0.385,6.0]],
  "Y":[[2.272,-0.272,2.0,-0.385,1.728,-0.272,1.615,0.0,1.615,2.883,-0.32,5.786,-0.378,6.076,-0.214,6.32,0.076,6.378,0.32,6.214,2.0,3.694,3.68,6.214,3.924,6.378,4.214,6.32,4.378,6.076,4.32,5.786,2.385,2.883,2.385,0.0]],
  "-":[[3.7,3.385,3.972,3.272,4.085,3.0,3.972,2.728,3.7,2.615,0.3,2.615,0.028,2.728,-0.085,3.0,0.028,3.272,0.3,3.385]],
  "5":[[-0.264,0.52,-0.385,0.788,-0.28,1.064,-0.012,1.185,0.264,1.08,1.003,0.385,2.941,0.385,3.615,1.059,3.615,2.241,3.041,2.815,0.0,2.815,-0.272,2.928,-0.385,3.2,-0.385,6.0,-0.272,6.272,0.0,6.385,4.0,6.385,4.272,6.272,4.385,6.0,4.272,5.728,4.0,5.615,0.385,5.615,0.385,3.585,3.2,3.585,3.472,3.472,4.272,2.672,4.385,2.4,4.385,0.9,4.272,0.628,3.372,-0.272,3.1,-0.385,0.85,-0.385,0.586,-0.28]],
  "&":[[2.272,-0.272,2.0,-0.385,1.0,-0.385,0.728,-0.272,-0.272,0.728,-0.385,1.0,-0.383,2.093,-0.272,2.322,0.703,3.106,-0.278,4.134,-0.385,4.4,-0.385,5.161,-0.264,5.43,0.636,6.28,0.9,6.385,2.11,6.385,2.372,6.272,3.279,5.315,3.385,5.05,3.383,4.407,3.272,4.178,1.841,3.029,2.978,1.838,3.699,2.741,3.957,2.883,4.241,2.801,4.383,2.543,4.301,2.259,3.514,1.276,4.478,0.266,4.585,-0.009,4.466,-0.278,4.191,-0.385,3.922,-0.266,3.029,0.67],[2.615,4.635,2.615,4.897,1.934,5.615,1.053,5.615,0.385,4.984,0.385,4.554,1.307,3.589],[0.385,1.865,0.385,1.159,1.159,0.385,1.815,0.385,2.492,1.232,1.237,2.547]],
};


// Split the planar rear cap along its existing boundary. Shared internal
// triangle edges cancel. This retains the exact outline of a bevel, even if
// the offset of the original profile was nonzero.
function boundaries(T,g,z) {
  const v=g.attributes.position, edges=new Map(), keep=[];
  const key=i=>v.getX(i)+','+v.getY(i);
  for(let i=0;i<v.count;i+=3){
    if([0,1,2].some(k=>Math.abs(v.getZ(i+k)-z)>1e-6)){
      keep.push(i,i+1,i+2);continue;
    }
    for(let j=0;j<3;j++){
      const a=i+j,b=i+(j+1)%3,from=key(a),to=key(b);
      if(!edges.delete(to+'>'+from))edges.set(from+'>'+to,{a,from,to});
    }
  }
  const next=new Map([...edges.values()].map(e=>[e.from,e])),loops=[];
  while(next.size){
    const loop=[];
    let edge=next.values().next().value;
    while(edge&&next.delete(edge.from)){
      loop.push(new T.Vector2(v.getX(edge.a),v.getY(edge.a)));
      edge=next.get(edge.to);
    }
    if(loop.length>2)loops.push(loop);
  }
  const area=s=>Math.abs(T.ShapeUtils.area(s));
  loops.sort((a,b)=>area(b)-area(a));
  return {keep,loops};
}

// Curved punches for the framed calibre number. The two loops of the
// zero bound a steel island. All coordinates use the same grid as the type.
function figurePaths(T,c){
  const loop=(x,y,curves)=>{
    const p=new T.Path();p.moveTo(x,y);
    for(const s of curves)if(s.length===2)p.lineTo(...s);else p.bezierCurveTo(...s);
    p.closePath();
    const points=p.getPoints(9);
    points.pop();
    return points.flatMap(v=>[v.x,v.y]);
  };
  if(c==='0'){
    const oval=(a,b)=>Array.from({length:64},(_,i)=>{
      const t=i*Math.PI/32;
      return [2+a*Math.cos(t),3+b*Math.sin(t)];
    }).flat();
    return [oval(2.42,3.4),oval(1.55,2.57)];
  }
  if(c==='2')return [loop(-.36,4.33,[
    [-.27,5.65,.64,6.41,2.08,6.41],[3.50,6.41,4.35,5.64,4.35,4.57],
    [4.35,3.24,3.43,2.68,2.23,1.81],[1.54,1.32,1.07,.87,.83,.47],
    [4.39,.47],[4.39,-.37],[-.36,-.37],[-.36,.84,.67,1.74,1.78,2.55],
    [2.85,3.34,3.45,3.71,3.45,4.48],[3.45,5.18,2.94,5.61,2.08,5.61],
    [1.18,5.61,.62,5.14,.53,4.33]
  ])];
  if(c==='3')return [loop(-.29,4.65,[
    [-.13,5.78,.79,6.4,2.09,6.4],[3.38,6.4,4.21,5.66,4.21,4.69],
    [4.21,3.99,3.90,3.48,3.18,3.13],[4,2.93,4.42,2.35,4.42,1.55],
    [4.42,.31,3.43,-.41,2.01,-.41],[.59,-.41,-.31,.27,-.41,1.49],
    [.47,1.49],[.61,.76,1.07,.39,2,.39],[2.97,.39,3.51,.86,3.51,1.57],
    [3.51,2.32,2.85,2.72,1.96,2.72],[1.4,2.72],[1.4,3.51],[1.93,3.51],
    [2.75,3.51,3.32,3.96,3.32,4.61],[3.32,5.23,2.85,5.61,2.06,5.61],
    [1.19,5.61,.68,5.28,.58,4.65]
  ])];
  return cuts[c];
}

function textPaths(T,{text,r,angle,h,frame=false}) {
  const units=h/6,advance=5.78*units, width=(text.length-1)*advance+4*units;
  const polar=(x,y)=>{
    const a=angle*Math.PI/180+x/r;
    return new T.Vector2((r+y)*Math.cos(a),(r+y)*Math.sin(a));
  };
  const paths=[];
  [...text].forEach((c,i)=>{
    if(c===' ')return;
    const loops=(frame?figurePaths(T,c):cuts[c]).map(coords=>{
      const points=[];
      for(let k=0;k<coords.length;k+=2)
        points.push(polar(i*advance+coords[k]*units-width*.5,(coords[k+1]-3)*units));
      return points;
    });
    paths.push(loops);
  });
  if(frame){
    const rounded=(x,y,rad)=>{
      const loop=[];
      for(let a=0;a<4;a++){
        const u=(a===0||a===3?1:-1)*(x-rad),v=(a<2?1:-1)*(y-rad);
        for(let i=0;i<=5;i++){
          const t=(a+i/5)*Math.PI/2;
          loop.push(polar(u+Math.cos(t)*rad,v+Math.sin(t)*rad));
        }
        if(a%2===0)for(let i=1;i<18;i++)loop.push(polar(u*(1-2*i/18),a===0?y:-y));
      }
      return loop;
    };
    paths.unshift([rounded(width/2+.28,h/2+.235,.17),rounded(width/2+.193,h/2+.148,.083)]);
  }
  return paths;
}

// z is negative on the viewing side. A steel shoulder remains around the
// cut. Gold only fills the bottom of the groove, below the original face.
export function engravePlate(T,node,lines,gold,wall) {
  const g=node.geometry;
  g.computeBoundingBox();
  const z=g.boundingBox.min.z, {keep,loops}=boundaries(T,g,z);
  const [perimeter,...holes]=loops;
  const face=[],floors=[],bevels=[],shoulders=[];
  const fill=(target,rim,openings,depth)=>{
    const pts=[rim,...openings].flat();
    const indices=T.ShapeUtils.triangulateShape(rim.slice(),openings.map(o=>o.slice()));
    for(const [a,b,c] of indices)for(const i of [a,c,b])target.push(pts[i].x,pts[i].y,depth);
  };
  for(const line of lines){
    const paths=textPaths(T,line);
    const depth=Math.min(.056,line.h*.092);
    for(const [i,[outside,...islands]] of paths.entries()){
      const frame=i===0&&line.frame;
      if(!line.frame||frame)holes.push(outside);
      for(const island of islands)
        fill(face,island,frame?paths.slice(1).map(p=>p[0]):[],z);
      // Polar lettering reverses the stroke coordinates. A frame has the
      // same initial winding on both loops, unlike a counter inside a zero.
      const oriented=(loop,cw)=>T.ShapeUtils.isClockWise(loop)===cw?loop:loop.slice().reverse();
      const shape=new T.Shape(oriented(outside,true));
      for(const island of islands)shape.holes.push(new T.Path(oriented(island,false)));
      // Offset the floor inwards to give the cut a small light-catching lip.
      const size=frame ? .021 : Math.min(line.h*.036,depth*.414);
      const cavity=new T.ExtrudeGeometry(shape,{depth:.001,bevelSize:size,
        bevelThickness:depth,bevelOffset:-size,bevelSegments:2});
      const pos=cavity.attributes.position;
      for(let j=0;j<pos.count;j+=3){
        const heights=[pos.getZ(j),pos.getZ(j+1),pos.getZ(j+2)];
        if(Math.max(...heights)>.00001||Math.min(...heights)>-.00001)continue;
        // Leave a narrow reflective lip at the shoulder of the cut. A
        // deeper satin wall joins the lip to the recessed gilded floor.
        const out=Math.max(...heights)<-.95*depth?floors:
          Math.min(...heights)>-.95*depth?shoulders:bevels;
        for(let k=j;k<j+3;k++){
          const t=-pos.getZ(k)/depth;
          const offset=t>.1&&t<.95 ? .18 : t;
          out.push(pos.getX(k),pos.getY(k),z+depth*offset);
        }
      }
      cavity.dispose();
    }
  }
  fill(face,perimeter,holes,z);
  const geo=new T.BufferGeometry();
  for(const [name,src] of Object.entries(g.attributes)){
    const values=[];
    for(const i of keep)for(let k=0;k<src.itemSize;k++)values.push(src.array[i*src.itemSize+k]);
    for(let i=0;i<face.length;i+=3){
      if(name==='position')values.push(face[i],face[i+1],z);
      if(name==='uv')values.push(face[i],face[i+1]);
      if(name==='normal')values.push(0,0,-1);
    }
    geo.setAttribute(name,new T.Float32BufferAttribute(values,src.itemSize));
  }
  geo.parameters=g.parameters;
  geo.computeBoundingBox();geo.computeBoundingSphere();
  node.geometry=geo;
  const inlay=new T.BufferGeometry();
  inlay.setAttribute('position',new T.Float32BufferAttribute(floors.concat(bevels,shoulders),3));
  const uv=[];
  for(let i=0;i<inlay.attributes.position.count;i++)uv.push(inlay.attributes.position.getX(i),inlay.attributes.position.getY(i));
  inlay.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  inlay.computeVertexNormals();
  // Retain sharp shoulders at the floor. Average normals only across
  // gently curving wall segments, keeping the punch corners crisp.
  const {position:p,normal:n}=inlay.attributes;
  const groups=new Map();
  for(let i=floors.length/3;i<p.count;i++){
    const key=[p.getX(i),p.getY(i),p.getZ(i)].join(',');
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push([i,new T.Vector3().fromBufferAttribute(n,i)]);
  }
  for(const shared of groups.values())for(const [i,a] of shared){
    const avg=new T.Vector3();
    for(const [,b] of shared)if(a.dot(b)>.925)avg.add(b);
    avg.normalize();
    n.setXYZ(i,avg.x,avg.y,avg.z);
  }
  inlay.addGroup(0,floors.length/3,0);
  inlay.addGroup(floors.length/3,bevels.length/3,1);
  inlay.addGroup((floors.length+bevels.length)/3,shoulders.length/3,2);
  const flank=wall.clone();
  flank.color.set(0x634024);
  flank.roughness=.395;
  flank.envMapIntensity=.77;
  const plug=new T.Mesh(inlay,[gold,flank,wall]);
  plug.name='recessed-inscription';plug.userData.lines=lines;node.add(plug);
}
