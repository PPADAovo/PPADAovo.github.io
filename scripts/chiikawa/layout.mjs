export const CELL=.75, BASE=.29, HEIGHT=BASE+CELL*5+.14, WIDTH=5*CELL+.12, DEPTH=.72;
export const eye=BASE+CELL*2.5, entrance={x:0,z:8.35,yaw:0,pitch:-.035};
const stride=15;
export function arrange(catalog,products,hidden=[]){
 const ready=catalog.filter(p=>p.ready);
 const prior=[{key:0,id:'acrylic-0'},{key:1,id:'acrylic-1'},...ready.filter(p=>p.pendant),
  {art:0,img:'images/cat-badge-a-left.png'},{art:1,img:'images/cat-badge-a-right.png'},...ready.filter(p=>!p.pendant)]
  .filter(p=>!hidden.includes(p.id||p.img)).map(p=>({...p,original:true}));
 const front=[842,840,841,4017,109,6166,6170,6173,209,8717,8718];
 const stock=products.filter(p=>!front.includes(p.n));
 const first=stock.splice(0,Math.max(0,50-prior.length));
 return [...prior,...first,...front.map(n=>products.find(p=>p.n===n)).filter(Boolean),...stock];
}
export function layout(items){
 const cases=[],walls=[];
 for(let i=0;i<items.length/25;i++){
  const bay=Math.floor(i/6),k=i%6,z=-stride*bay;
  const side=[0,-1,1,0,-1,1][k],rear=k>=3;
  const yaw=side?-side*(rear?Math.PI-.94:.94):rear?Math.PI:0;
  cases.push({i,bay,x:side*5.63,z:z+(side?(rear?-2.62:1.62):(rear?-1:0)),yaw,items:items.slice(25*i,25*i+25)});
  if(!rear){
   const dx=side?1.76:2.2,dz=side?4.23:1.18;
   walls.push([side*5.63-dx,side*5.63+dx,z-.5-dz,z-.5+dz]);
  }
 }
 return {cases,walls,end:cases.at(-1).z-1.6};
}
export function stopAt(c){
 return {x:c.x+Math.sin(c.yaw)*4.7,z:c.z+Math.cos(c.yaw)*4.7,yaw:c.yaw,pitch:0};
}
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
export function clear(a,b,walls){
 // Intersect the segment with the footprint plus space for the visitor.
 for(const [l,r,t,u] of walls){
  if(Math.max(a.x,b.x)<=l||Math.min(a.x,b.x)>=r||Math.max(a.z,b.z)<=t||Math.min(a.z,b.z)>=u)continue;
  const dx=b.x-a.x||1e-10,dz=b.z-a.z||1e-10;
  const x=(l-a.x)/dx,X=(r-a.x)/dx,z=(t-a.z)/dz,Z=(u-a.z)/dz;
  if(Math.max(0,Math.min(x,X),Math.min(z,Z))<Math.min(1,Math.max(x,X),Math.max(z,Z)))return false;
 }
 return true;
}
export function walkway(p,{walls,end}){
 const q={x:clamp(p.x,-7.3,7.3),z:clamp(p.z,end+.5,9.6)};
 for(const [l,r,t,u] of walls)if(q.x>l&&q.x<r&&q.z>t&&q.z<u){
  const edge=Math.min(q.x-l,r-q.x,q.z-t,u-q.z);
  if(edge===q.x-l)q.x=l;
  else if(edge===r-q.x)q.x=r;
  else if(edge===q.z-t)q.z=t;
  else q.z=u;
 }
 return q;
}
export function route(start,goal,{walls,end}){
 if(clear(start,goal,walls))return [goal];
 // A* over cabinet corners. Only add a corner if it is inside the hall.
 const nodes=[start,goal];
 for(const [l,r,t,u] of walls)for(const x of [l,r])for(const z of [t,u]){
  if(Math.abs(x)<=7.3&&z>end+.49&&z<=9.6)nodes.push({x,z});
 }
 const costs=nodes.map(()=>Infinity),via=[],open=new Set([0]);costs[0]=0;
 while(open.size){
  let i,best=Infinity;
  for(const j of open){
   const cost=costs[j]+distance(nodes[j],goal);
   if(cost<best){i=j;best=cost}
  }
  if(i===1){
   const path=[];
   for(;i;i=via[i])path.unshift(nodes[i]);
   return path;
  }
  open.delete(i);
  nodes.forEach((p,j)=>{
   const d=costs[i]+distance(nodes[i],p);
   if(d+1e-6>=costs[j]||!clear(nodes[i],p,walls))return;
   costs[j]=d;via[j]=i;open.add(j);
  });
 }
 return [];
}
