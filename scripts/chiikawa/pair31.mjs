import * as T from 'three';

// Paired sets keep independent bodies, mounts, paint assignments and local
// origins. Coordinates follow the 1100 px product photos. The two preorder
// shots use the same secondary item at slightly smaller magnification.
const layout={
 31:[[306,653,564],[803,653,563],302,76,805,94],
 82:[[304,704,628],[808,702,629],300,64,810,83],
 32:[[313,554,756],[785,716,452],313,55,784,45],
 83:[[304,616,840],[828,795,508],303,62,828,50]
};
function part(g,geometry,material,name,x=0,y=0,z=0){
 const m=new T.Mesh(geometry,material);m.name=name;m.position.set(x,y,z);g.add(m);return m;
}
function line(g,name,coords,radius,m,steps=60){
 const c=new T.CatmullRomCurve3(coords.map(q=>new T.Vector3(...q)));
 part(g,new T.TubeGeometry(c,steps,radius,8,false),m,name);
 return c;
}
function chain(g,left,top,base,k,bunny,shade){
 const metal=new T.MeshStandardMaterial({color:shade,metalness:.6,roughness:.247});
 const dark=new T.MeshStandardMaterial({color:shade,metalness:.79,roughness:.29});
 const yy=base-top;
 const path=[[0,0,0],[.44,.022,.06],[.86,.073,.085],[1,.19,0],[1,.54,-.08],[.92,.819,0],[.58,.953,.1],[0,1,.11],[-.58,.953,.09],[-.92,.819,-.02],[-1,.54,0],[-1,.19,-.07],[-.86,.073,-.08],[-.44,.022,-.08],[0,0,0]];
 const usagi=[[-1,1,0],[-1,.55,.025],[-.97,.294,.021],[-.75,.082,0],[-.43,.017,0],[0,0,0],[.43,.017,0],[.75,.082,0],[.97,.294,-.021],[1,.55,-.025],[1,1,0]];
 const c=line(g,'chain • wire',(bunny?usagi:path).map(([u,v,z])=>[left+u*35*k,-top-v*yy,z*35*k]),1.42*k,dark);
 const b=new T.SphereGeometry((bunny?6.6:5.85)*k,14,9);
 const count=Math.round(c.getLength()/(k*(bunny?20:18.5)));
 for(let i=0;i<=count;i++){
  const v=c.getPointAt(i/count);
  if(Math.abs(v.x-left)<22*k&&Math.abs(v.y+top)<15*k)continue;
  part(g,b,metal,'ball chain • bead',v.x,v.y,v.z);
 }
 const clip=new T.CylinderGeometry(7*k,7*k,44*k,20);clip.rotateZ(Math.PI/2);
 part(g,clip,metal,'ball chain • coupling sleeve',left,-top,0);
 for(const side of [-1,1]){
  const ring=new T.TorusGeometry(6.7*k,1.2*k,8,20);ring.rotateY(Math.PI/2);
  part(g,ring,dark,'sleeve • rolled rim',left+21*k*side,-top,0);
 }
}
export function pair31(p,fabric,hang){
 const sheet=layout[p.n];
 if(!sheet||!p.pair)return null;
 const [first,other,ax,ay,bx,by]=sheet;
 const bunny=p.n===32||p.n===83,k=p.n<40?1:1.11;
 const root=new T.Group();root.name=bunny?'Usagi and heart omamori':'Kurimanju and Okame';
 const S=1/400;
 for(let i=0;i<2;i++){
  const group=new T.Group(),[x,y,h]=i?other:first;
  const item=i?{...p,...p.pair,rearPaint:undefined,parts:1,fitting:bunny,jp:bunny?'ニットポーチ':'おかめ マスコット'}:{...p,parts:1,jp:bunny?'優しくなったうさぎ':'福の神なくりまんじゅう'};
  group.name=bunny?(i?'Omamori':'Usagi'):(i?'Okame':'Kurimanju');
  fabric(group,item,item.aspect*h*S,h*S);
  if(i)group.traverse(m=>{if(m.userData.paint)m.userData.paint=2});
  group.position.set(x*S,-y*S,0);root.add(group);
 }
 const hardware=new T.Group();hardware.scale.setScalar(S);hardware.name='set • separate fittings';root.add(hardware);
 if(bunny){
  chain(hardware,ax,ay+7*k,first[1]-first[2]*.5+12*k,k,true,'#e9ba48');
  const thread=new T.MeshStandardMaterial({color:'#f1efe5',metalness:0,roughness:.92});
  const end=other[1]-other[2]*.5+15*k;
  const points=[[-.095,1],[-.255,.683],[-.925,.213],[-.99,.091],[-.71,.022],[0,0],[.71,.022],[.99,.091],[.925,.213],[.255,.683],[.095,1]];
  line(hardware,'omamori • braided suspension',points.map(([x,y])=>[bx+x*36*k,-by-y*(end-by)-6*k,0]),5.9*k,thread,92);
 }else{
  for(const [x,y,v,tint,cloth] of [[ax,ay,first,'#a2cf57','#6b412a'],[bx,by,other,'#d6d8d8','#424247']]){
   const lower=v[1]-v[2]*.5+(v===other?20*k:4*k),upper=lower-30*k;
   chain(hardware,x,y+7*k,upper,k,false,tint);
   const thread=new T.MeshStandardMaterial({color:cloth,roughness:.97});
   line(hardware,'woven eyelet',[[x-5*k,-lower-6*k,0],[x-8*k,-upper-1*k,-4*k],[x,-upper+3*k,0],[x+6*k,-upper-2*k,4*k],[x+5*k,-lower-6*k,0]],3.1*k,thread,28);
  }
 }
 return root;
}
