// Cabinet-scale representation. Coordinates in the silhouette use ordinary UV
// orientation, including the vertical flip from the source image's pixel grid.
function rim(T,p,limit) {
  const a=[];
  for(let i=0;i+1<(p.outline?.length||0);i+=2) {
    const v=new T.Vector2(p.outline[i]/4095,1-p.outline[i+1]/4095);
    if(!a.length||!a.at(-1).equals(v))a.push(v);
  }
  if(a.length>1&&a[0].equals(a.at(-1)))a.pop();
  if(a.length<3) return Array.from({length:24},(_,i)=>
    new T.Vector2(.5+.5*Math.cos(i*Math.PI/12),.5+.5*Math.sin(i*Math.PI/12)));
  // Remove least significant corners, keeping extrema and avoiding cuts through narrow limbs.
  const area=(u,v,w)=>(v.x-u.x)*(w.y-u.y)-(v.y-u.y)*(w.x-u.x);
  const fixed=new Set();
  for(const k of ['x','y'])for(const s of [-1,1])
    fixed.add(a.reduce((u,v)=>s*u[k]>s*v[k]?u:v));
  while(a.length>limit){
    const n=a.length;
    let best=Infinity,index=-1;
    for(let i=0;i<n;i++){
      const q=a[i];if(fixed.has(q))continue;
      const u=a[(i+n-1)%n],v=a[(i+1)%n],d=area(u,q,v),s=d<0?-1:1;
      if(Math.abs(d)>=best)continue;
      let blocked=false;
      for(const t of a){
        if(t===u||t===q||t===v)continue;
        if(s*area(u,q,t)>=0&&s*area(q,v,t)>=0&&s*area(v,u,t)>=0){blocked=true;break}
      }
      if(!blocked){best=Math.abs(d);index=i}
    }
    if(index<0)break;
    a.splice(index,1);
  }
  if(T.ShapeUtils.isClockWise(a))a.reverse();
  return a;
}

// Bisect shared edges in descending length order. Unlike a radial fan this
// preserves concave shapes and gives the height map samples inside each lobe.
function inflate(points,faces,w,h,steps){
  for(let n=0;n<steps;n++){
    const edges=new Map();
    let longest=0,pair;
    for(let i=0;i<faces.length;i++)for(let j=0;j<3;j++){
      const a=faces[i][j],b=faces[i][(j+1)%3],other=edges.get(b*1024+a);
      if(!other){edges.set(a*1024+b,[i,j]);continue}
      const x=(points[a].x-points[b].x)*w,y=(points[a].y-points[b].y)*h;
      if(x*x+y*y>longest){longest=x*x+y*y;pair=[other,[i,j]]}
    }
    if(!pair)break;
    const id=points.length;
    for(const [i,j] of pair){
      const f=faces[i],a=f[j],b=f[(j+1)%3],c=f[(j+2)%3];
      if(points.length===id)points.push(points[a].clone().lerp(points[b],.5));
      faces[i]=[a,id,c];faces.push([id,b,c]);
    }
  }
}

export function lod(T,p,geometry,atlasRegion){
  if(p.shelf)return assembly(T,p,geometry,atlasRegion);
  const {pos,uv,ix,color,x:ox=0,y:oy=0,z:oz=0}=geometry;
  const hanging=p.kind==='keyring'||p.kind==='mascot';
  const soft=!!p.soft;
  const aspect=p.aspect>0?p.aspect:1;
  const h=Math.min(hanging?.622:.839,.824/aspect), w=aspect*h;
  const top=hanging?.197:-.468+h;
  const [u0,v0,u1,v1]=atlasRegion||[0,0,0,0];
  const white=new T.Color(0xffffff),tint=new T.Color(p.second||p.accent||'#f4e8db');
  const metal=new T.Color(soft?'#e9bb73':'#c8d2de');
  const vertex=(x,y,z,c,u=0,v=0)=>{
    const id=pos.length/3;
    pos.push(ox+x,oy+y,oz+z);uv.push(u,v);color.push(c.r,c.g,c.b);
    return id;
  };
  const points=rim(T,p,soft?28:hanging?44:48);
  const faces=T.ShapeUtils.triangulateShape(points,[]);
  const n=points.length;
  const field=soft&&p.field?atob(p.field):null;
  const back=soft&&p.back?atob(p.back):null;
  const fieldSize=field?Math.round(Math.sqrt(field.length)):0;
  const backSize=back?Math.round(Math.sqrt(back.length/3)):0;
  const depth=soft?Math.min(w,h)*(p.bulge||.68)*.50:p.kind==='badge'?.025:.016;
  if(soft)inflate(points,faces,w,h,hanging?29:41);
  const start=pos.length/3,count=points.length;
  const sample=(x,y,size)=>Math.min(size-1,Math.floor(x*size))+Math.min(size-1,Math.floor((1-y)*size))*size;
  for(const front of [true,false])for(let i=0;i<count;i++){
    const {x,y}=points[i];
    let d=depth;
    if(soft)d=i<n?0:depth*Math.max(.084,field?field.charCodeAt(sample(x,y,fieldSize))/244:Math.sqrt(Math.max(0,1-4*((x-.5)**2+(y-.5)**2))));
    const px=(x-.5)*w,py=top+(y-1)*h;
    if(front)vertex(px,py,d,white,u0+x*(u1-u0),v0+y*(v1-v0));
    else {
      let reverse=soft?tint:metal;
      if(back){
        const k=3*sample(x,y,backSize);
        reverse=new T.Color().setRGB(back.charCodeAt(k)/255,back.charCodeAt(k+1)/255,back.charCodeAt(k+2)/255,T.SRGBColorSpace).lerp(tint,.43);
      }
      vertex(px,py,-d,reverse);
    }
  }
  for(const [a,b,c] of faces)ix.push(start+a,start+b,start+c,start+count+c,start+count+b,start+count+a);
  if(!soft){
    const edge=new T.Color(/木製|ウッド/.test(p.jp)?'#c49a6d':/アクリル/.test(p.jp)?'#d3eaf3':p.kind==='badge'?'#b5b6ba':p.second||'#ded9cf');
    const base=pos.length/3;
    for(let i=0;i<n;i++){
      const {x,y}=points[i];
      for(const side of [1,-1])vertex((x-.5)*w,top+(y-1)*h,side*depth,edge);
      const a=base+2*i,b=base+2*((i+1)%n);
      ix.push(a,a+1,b,b,a+1,b+1);
    }
  }
  if(!hanging)return;
  const px=Math.min(.324,Math.max(-.324,((p.spot?.[0]??.5)-.5)*w));
  const py=top-(p.spot?.[1]||0)*h;
  // Faceted closed wire, with a separate connector to the fitted hanging point.
  const ring=pos.length/3,rx=soft?.057:.073,ry=.077,cy=.334,t=.009;
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    for(let j=0;j<4;j++){
      const b=j*Math.PI/2;
      vertex(px+(rx+t*Math.cos(b))*Math.cos(a),cy+(ry+t*Math.cos(b))*Math.sin(a),t*Math.sin(b),metal);
      const x=ring+4*i,y=ring+4*((i+1)%12),k=(j+1)%4;
      ix.push(x+j,y+j,x+k,x+k,y+j,y+k);
    }
  }
  const link=pos.length/3;
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3;
    for(const y of [py-.021,cy-ry+.003])vertex(px+.011*Math.cos(a),y,.011*Math.sin(a),metal);
    const x=link+2*i,y=link+2*((i+1)%6);
    ix.push(x,x+1,y,y,x+1,y+1);
  }
  // A short hook under the shelf carries each ring.
  const hook=pos.length/3;
  for(let i=0;i<5;i++){
    const a=i*Math.PI*.4;
    for(const y of [.41,.482])vertex(px+.014*Math.cos(a),y,.014*Math.sin(a),metal);
    const x=hook+2*i,y=hook+2*((i+1)%5);
    ix.push(x,x+1,y,y,x+1,y+1);
  }
}
// Shelf LOD using contours baked from the actual assembled mesh, including
// negative spaces between chains, lettering, loose accessories and paired sets.
function assembly(T,p,geometry,atlas){
 const [pieces,z,max]=p.shelf,[u0,v0,u1,v1]=atlas;
 const {pos,uv,ix,color,x,y,z:oz}=geometry;
 const field=z?atob(z):null;
 const decode=data=>{
  const s=atob(data),a=[];
  for(let i=0;i<s.length;i+=2)a.push(new T.Vector2((s.charCodeAt(i)+.5)/256,1-(s.charCodeAt(i+1)+.5)/256));
  return a
 };
 const paint=new T.Color(0xf9f9fa),edge=new T.Color(p.second||'#e7e3df');
 for(const [outer,...open] of pieces){
  const pts=decode(outer),holes=open.map(decode);
  if(T.ShapeUtils.isClockWise(pts))pts.reverse();
  for(const a of holes)if(!T.ShapeUtils.isClockWise(a))a.reverse();
  const faces=T.ShapeUtils.triangulateShape(pts,holes),ranges=[[0,pts.length]];
  for(const a of holes){ranges.push([pts.length,a.length]);pts.push(...a)}
  const first=pos.length/3,rim=pts.length;
  if(field&&pts.length>=8&&pts.length<900)inflate(pts,faces,1,1,Math.min(68,Math.round(Math.abs(T.ShapeUtils.area(pts))*280)+8));
  const count=pts.length;
  for(const side of [1,-1])for(let j=0;j<count;j++){
   const q=pts[j],d=j>=rim&&field?max*field.charCodeAt(Math.floor(q.x*28)+28*Math.floor((1-q.y)*28))/255:.009;
   pos.push(x+(q.x-.5)*.941,y+(q.y-.5)*.941,oz+side*d);
   const c=side===1?paint:edge;
   color.push(c.r,c.g,c.b);
   if(side===1)uv.push(u0+q.x*(u1-u0),v0+q.y*(v1-v0));else uv.push(0,0);
  }
  for(const [a,b,c] of faces)ix.push(first+a,first+b,first+c,first+c+count,first+b+count,first+a+count);
  for(const [index,length] of ranges)for(let i=0;i<length;i++){
   const a=first+index+i,b=first+index+(i+1)%length;
   ix.push(a,a+count,b,b,a+count,b+count)
  }
 }
}
