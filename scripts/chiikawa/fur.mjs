import * as T from 'three';
import {height,acrylic} from './pile-data.mjs';
import {multiview,clothMesh,longMesh} from './nap.mjs';

// 봉제 원단의 털. 표면을 여러 겹으로 띄우고, 가닥 지도에서 그 높이까지 닿는 가닥만 남깁니다.
// 길이는 mm로 정하고 상품의 실제 높이로 나눠 모형 비율에 맞춥니다.
const kinds={
 short:{mm:2.7,gap:.34,clump:3.2,gather:.42,fall:1.45,wild:1.05,root:.80,shade:.13,tilt:.22},
 velour:{mm:2.3,gap:.34,clump:3.8,gather:.42,fall:1.6,wild:1.15,root:.79,shade:.15,tilt:.21},
 towel:{mm:1.8,gap:.55,clump:1.5,gather:.60,fall:.15,wild:.60,root:.70,shade:.14,tilt:.3},
 boa:{mm:3.8,gap:.38,clump:3.6,gather:.52,fall:1.0,wild:.95,root:.72,shade:.16,tilt:.3},
 fluffy:{mm:6.6,gap:.44,clump:4.6,gather:.66,fall:.72,wild:.98,root:.66,shade:.18,tilt:.36},
 shaggy:{mm:9.0,gap:.52,clump:6.0,gather:.74,fall:.80,wild:.80,root:.56,shade:.22,tilt:.45}
};
export function pileKind(p){
 if(!p.soft||p.sewn===false)return null;
 const t=p.jp;
 if(/フッサフッサ|毛量|ウラヤハ/.test(t))return 'shaggy';
 if(/ほわほわ|もこもこ|ふわふわ|フンワリ|生え変わり/.test(t))return 'fluffy';
 if(/タオル生地|パイル/.test(t))return 'towel';
 if(acrylic(p.n)||/ボア|あったか|ぬくぬく|Teddy/.test(t))return 'boa';
 if(/もちもち|もちっと|もちころ|マシュマロ|むちぽふ|ぷわころ|まるぷわ|ぼっちゃり|抱き|たおりん/.test(t))return 'velour';
 return 'short';
}

const CELLS=48,SIZE=384,CLUMPS=14,CSIZE=256;
function random(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function cells(n,seed,jitter){
 const r=random(seed),a=[];
 for(let i=0;i<n*n;i++)a.push([(i%n+.5+(r()-.5)*jitter)/n,(Math.floor(i/n)+.5+(r()-.5)*jitter)/n,r(),r(),r()]);
 return a;
}
function nearest(list,n,x,y){
 const cx=Math.floor(x*n),cy=Math.floor(y*n);let best=9,hit,dx=0,dy=0;
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
  const u=cx+i,v=cy+j,c=list[((v+n)%n)*n+(u+n)%n];
  const a=c[0]+(u<0?-1:u>=n?1:0)-x,b=c[1]+(v<0?-1:v>=n?1:0)-y,d=a*a+b*b;
  if(d<best){best=d;hit=c;dx=a;dy=b}
 }
 return [Math.sqrt(best)*n,hit,dx*n,dy*n];
}
function texture(data,size){
 const t=new T.DataTexture(data,size,size,T.RGBAFormat);
 t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;
 t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;t.userData.shared=true;return t;
}
let maps;
function strands(){
 if(maps)return maps;
 // r: 가닥 중심까지의 거리(가운데 1), g: 가닥 길이, b: 가닥 밝기, a: 기우는 방향
 const a=new Uint8Array(SIZE*SIZE*4),b=new Uint8Array(CSIZE*CSIZE*4);
 const fine=cells(CELLS,90217,.86),tufts=cells(CLUMPS,5513,.9);
 for(let y=0,k=0;y<SIZE;y++)for(let x=0;x<SIZE;x++,k+=4){
  const [d,c]=nearest(fine,CELLS,(x+.5)/SIZE,(y+.5)/SIZE);
  a[k]=255*Math.max(0,1-d/.72);a[k+1]=255*c[2];a[k+2]=255*c[3];a[k+3]=255*c[4];
 }
 // rg: 가장 가까운 털 뭉치의 중심 방향, b: 뭉치 길이, a: 뭉치 가장자리까지 거리
 for(let y=0,k=0;y<CSIZE;y++)for(let x=0;x<CSIZE;x++,k+=4){
  const [d,c,dx,dy]=nearest(tufts,CLUMPS,(x+.5)/CSIZE,(y+.5)/CSIZE);
  b[k]=127.5+127.5*Math.max(-1,Math.min(1,dx));b[k+1]=127.5+127.5*Math.max(-1,Math.min(1,dy));
  b[k+2]=255*c[2];b[k+3]=255*Math.max(0,1-d);
 }
 return maps=[texture(a,SIZE),texture(b,CSIZE)];
}

const head=`
#ifdef FUR_SEAM
 uniform sampler2D seamPhoto;
 uniform mat3 seamTransform;
 varying vec3 vSeam;
#endif
uniform sampler2D furStrand,furClump;
uniform vec4 furTile; // 가닥 지도 폭, 뭉치 지도 폭, 모이는 정도, 뿌리 밝기
uniform vec3 furTone;uniform vec2 furGrain; // 가닥별 밝기 차이, 기울기
varying float vFurCut;
varying vec3 vFurPos,vFurDir,vFurBend;varying float vFurLevel;
vec2 furFace(vec3 p,vec3 n){n=abs(n);return n.z>=n.x&&n.z>=n.y?p.xy:n.x>n.y?p.zy:p.xz;}
float furLum(vec3 c){return dot(c,vec3(.3,.59,.11));}
`;
const vertexHead=`
#ifdef FUR_SEAM
 attribute vec3 seamGuide;
 varying vec3 vSeam;
#endif
uniform mat3 furTo,furBack;uniform vec4 furShape; // 길이, 처짐, 흩어짐, 결의 촘촘함
uniform float furLayers;
attribute vec3 furNormal;attribute float furCut;varying float vFurCut;
varying vec3 vFurPos,vFurDir,vFurBend;varying float vFurLevel;
`;
function patch(m,u,shell,fine){
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u);
  s.vertexShader=vertexHead+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  #ifdef FUR_SEAM
   vSeam=seamGuide;
  #endif
  vec3 furP=furTo*position,furN=normalize(furNormal);
  float furH=${shell?'(float(gl_InstanceID)+1.)/furLayers':'0.'};
  vFurPos=furP;vFurDir=furN;vFurLevel=furH;vFurCut=furCut;
  {
   float k=furShape.w;
   vec3 drop=vec3(0.,-1.,0.),swirl=vec3(sin(furP.y*k+2.1*sin(furP.x*k*.61)),sin(furP.x*k*.9+furP.z*k*1.2),cos(furP.y*k*1.27-furP.x*k*.8));
   vec3 bend=drop*furShape.y+swirl*furShape.z;
   bend-=furN*dot(bend,furN);vFurBend=bend;
   // 휘어도 가닥 길이는 그대로 유지합니다.
   #ifdef FUR_SHELL
   vec3 path=normalize(furN+bend*furH*1.15);
   transformed+=furBack*(path*furShape.x*furH);
   #endif
  }`);
  s.fragmentShader=head+s.fragmentShader.replace('#include <map_fragment>',`
  float furKeep=1.,furMask=1.,seamWeight=0.;
  #ifdef FUR_SEAM
   // 정면 무늬는 남기고 외곽에서는 앞뒤 원단이 같은 색과 털 결로 이어지게 합니다.
   seamWeight=1.-smoothstep(1.0,6.5,vSeam.z);
   vec2 sideUV=(seamTransform*vec3(vSeam.xy,1.)).xy;
   float sideLod=max(0.,log2(float(textureSize(seamPhoto,0).x)/88.));
   vec3 sideColor=textureLod(seamPhoto,sideUV,sideLod).rgb;
  #endif
  #ifdef USE_MAP
   vec4 furBase=texture2D(map,vMapUv);
   float furSize=log2(float(textureSize(map,0).x));
   float furNear=furLum(textureLod(map,vMapUv,furSize-5.6).rgb),furMid=furLum(textureLod(map,vMapUv,furSize-4.7).rgb),furWide=furLum(textureLod(map,vMapUv,furSize-2.7).rgb);
   float furDark=furLum(furBase.rgb)/max(.02,furNear),furSpot=furMid/max(.02,furWide);
   // 주변보다 뚜렷하게 어두운 선은 자수입니다. 자수 위와 그 안쪽은 털을 눕힙니다.
   furMask=min(smoothstep(.62,.90,furDark),mix(.05,1.,smoothstep(.70,.88,furSpot)));
   // 확대했을 때 흐려진 자수 결을 되살립니다. 자수 실은 원단보다 볼록하고 매끈합니다.
   furMask=mix(furMask,1.,seamWeight);
   furSew=1.-smoothstep(.12,.62,furMask);
   vec3 furSoft=textureLod(map,vMapUv,1.6).rgb;
   furBase.rgb=clamp(furBase.rgb+(furBase.rgb-furSoft)*mix(.55,1.15,furSew),0.,1.);
   {
    float thread=furLum(furBase.rgb);
    furTilt.xy+=vec2(dFdx(furMask),dFdy(furMask))*1.1*(1.-abs(furSew*2.-1.)*.6)-vec2(dFdx(thread),dFdy(thread))*1.5*furSew;
    // 봉제선처럼 가늘게 눌린 골
    furCrease=(1.-smoothstep(.80,.965,furDark))*(1.-furSew)*(1.-seamWeight);
   }
   diffuseColor*=furBase;
  #endif
  float furPress=furMask;furMask*=vFurCut;
  {
   vec3 n=vFurDir;
   vec2 q=furFace(vFurPos,n),gx=furFace(dFdx(vFurPos),n),gy=furFace(dFdy(vFurPos),n);
   vec4 tuft=textureGrad(furClump,q/furTile.y,gx/furTile.y,gy/furTile.y);
   float h=vFurLevel;
   vec2 pull=(tuft.rg*2.-1.)*furTile.y/${CLUMPS}.;
   vec4 hair=textureGrad(furStrand,(q+pull*h*h*furTile.z)/furTile.x,gx/furTile.x,gy/furTile.x);
   // 결 방향으로 길게 이어진 줄무늬. 짧은 털에서도 빗은 방향이 보이게 합니다.
   float nap=0.;
   #ifdef FUR_FINE
   {
    vec2 way=furFace(vFurBend,n);way/=max(1e-4,length(way));
    float gap=furTile.x/${CELLS}.,wide=furTile.x*1.8;
    for(int i=-3;i<=3;i++)nap+=textureGrad(furStrand,(q+way*float(i)*gap*1.7)/wide,gx/wide,gy/wide).b;
    nap=clamp((nap/7.-.5)*3.4,-1.,1.)*smoothstep(.5,1.6,gap*1.8/max(1e-6,max(length(gx),length(gy))));
   }
   #endif
   // 원단 위에 놓인 자수실의 평행한 결은 확대 시에만 보입니다.
   #ifdef FUR_FINE
    float threadCoord=dot(vFurPos.xy,vec2(.86,.51))/(furTile.x/32.);
    float threadDetail=furSew*(1.-smoothstep(.24,.52,fwidth(threadCoord)));
    float stitch=sin(threadCoord*6.2832);
    furTilt.xy+=vec2(.86,.51)*stitch*threadDetail*.14;
    diffuseColor.rgb*=1.+stitch*threadDetail*.16;
   #endif
   float len=mix(.46,1.,hair.g*hair.g)*mix(1.,.62+.38*tuft.b,furTile.z)*(1.+.22*nap)*furMask*(1.-.45*furCrease);
   #ifdef FUR_SHELL
    float over=hair.r-h/max(.02,len);
    furKeep=smoothstep(-.07,.11,over);
    if(furKeep<.04)discard;
   #endif
   float tip=clamp(h/max(.12,len),0.,1.);
   // 뿌리는 빛이 덜 들고, 끝은 밝습니다. 뭉치 사이의 골도 어둡게 합니다.
   float light=mix(furTile.w,1.14+.10*(1.-furTile.w),pow(tip,.62))*(1.+furGrain.x*(hair.b*2.-1.));
   // 손으로 쓸린 듯한 넓은 결의 명암
   vec4 sweep=textureGrad(furClump,q/(furTile.y*3.7),gx/(furTile.y*3.7),gy/(furTile.y*3.7));
   light*=.965+.07*sweep.b;
   light*=mix(1.,.80+.28*tuft.a,furTile.z*.8);
   // 가닥이 픽셀보다 가늘어지면 평균 밝기로 모아 모래알 같은 잡티를 막습니다.
   float grain=smoothstep(.45,1.7,furTile.x/${CELLS}./max(1e-6,max(length(gx),length(gy))));
   light=mix(mix(furTile.w,1.18,.72),light,.16+.84*grain);
   light*=1.+nap*(.03+furGrain.x*.74);
   light=mix(1.,light,furMask)*(1.-.24*furCrease);
   // 자수 실이 눌러 놓은 둘레의 옅은 그늘
   light*=1.-.26*smoothstep(.02,.45,furPress)*(1.-smoothstep(.45,.98,furPress));
   diffuseColor.rgb*=light;furLight=light;
   float a=hair.a*6.2832;furTilt+=vec3(cos(a),sin(a),0.)*furGrain.y*furMask*(.35+.65*tip)*grain;
  }`)
  .replace('void main() {','float furLight=1.,furSew=0.,furCrease=0.;vec3 furTilt=vec3(0.);\nvoid main() {')
  .replace('#include <color_fragment>',`#include <color_fragment>
  #ifdef FUR_SEAM
   diffuseColor.rgb=mix(diffuseColor.rgb,sideColor*.63*furLight,seamWeight);
  #endif`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n  roughnessFactor=mix(roughnessFactor,.36,furSew);')
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  normal=normalize(normal+furTilt);`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  #ifdef FUR_SEAM
   totalEmissiveRadiance=mix(totalEmissiveRadiance,sideColor*.352,seamWeight);
  #endif
  totalEmissiveRadiance*=furLight;`)
  .replace('#include <opaque_fragment>',`
  { // 역광에서 털끝이 밝아지는 효과
   float rim=pow(1.-clamp(dot(normalize(vViewPosition),normalize(vNormal)),0.,1.),3.2);
   outgoingLight+=diffuseColor.rgb*furTone*rim*(.35+.65*vFurLevel);
  }
  #include <opaque_fragment>`)
  .replace('#include <dithering_fragment>',shell?'gl_FragColor.a=furKeep;\n#include <dithering_fragment>':'#include <dithering_fragment>');
 };
 m.defines={...m.defines,...u.seamPhoto&&{FUR_SEAM:''},...shell&&{FUR_SHELL:''},...fine&&{FUR_FINE:''}};
 m.customProgramCacheKey=()=>'fur-14'+(u.seamPhoto?'p':'')+(shell?'s':'b')+(fine?'f':'');
 m.needsUpdate=true;
}

function normals(mesh,matrix){
 // 앞뒤 원단이 만나는 봉제선에서는 털이 옆으로 눕도록 법선을 바깥쪽으로 맞춥니다.
 const g=mesh.geometry,n=g.attributes.normal,rim=g.userData.rim||0,out=new Float32Array(n.count*3),v=new T.Vector3();
 for(let i=0;i<n.count;i++){
  v.fromBufferAttribute(n,i);if(i<rim)v.z=0;
  v.applyMatrix3(matrix).normalize();v.toArray(out,i*3);
 }
 return new T.BufferAttribute(out,3);
}
// 따로 붙인 자수와 장식 둘레는 털을 깎습니다.
function patches(root,inverse,panels,size){
 const grid=new Map(),v=new T.Vector3(),to=new T.Matrix4();
 root.traverse(m=>{
  if(!m.isMesh||m.isInstancedMesh||panels.includes(m)||!/eye|thread|catchlight|brow|cheek|smile|chin|nose|mouth|stitch|embroid|blush|iris|pupil/i.test(m.name))return;
  to.multiplyMatrices(inverse,m.matrixWorld);
  const a=m.geometry.attributes.position,step=Math.max(1,Math.floor(a.count/2600));
  const tint=m.geometry.attributes.color,veil=tint?.itemSize===4;
  for(let i=0;i<a.count;i+=step){
   if(veil&&tint.getW(i)<.72)continue; // 투명하게 사라지는 가장자리는 자수가 아닙니다.
   v.fromBufferAttribute(a,i).applyMatrix4(to);
   const key=[v.x,v.y,v.z].map(x=>Math.floor(x/size)).join();
   if(!grid.has(key))grid.set(key,[]);grid.get(key).push(v.x,v.y,v.z);
  }
 });
 return {grid,size};
}
function clearing(m,to,trim){
 const a=m.geometry.attributes.position,out=new Float32Array(a.count).fill(1),v=new T.Vector3();
 if(trim?.grid.size)for(let i=0;i<a.count;i++){
  v.fromBufferAttribute(a,i).applyMatrix4(to);
  const c=[v.x,v.y,v.z].map(x=>Math.floor(x/trim.size));let best=4*trim.size**2;
  for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
   const near=trim.grid.get([c[0]+x,c[1]+y,c[2]+z].join());
   if(near)for(let k=0;k<near.length;k+=3)best=Math.min(best,(near[k]-v.x)**2+(near[k+1]-v.y)**2+(near[k+2]-v.z)**2);
  }
  out[i]=T.MathUtils.smoothstep(Math.sqrt(best),trim.size*.45,trim.size);
 }
 return new T.BufferAttribute(out,1);
}
// 윤곽 밖으로 삐져나온 잔털. 정면을 향한 곳에서는 거의 보이지 않고 가장자리에서만 드러납니다.
function flyaway(m,to,back,k,mm,count,seed){
 const g=m.geometry,{position,uv,color,furNormal,furCut}=g.attributes,index=g.index;if(!index)return;
 const r=random(seed),v=[0,1,2].map(()=>new T.Vector3()),e=new T.Vector3(),f=new T.Vector3(),areas=[];let sum=0;
 for(let i=0;i<index.count;i+=3){
  for(let j=0;j<3;j++)v[j].fromBufferAttribute(position,index.getX(i+j)).applyMatrix4(to);
  sum+=e.subVectors(v[1],v[0]).cross(f.subVectors(v[2],v[0])).length();areas.push(sum);
 }
 const parts=3,pos=[],nor=[],tex=[],dye=[],along=[],p=new T.Vector3(),n=new T.Vector3(),d=new T.Vector3(),q=new T.Vector3();
 for(let c=0,t=0;c<count;c++){
  const want=(c+r())/count*sum;while(t<areas.length-1&&areas[t]<want)t++;
  let a=r(),b=r();if(a+b>1){a=1-a;b=1-b}
  const w=[1-a-b,a,b],id=[0,1,2].map(j=>index.getX(3*t+j)),mix=(attr,axis)=>id.reduce((s,i,j)=>s+attr.getComponent(i,axis)*w[j],0);
  if(mix(furCut,0)<.6)continue;
  p.set(mix(position,0),mix(position,1),mix(position,2));n.set(mix(furNormal,0),mix(furNormal,1),mix(furNormal,2)).normalize();
  const length=k.mm*mm*(.40+.46*r()**4),x=r()*2-1,y=r()*2-1,z=r()*2-1;
  const u=uv?[mix(uv,0),mix(uv,1)]:[0,0],shade=.86+.2*r(),rgb=color&&m.material.vertexColors?[0,1,2].map(h=>mix(color,h)*shade):[shade,shade,shade];
  let last=null;
  for(let s=0;s<=parts;s++){
   const h=s/parts;d.copy(n).add(q.set(x*.5,y*.45-.35*k.fall*h,z*.5).multiplyScalar(.35+h)).normalize().multiplyScalar(length*h).applyMatrix3(back).add(p);
   const now=[d.x,d.y,d.z];
   if(last){pos.push(...last,...now);nor.push(n.x,n.y,n.z,n.x,n.y,n.z);tex.push(...u,...u);dye.push(...rgb,...rgb);along.push((s-1)/parts,h)}
   last=now;
  }
 }
 const line=new T.BufferGeometry();
 for(const [name,data,size] of [['position',pos,3],['hairNormal',nor,3],['uv',tex,2],['color',dye,3],['hairAlong',along,1]])line.setAttribute(name,new T.Float32BufferAttribute(data,size));
 const look=new T.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,map:m.material.map||null});
 if(!m.material.map)look.color.copy(m.material.color);
 look.onBeforeCompile=s=>{
  s.vertexShader='attribute vec3 hairNormal;attribute float hairAlong;varying float vHair;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
  {
   vec3 n=normalize(mat3(modelViewMatrix)*hairNormal);
   float face=abs(dot(n,normalize(mvPosition.xyz)));
   vHair=mix(.54,.012,smoothstep(.08,.46,face))*(1.-.84*hairAlong);
  }`);
  s.fragmentShader='varying float vHair;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
  float strength=vHair;
  #ifdef USE_MAP
   // 겹 털뿐 아니라 실루엣 잔털도 자수 밖에서만 보이도록 합니다.
   vec3 luma=vec3(.3,.59,.11);
   float lod=log2(float(textureSize(map,0).x));
   float local=dot(textureLod(map,vMapUv,0.).rgb,luma);
   float wide=dot(textureLod(map,vMapUv,lod-4.).rgb,luma);
   strength*=smoothstep(.45,.86,local/max(.02,wide));
  #endif
  diffuseColor.a*=strength;
  #include <opaque_fragment>`);
 };
 look.customProgramCacheKey=()=>'hair-3';
 const hair=new T.LineSegments(line,look);hair.name='flyaway hairs';hair.userData.shell=true;hair.userData.hair=true;hair.frustumCulled=false;hair.renderOrder=2;
 m.add(hair);
}
export function coat(root,p){
 const kind=pileKind(p);
 if(!kind||root.userData.sculpt)return;
 root.updateMatrixWorld(true);
 const inverse=root.matrixWorld.clone().invert(),panels=[];
 root.traverse(m=>{if(m.isMesh&&(multiview(p.n)?clothMesh(m):/^plush • (front|reverse) panel$/.test(m.name)))panels.push(m)});
 if(!panels.length)return;
 const box=new T.Box3();for(const m of panels)box.expandByObject(m,true);
 const units=(box.max.y-box.min.y)/root.matrixWorld.getMaxScaleOnAxis();
 const mm=units/Math.min(150,Math.max(72,p.mm?.[1]||height(p.pile||p.n)));
 const trim=multiview(p.n)?patches(root,inverse,panels,mm*1.6):null;
 const [strand,clump]=strands(),all=[];
 // 고해상도 사진이 뒤늦게 교체되어도 기존 텍스처를 붙잡지 않습니다.
 const front=root.getObjectByName('plush • front panel');
 const seam=front?.material.map&&front.geometry.hasAttribute('seamGuide')?{
  seamPhoto:{get value(){return front.material.map}},
  seamTransform:{get value(){return front.material.map.matrix}}
 }:null;
 let longest=0;
 for(const m of panels){
  const k=kinds[multiview(p.n)&&longMesh(m)?'fluffy':kind],to=new T.Matrix4().multiplyMatrices(inverse,m.matrixWorld);
  const linear=new T.Matrix3().setFromMatrix4(to),back=linear.clone().invert();
  const length=k.mm*mm,layers={value:16};longest=Math.max(longest,length);
  const u={furStrand:{value:strand},furClump:{value:clump},furTile:{value:new T.Vector4(CELLS*k.gap*mm,CLUMPS*k.clump*mm,k.gather,k.root)},
   furTone:{value:new T.Vector3(.20,.19,.18)},furGrain:{value:new T.Vector2(k.shade,k.tilt)},furTo:{value:linear},furBack:{value:back},furShape:{value:new T.Vector4(length,k.fall,k.wild,.42/mm*.62)},furLayers:layers};

  if(seam&&m.geometry.hasAttribute('seamGuide')){
   Object.assign(u,seam);
   // 뒷면 사진이 없는 경우에도 같은 천의 반사율과 광택을 유지합니다.
   if(!m.material.map&&m.material.isMeshPhysicalMaterial){
    m.material.sheen=front.material.sheen;
    m.material.sheenColor.copy(front.material.sheenColor);
    m.material.specularIntensity=front.material.specularIntensity;
   }
  }
  const g=m.geometry;g.setAttribute('furNormal',normals(m,new T.Matrix3().getNormalMatrix(to)));g.setAttribute('furCut',clearing(m,to,trim,mm));
  const shell=m.material.clone();
  patch(m.material,u,false,p.viewer);patch(shell,u,true,p.viewer);
  shell.alphaToCoverage=true;shell.side=T.FrontSide;
  const layered=new T.InstancedBufferGeometry();
  layered.index=g.index;for(const [name,a] of Object.entries(g.attributes))layered.setAttribute(name,a);
  layered.instanceCount=layers.value;layered.boundingSphere=null;
  const pile=new T.Mesh(layered,shell);
  pile.name='pile • '+kind;pile.userData={shell:true,layers,length};pile.frustumCulled=false;pile.receiveShadow=m.receiveShadow=!!p.viewer;
  m.add(pile);all.push(pile);
  if(p.viewer)flyaway(m,to,back,k,mm,Math.round(34000/panels.length),p.n+all.length*7919);
 }
 root.userData.pile={shells:all,length:longest};
}
// 화면에서 털이 차지하는 픽셀 수에 맞춰 겹 수를 정합니다.
export function comb(root,pixelsPerUnit,limit=52,quality=1){
 const pile=root.userData.pile;if(!pile)return;
 for(const m of pile.shells){
  const n=Math.round(Math.min(limit,Math.max(5,m.userData.length*pixelsPerUnit*1.15*quality)));
  m.userData.layers.value=n;m.geometry.instanceCount=n;
 }
}
