import {sewParts} from './sewing.mjs';
import {pair31} from './pair31.mjs';
import {tracing} from './traced.mjs';
import {plushFit} from './plush-fit.mjs';
import {hangFit} from './hang-fit.mjs';
import {rescue} from './rescue.mjs';
import {specialHardware,fanAccents,fanHoles} from './hardware-extra.mjs';
import {molded,pendant,garment} from './trim.mjs';
import {customShape} from './extra-models.mjs';
import {makeAddon} from './addons.mjs';
import {triple} from './triple.mjs';
import {details} from './details.mjs';
import * as T from 'three';
import Delaunator from 'delaunator';
import {makeFigure,emblem} from './figures.mjs';
import {makeBadge,makeHardware} from './metal.mjs';
import {seatedFit} from './seated-fit.mjs';
import {seated} from './plush.mjs';
const bytes=s=>Uint8Array.from(atob(s),a=>a.charCodeAt(0));
const mat=(color,metalness=.1,roughness=.5)=>new T.MeshStandardMaterial({color,metalness,roughness});
function insert(group,g,m,name,x=0,y=0,z=0,paint=false){
 const a=new T.Mesh(g,m);a.name=name;a.position.set(x,y,z);
 if(paint)a.userData.paint=paint;
 group.add(a);return a;
}
function scaled(object,size){
 const box=new T.Box3().setFromObject(object,true),span=box.getSize(new T.Vector3());
 if(!(span.x>0&&span.y>0&&span.z>0))throw new Error('Invalid bounds');
 const s=size/Math.max(span.x,span.y,span.z);
 const offset=box.getCenter(new T.Vector3());
 const root=new T.Group();root.add(object);
 object.position.sub(offset);root.scale.setScalar(s);root.updateMatrixWorld(true);return root;
}
function edgePoints(p){
 const t=p.outline,arr=[];
 for(let i=0;i<t.length;i+=2)arr.push([t[i]/4095,t[i+1]/4095]);
 return arr;
}
// 뒷면 색은 옆선의 천 색을 안쪽으로 이어 만듭니다. 앞면의 얼굴이나 앞치마 색이 뒤로 비치지 않습니다.
export function rear(back,field,g=84,s=14){
 const cell=g/s,inside=new Uint8Array(s*s),out=Float32Array.from(back);
 for(let y=0;y<s;y++)for(let x=0;x<s;x++){
  let count=0;
  for(let v=0;v<cell;v++)for(let u=0;u<cell;u++)if(field[(y*cell+v)*g+x*cell+u]>30)count++;
  inside[y*s+x]=count>cell*cell*.45;
 }
 const at=(x,y)=>x>=0&&y>=0&&x<s&&y<s&&inside[y*s+x],free=[];
 for(let y=0;y<s;y++)for(let x=0;x<s;x++)if(at(x,y)&&at(x-1,y)&&at(x+1,y)&&at(x,y-1)&&at(x,y+1))free.push(y*s+x);
 if(free.length===inside.reduce((a,b)=>a+b,0))return out;
 for(let k=0;k<160;k++)for(const i of free)for(let c=0;c<3;c++){
  // 위아래보다 좌우를 더 따라가 머리와 몸의 색 경계를 지킵니다.
  out[3*i+c]=.36*(out[3*i-3+c]+out[3*i+3+c])+.14*(out[3*(i-s)+c]+out[3*(i+s)+c]);
 }
 return out;
}
// 사진 끝의 배경과 늘어난 픽셀을 피하도록 봉제선 양쪽에 같은 원단 좌표를 줍니다.
// 좌표는 깊이로 가중한 안쪽 표본의 중심, 세 번째 성분은 외곽까지의 격자 거리입니다.
function seamGuide(sample,rim,field,g){
 const radius=10,dist=new Float32Array(g*g).fill(radius*radius);
 for(let i=0;i<rim;i++){
  const x=sample[i][0]*g-.5,y=sample[i][1]*g-.5;
  for(let v=Math.max(0,Math.ceil(y-radius));v<=Math.min(g-1,y+radius);v++)
   for(let u=Math.max(0,Math.ceil(x-radius));u<=Math.min(g-1,x+radius);u++){
    const j=v*g+u;
    dist[j]=Math.min(dist[j],(u-x)**2+(v-y)**2);
   }
 }
 const guide=new Float32Array(sample.length*3);
 for(let i=0;i<sample.length;i++){
  const [s,t]=sample[i],x=s*g-.5,y=t*g-.5;
  const edge=i<rim?0:Math.sqrt(dist[Math.round(y)*g+Math.round(x)]);
  let sx=0,sy=0,sum=0;
  if(edge<radius){
   for(let v=Math.max(0,Math.ceil(y-radius));v<=Math.min(g-1,y+radius);v++)
    for(let u=Math.max(0,Math.ceil(x-radius));u<=Math.min(g-1,x+radius);u++){
     const depth=field[v*g+u],r2=(u-x)**2+(v-y)**2;
     if(depth<31||r2>=radius*radius)continue;
     const w=depth*depth*(1-r2/(radius*radius));
     sx+=(u+.5)*w;sy+=(v+.5)*w;sum+=w;
    }
  }
  guide[3*i]=sum?sx/(g*sum):s;
  guide[3*i+1]=1-(sum?sy/(g*sum):t);
  guide[3*i+2]=edge;
 }
 return new T.BufferAttribute(guide,3);
}
// 8477 왼쪽 금색 장식은 앞에만 있습니다. 가리지 않은 오른쪽 옷감과
// 사진에 보이는 목띠 높이를 이용해 옆선을 잇고, 앞쪽 장식 끝은 둥글게 남깁니다.
function charmGuide(guide,sample,front){
 const out=guide.clone();
 for(let i=0;i<sample.length;i++){
  const [x,y]=sample[i],d=guide.getZ(i);
  if(x>.32||y<.472||y>.935||d>=10)continue;
  const blend=T.MathUtils.smoothstep(y,.472,.55)*(1-T.MathUtils.smoothstep(y,.83,.935));
  const half=Math.sqrt(Math.max(0,1-((y-.699)/.163)**2));
  const depth=T.MathUtils.smoothstep(d,0,9);
  const clothY=y+(front?.008:-.052)*depth*Math.exp(-(((y-.58)/.12)**2));
  const band=front?Math.min(10,Math.max(0,(d-1.05-3.1*(1-half))*6)):d*.66;
  out.setXYZ(i,.725+(front?1:-1)*.045*depth,
   T.MathUtils.lerp(guide.getY(i),1-clothY,blend),T.MathUtils.lerp(d,band,blend));
 }
 return out;
}
function fabric(group,p,w,h){
 const field=bytes(p.field),back=p.rearPaint?bytes(p.back):rear(bytes(p.back),field),g=84;
 const fitFn=plushFit(p,field,g);
 const coords=[],z=[],uv=[],rgb=[],sample=[],shift=[];
 const sitting=/お座り|おすわり|座る|ちょこん/.test(p.jp);
 const wrapped=p.n>=4014&&p.n<=4021;
 const person=!p.fitting&&![2295,6609,10220,10222,3030,3032].includes(p.n)&&p.sewn!==false&&!wrapped&&!/歯|はみがき|ハミガキ|おかお|まんじゅう型|おまんじゅう|かぶりもの|ポーチ|お顔|まんまる/.test(p.jp)&&!((p.n>=101&&p.n<=109)||(p.n>=201&&p.n<=209))&&p.kind!=='badge'&&p.aspect<1.03&&!/フェイス|おかお|顔型|寝そべり|おひるね|まんまる|寝ころび|もちころ/.test(p.jp);
 const widths=Array.from({length:g},(_,r)=>field.subarray(r*g,(r+1)*g).reduce((s,v)=>s+Number(v>30),0));
 let neck=.607,score=-1;
 for(let r=41;r<61;r++){const val=(widths[r-7]+widths[r+6])*.5-widths[r]-Math.abs(r-51)*.31;if(val>score){score=val;neck=r/g}}
 const bump=(x,c,r)=>Math.exp(-(((x-c)/r)**2));
 function vertex(x,y,d){
  coords.push((x-.5)*w,(.5-y)*h);
  const legs=bump(y,.875,.099)*bump(Math.abs(x-.5),.238,.154);
  const waist=person&&score>2?bump(y,neck,.066)*(.052+.058*Math.min(1,score/12)):0;
  const crinkle=1+.003*Math.sin(33*x+6*y)*Math.cos(27*y-3*x);
  z.push(d*crinkle*(1-waist+(person?.075*bump(y,neck-.185,.21)+.085*bump(y,.795,.14):0)));
  shift.push(person?(d*(sitting?.55:.24)*legs+d*.065*bump(y,.78,.155)):wrapped?d*.045*bump(y,.57,.23):0);
  if(fitFn)[z[z.length-1],shift[shift.length-1]]=fitFn(x,y,d,shift.at(-1));
  if(p.n===6369&&d&&y>.45)z[z.length-1]=.65*d+.35*z.at(-1);
  if(p.n===6170&&d)z[z.length-1]*=1-.075*bump(y,.606,.135)*bump(Math.abs(x-.5),.3,.18);
  uv.push(.0015+.997*x,.0015+.997*(1-y));
  const sx=x*13,sy=y*13,ix=Math.floor(sx),iy=Math.floor(sy);
  const channel=k=>{
   const at=(u,v)=>back[3*(Math.min(13,iy+v)*14+Math.min(13,ix+u))+k];
   const a=sx-ix,b=sy-iy;
   return ((1-b)*((1-a)*at(0,0)+a*at(1,0))+b*((1-a)*at(0,1)+a*at(1,1)))/255;
  };
  const a=new T.Color().setRGB(channel(0),channel(1),channel(2),T.SRGBColorSpace);
  const color=new T.Color(p.second).lerp(a,p.rearPaint?.51:1);
  rgb.push(color.r,color.g,color.b);sample.push([x,y]);
 }
 // 외곽선의 꺾인 점을 둥글려 봉제선이 매끈한 곡선이 되게 합니다.
 let ring=edgePoints(p),seam=[];
 for(let k=0;k<2;k++)ring=ring.flatMap((q,i)=>{
  const r=ring[(i+1)%ring.length];
  return [[.78*q[0]+.22*r[0],.78*q[1]+.22*r[1]],[.22*q[0]+.78*r[0],.22*q[1]+.78*r[1]]];
 });
 const loop=ring;
 for(let i=0;i<ring.length;i++){
  let [x,y]=ring[i],[a,b]=ring[(i+1)%ring.length],segments=Math.ceil(Math.hypot(x-a,y-b)*54);
  for(let j=0;j<segments;j++){
   const u=x+(a-x)*j/segments,v=y+(b-y)*j/segments;
   vertex(u,v,0);seam.push(new T.Vector3((u-.5)*w,(.5-v)*h,shift.at(-1)));
  }
 }
 // 오목한 윤곽(귀와 몸 사이 등)을 가로지르는 얇은 삼각형은 외곽선으로 직접 판정합니다.
 const inside=(x,y)=>{
  let hit=false;
  for(let i=0,j=loop.length-1;i<loop.length;j=i++){
   const [a,b]=loop[i],[c,d]=loop[j];
   if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;
  }
  return hit;
 };
 const rim=z.length;
 for(let y=0;y<g;y++)for(let x=0;x<g;x++){
  const d=field[y*g+x];if(d<31||!inside((x+.5)/g,(y+.5)/g))continue;
  vertex((x+.5)/g,(y+.5)/g,d/244*Math.min(w,h)*p.bulge*.5);
 }
 const dt=Delaunator.from(sample),tri=dt.triangles,faces=[];
 const allowed=(x,y)=>field[Math.min(83,Math.max(0,Math.floor(84*y)))*84+Math.min(83,Math.max(0,Math.floor(84*x)))]>0;
 for(let i=0;i<tri.length;i+=3){
  let a=tri[i],b=tri[i+1],c=tri[i+2];
  let x=(sample[a][0]+sample[b][0]+sample[c][0])/3,y=(sample[a][1]+sample[b][1]+sample[c][1])/3;
  if(!allowed(x,y)&&(a<rim&&b<rim&&c<rim||Math.hypot(sample[a][0]-sample[c][0],sample[a][1]-sample[c][1])>.04))continue;
  if((a<rim)+(b<rim)+(c<rim)>1&&!inside(x,y))continue;
  const cross=(coords[2*b]-coords[2*a])*(coords[2*c+1]-coords[2*a+1])-(coords[2*b+1]-coords[2*a+1])*(coords[2*c]-coords[2*a]);
  if(cross<0)[a,b]=[b,a];if(Math.abs(cross)>1e-12)faces.push(a,b,c);
 }
 // Use measured body depth only for compatible unobstructed views.
 const span=Math.max(...z.map((d,i)=>d+shift[i]))-Math.min(...z.map((d,i)=>-.87*d+shift[i]));
 const fit=p.depthRatio?T.MathUtils.clamp(Math.min(w,h)*p.depthRatio/span,.44,1.42):1;
 const guide=p.sewn===false?null:seamGuide(sample,rim,field,g);
 for(const front of [true,false]){
  const geo=new T.BufferGeometry(),pos=[];
  for(let i=0;i<z.length;i++){
   const [u,v]=sample[i];
   const join=!front&&wrapped?.055*bump(u,.5+.006*Math.sin(v*12),.014)*bump(v,.43,.31):0;
   pos.push(coords[2*i],coords[2*i+1],fit*(z[i]*(front?1:-.87+join)+shift[i]));
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.userData.rim=rim;
  if(guide)geo.setAttribute('seamGuide',p.n===8477?charmGuide(guide,sample,front):guide);
  geo.setIndex(front?faces:faces.slice().reverse());geo.computeVertexNormals();
  const n=geo.getAttribute('normal');
  // Average only close normals of neighbours on a common fabric panel.
  const avg=new Float32Array(n.array.length),cnt=new Uint16Array(n.count);
  for(let j=0;j<faces.length;j+=3)for(let u=0;u<3;u++){
   const a=faces[j+u],b=faces[j+(u+1)%3];
   if(a<rim||b<rim)continue;
   if(n.getX(a)*n.getX(b)+n.getY(a)*n.getY(b)+n.getZ(a)*n.getZ(b)<.66)continue;
   for(let c=0;c<3;c++){avg[3*a+c]+=n.array[3*b+c];avg[3*b+c]+=n.array[3*a+c]}
   cnt[a]++;cnt[b]++;
  }
  for(let j=rim;j<n.count;j++)if(cnt[j])for(let c=0;c<3;c++)n.array[j*3+c]=n.array[j*3+c]*.69+avg[j*3+c]*.31/cnt[j];
  for(let i=0;i<n.count;i++){
   const v=new T.Vector3().fromBufferAttribute(n,i);
   if(i<rim){
    // Derive the seam normal from the closed boundary. A zero-area cap at
    // the edge otherwise makes some normals point into the fabric.
    const prev=(i+rim-1)%rim,next=(i+1)%rim;
    const a=coords[2*next]-coords[2*prev],b=coords[2*next+1]-coords[2*prev+1];
    v.set(b,-a,0);
    if(v.lengthSq()>1e-10)v.normalize();
    if(!guide)v.z=front?.29:-.29
   }
   if(v.lengthSq()<1e-7)v.set(0,0,front?1:-1);
   v.normalize();n.setXYZ(i,v.x,v.y,v.z);
  }
  if(!front&&!p.rearPaint)geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  const m=mat(0xffffff,0,p.sewn===false?.57:.95);m.vertexColors=!front&&!p.rearPaint;
  insert(group,geo,m,front?'plush • front panel':'plush • reverse panel',0,0,0,front?true:p.rearPaint?3:false);
 }
 if(p.sewn!==false&&seam.length>6){
  for(const v of seam)v.z*=fit;
  const path=new T.CatmullRomCurve3(seam,true,'centripetal');
  insert(group,new T.TubeGeometry(path,Math.min(480,seam.length*2),.0036,6,true),mat(new T.Color(p.second).multiplyScalar(.77),0,.98),'stitched side piping');
  // A fine interrupted thread follows the two joined panels.
  if(!p.viewer)return;
  const length=path.getLength(),count=Math.min(430,Math.ceil(length/.029));
  const thread=new T.InstancedMesh(new T.CylinderGeometry(.0022,.0022,1,5),
    mat(new T.Color(p.second).lerp(new T.Color('#fff9f2'),.45),0,.87),count);
  thread.name='Seam thread';thread.userData.viewerOnly=true;
  const up=new T.Vector3(0,1,0),matrix=new T.Matrix4(),q=new T.Quaternion();
  for(let i=0;i<count;i++){
   const a=path.getPointAt(i/count),b=path.getPointAt((i+.63)/count);
   const delta=b.clone().sub(a),size=new T.Vector3(1,delta.length(),1);
   const center=a.lerp(b,.5);center.z+=.003;
   thread.setMatrixAt(i,matrix.compose(center,q.setFromUnitVectors(up,delta.normalize()),size));
  }
  group.add(thread);

 }
}
function plate(group,p,w,h,badge){
 const poly=edgePoints(p).map(([x,y])=>new T.Vector2((x-.5)*w,(.5-y)*h));
 const outline=new T.Shape(poly);
 fanHoles(T,p,outline,w,h);
 const t=p.thickness??(badge?.115:/ラバー|PVC|ゴム/.test(p.jp)?.135:.082);
 const acrylic=/アクリル|アクキー|アクスタ/.test(p.jp);
 const thick=new T.ExtrudeGeometry(outline,{depth:t,steps:1,bevelSegments:4,bevelSize:acrylic?.019:.009,bevelThickness:.008});
 const wood=/ウッド|木製/.test(p.jp),metal=/メタル|金属|ピンバ/.test(p.jp);
 const rim=mat(wood?'#c49a6d':metal?'#cfaa63':badge?'#c7c5c2':/アクリル/.test(p.jp)?'#d4edfc':p.second,metal?.68:.12,wood?.82:.28);
 const shell=acrylic?new T.MeshPhysicalMaterial({color:'#ecfaff',transmission:.94,ior:1.49,thickness:.075,roughness:.065,clearcoat:.92,clearcoatRoughness:.08,attenuationDistance:1.3,attenuationColor:'#a3e2fc'}):rim;
 if(acrylic){
  // Separate the optical flats from the polished cut edge. Do not refract
  // the print through a lower-resolution copy of the entire framebuffer.
  const surface=new T.MeshPhysicalMaterial({color:'#fcfdff',roughness:.16,clearcoat:1,clearcoatRoughness:.12,opacity:.081,transparent:true,depthWrite:false});
  for(const {start,count,materialIndex} of thick.groups){
   const g=new T.BufferGeometry();
   for(const [name,a] of Object.entries(thick.attributes))g.setAttribute(name,new T.BufferAttribute(a.array.slice(start*a.itemSize,(start+count)*a.itemSize),a.itemSize));
   insert(group,g,materialIndex===0?surface:shell,materialIndex===0?'acrylic • optical faces':'acrylic • diamond-cut edge',0,0,-t*.5);
  }
 }else insert(group,thick,shell,wood?'maple base':badge?'die-cut plate':'bevelled charm',0,0,-t*.5);
 const face=new T.ShapeGeometry(outline);const uv=face.attributes.uv;
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/w+.5,uv.getY(i)/h+.5);
 const ink=mat(0xffffff,0,wood?.63:.51);
 if(acrylic&&!p.rearPaint)ink.side=T.DoubleSide;
 insert(group,face,ink,'print',0,0,acrylic?-.013:t*.5+.009,true);
 if(p.rearPaint){
  const reverse=mat(0xffffff,0,.39);reverse.side=T.BackSide;
  const part=insert(group,face,reverse,'reverse print',0,0,acrylic?-.017:-t*.5-.009);
  part.userData.paint=3;
 }
 fanAccents(T,p,group,w,h);
}
function hang(group,p,w,h,soft){
 const x=(p.spot[0]-.5)*w,y=(.5-p.spot[1])*h;
 const custom=specialHardware(T,p);
 if(custom){
  custom.position.set(x,y,0);custom.scale.setScalar(h*custom.userData.scale);
  custom.userData.hanger=true;group.add(custom);return
 }
 const heart=p.n>=2064&&p.n<=2071;
 const star=p.n>=4014&&p.n<=4021;
 const style=p.gear?.type,unit=style==='ring'?1.86:style==='hook'?1.72:1.42;
 const factor=heart?w*.5:star?.663:p.gear?.scale?p.gear.scale*h/unit:style==='strap'?.99:style==='drop'?.51:soft?Math.min(.78,Math.max(.45,w*.414)):Math.min(.84,Math.max(.36,Math.min(w,h)*.393)),dy=heart?0:.08*factor;
 const attachment=new T.Group();attachment.name='attachment';attachment.userData.hanger=true;attachment.position.set(x,y+dy,0);attachment.scale.setScalar(factor);
 group.add(attachment);
 const useChain=style?style==='ball':soft||/ボールチェーン/.test(p.jp);
 const silver=mat(p.gear?.tint??(useChain?'#f1cb88':'#e3e8ed'),useChain?.55:.79,.225);
 if(!heart){
 insert(attachment,new T.TorusGeometry(.095,.033,10,40),soft?mat(p.second,0,.88):silver,'eyelet');
 const base=new T.CylinderGeometry(.066,.113,.104,24);
 insert(attachment,base,soft?mat(p.second,0,.88):silver,'tab',0,-.14,0);
 }
 pendant(attachment,p);
 if(p.n>=10561&&p.n<=10564)attachment.rotation.z=.766;
 if(molded(attachment,p,silver))return;
 if(useChain){
  if(star){
   const enamel=['#79babe','#bb3546','#efa939','#279850','#a68adc','#f5b343','#21bca0','#f08889'][p.n-4014];
   silver.color.set(enamel);silver.metalness=.48;
   const starPlate=new T.Shape(),pts=[];
   for(let i=0;i<10;i++){
    const t=i*Math.PI/5+.14,r=i%2?.112:.20;
    pts.push(new T.Vector2(Math.sin(t)*r,Math.cos(t)*r))
   }
   const mid=(i)=>pts[i%10].clone().lerp(pts[(i+1)%10],.5);
   starPlate.moveTo(mid(9).x,mid(9).y);
   for(let i=0;i<10;i++)starPlate.quadraticCurveTo(pts[i].x,pts[i].y,mid(i).x,mid(i).y);
   const starlet=new T.Group();starlet.name='pendant star';starlet.position.set(.348,.49,.065);
   insert(starlet,new T.ExtrudeGeometry(starPlate,{depth:.036,bevelThickness:.015,bevelSize:.015,bevelSegments:3}),mat('#ffdf5c',.13,.4),'cast star');
   for(const a of [-1,1]){
    insert(starlet,new T.SphereGeometry(.012,10,8),mat('#5f3628',0,.54),'dot eye',a*.061,.018,.052);
    insert(starlet,new T.SphereGeometry(.014,10,8),mat('#e99570',0,.75),'blush',a*.079,-.012,.05);
   }
   const smile=new T.CatmullRomCurve3([[-.025,-.013,.054],[0,-.028,.054],[.025,-.013,.054]].map(v=>new T.Vector3(...v)));
   insert(starlet,new T.TubeGeometry(smile,11,.005,6,false),mat('#6b452f',0,.6),'smile');
   insert(starlet,new T.TorusGeometry(.071,.011,8,28),mat('#f2cb84',.65,.3),'jump link',-.185,.03,-.063);
   attachment.add(starlet);
   if(p.n===4017){
    for(const sign of [-1,1]){
     const foot=insert(group,new T.SphereGeometry(1,22,15),mat('#f6d6a2',0,.95),'stuffed foot',sign*.098,-.913,.048);
     foot.scale.set(.069,.104,.094);foot.rotation.z=sign*.13;
    }
   }
  }
  const beads=new T.Group();beads.name='ball chain';
  const ring=new T.CatmullRomCurve3([new T.Vector3(0,0,0),new T.Vector3(.045,.18,-.075),new T.Vector3(.165,.79,-.044),new T.Vector3(.188,1.18,0),new T.Vector3(0,1.317,0),new T.Vector3(-.188,1.18,.03),new T.Vector3(-.148,.74,.058),new T.Vector3(-.036,.15,.078)],true);
  insert(beads,new T.TubeGeometry(ring,100,.008,6,true),silver,'cord');
  const b=new T.SphereGeometry(star?.023:.0295,10,7);
  const count=Math.round(ring.getLength()/(star?.060:.077));
  for(let i=0;i<count;i++){let v=ring.getPointAt(i/count);insert(beads,b,silver,'ball',v.x,v.y,v.z)}
  attachment.add(beads);
 }else{
  const metal=makeHardware(T,p);
  if(heart){silver.color.set(metal.userData.finish);silver.metalness=.23;silver.roughness=.35}
  attachment.add(metal)
 }
}
function shape(p){
 const tokyo=seatedFit(T,p);if(tokyo)return tokyo;
 if(p.pair)return pair31(p,fabric,hang);
 if(p.match)return tracing(p);
 p=hangFit(p);
 if(p.n===6166)return seated();
 const custom=rescue(T,p,makeBadge)??triple(T,p)??customShape(T,p)??makeAddon(T,p);if(custom)return custom;
 const group=new T.Group();
 const w=2*Math.min(1,p.aspect),h=w/p.aspect;
 const badge=p.kind==='badge',hasRing=p.kind==='keyring'||p.kind==='mascot';
 if(badge&&!p.soft&&p.n!==5645&&p.n!==6888&&/缶バッジ|缶バッチ/.test(p.jp)&&p.aspect>.86&&p.aspect<1.17){
  const b=makeBadge(T,p,1);b.getObjectByName('print').userData.paint=true;group.add(b);
 }else{
  if(p.soft)fabric(group,p,w,h);else plate(group,p,w,h,badge);
  if(badge){
   const frame=makeBadge(T,p,1);
   for(let i=0;i<4;i++)frame.remove(frame.children[0]);
   frame.scale.setScalar(.76*Math.min(w,h)*.5);
   frame.position.z=p.soft?-.45*Math.min(w,h)*p.bulge:-.067+.048*frame.scale.z;
   group.add(frame);
  }
  if(p.soft)garment(group,p,w,h);
  if(p.fitting||(hasRing&&p.gear?.type!=='none'))hang(group,p,w,h,p.soft);
 }
 details(T,group,p,w,h);sewParts(group,p,w,h);return group;
}
function sculpt(p){
 if(p.n>=74&&p.n<=81){
  const g=new T.Group(),color=['#71afe1','#e9b745','#b78977','#9ab954','#b896d4','#f4cd5a','#67b0dd','#ff9baa'][p.n-74];
  const soft=mat(color,0,.63),silver=mat('#ebeff7',.85,.24);
  const path=new T.CatmullRomCurve3([[-.32,-.25,0],[-.64,-1.18,.024],[-.55,-1.73,0],[0,-2.01,-.03],[.55,-1.73,0],[.64,-1.18,.024],[.32,-.25,0]].map(t=>new T.Vector3(...t)));
  insert(g,new T.TubeGeometry(path,110,.075,12,false),soft,'silicone strap');
  for(let i=0;i<26;i++){
   const pt=path.getPointAt(i/25);
   insert(g,new T.TorusGeometry(.082,.014,7,15),i%3?soft:silver,'strap knot',pt.x,pt.y,pt.z).quaternion.setFromUnitVectors(new T.Vector3(0,0,1),path.getTangentAt(i/25));
   if(i%5===2){
    let bead=insert(g,new T.CylinderGeometry(.16,.16,.088,24),mat(i%2?'#fff8cd':'#f9e3ee',0,.48),'mini charm',pt.x,pt.y,.084);
    bead.rotation.x=Math.PI/2;
    insert(g,new T.TorusGeometry(.14,.019,8,30),soft,'rim',pt.x,pt.y,.119);
    insert(g,new T.SphereGeometry(.062,14,9),soft,'dot',pt.x,pt.y,.132);
   }
  }
  const face=scaled(emblem(T,p),1.19);g.add(face);
  const link=makeHardware(T,{...p,jp:'カラビナ',name:''});link.position.y=.48;link.scale.setScalar(.83);
  insert(g,new T.TorusGeometry(.108,.036,10,30),soft,'loop',0,.48,0);
  g.add(link);return g;
 }
 if(p.kind==='plush'||p.kind==='mascot'||(p.soft&&p.kind==='keyring'))return makeFigure(T,{...p,kind:p.kind==='keyring'?'mascot':p.kind});
 const group=new T.Group(),badge=p.kind==='badge';
 if(badge){
  let b=makeBadge(T,p,1);b.getObjectByName('print').material.color.set(p.accent);group.add(b);
 }else{
  const g=new T.CylinderGeometry(1,1,.1,80);g.rotateX(Math.PI/2);
  insert(group,g,mat(p.accent,0,.36),'charm base');
  hang(group,{...p,spot:[.5,0]},2,2,false);
 }
 const face=scaled(emblem(T,p),1.36);face.position.z=.23;group.add(face);return group;
}
export function make(p,style=false){
 const useSculpt=style||p.fallback;const raw=useSculpt?sculpt(p):shape(p);
 const group=scaled(raw,2.6);group.name='No. '+p.n+' · '+p.name;
 group.userData.sculpt=!!useSculpt;return group;
}
