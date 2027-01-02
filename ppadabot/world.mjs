// 빠다봇 주변을 입체로 보여 줍니다. 외부 라이브러리 없이 WebGL2만 씁니다.
import {look,sheet,LAYERS,N,art,useArt,shade,isBlock,stamp,Pack,keptPack,pictureKey} from './blocks.mjs?v=23f34771bb'
import {Figures,known,CALL} from './figures.mjs?v=23f34771bb'
import {Clock,Track,untrail} from './motion.mjs?v=23f34771bb'
import {planMesh} from './area.mjs?v=23f34771bb'
// 공개 조작실은 정적 조명과 간소한 몹을 사용합니다. PC 녹화 재생에는 시간별 효과를 남깁니다.
const SIMPLE=typeof PPADA_WEB_LITE!=='undefined'?PPADA_WEB_LITE:!!globalThis.document?.querySelector?.('meta[name="panel-local"][content=""],meta[name="panel-watch"]')
const FLAT=LAYERS.indexOf('flat'),STRIDE=24 // 무늬 묶음의 앞쪽은 계산해 그린 무늬, 뒤쪽은 색이 들어간 그림입니다.
const VS=`#version 300 es
uniform mat4 vp;uniform float time;uniform float wave;
in vec3 p;in vec4 a;in vec4 c1;in vec4 c2;
out vec2 uv;out vec3 w;flat out int layer;out float sky;out vec3 k1;out vec3 k2;out float torch;flat out float glow;
// 무늬 번호가 255를 넘으면 가로 좌표의 맨 윗자리에 표시합니다. 좌표는 한 점이 7눈금입니다.
void main(){w=p;float far=step(.5,a.x);uv=vec2(a.x*255.-far*128.,a.y*255.)/112.;layer=int(a.z*255.+.5)+int(far)*256;sky=a.w;k1=c1.rgb;k2=c2.rgb;torch=c1.a;glow=c2.a;
 vec3 q=p;${SIMPLE?'':`if(layer==${LAYERS.indexOf('water')})q.y+=wave*sin(time*1.7+p.x*.9+p.z*.7)*.035;`}gl_Position=vp*vec4(q,1.);}`
const MOST=8,SLOT=256 // 한 화면에 합치는 땅의 수(봇마다 가까운 땅과 먼 땅), 땅마다 쓰는 가림판의 크기
// 텍스처와 조명은 원래 경로로 그리고, 시간만 고정합니다.
const SIMPLE_MATERIAL=false
const FS=`#version 300 es
precision highp float;precision highp int;precision mediump sampler2DArray;
uniform sampler2DArray tex;uniform vec3 fog;uniform vec4 rim;uniform vec3 sun;uniform vec3 me;uniform float lamp;uniform float alpha;uniform sampler2D mask;uniform vec4 box[${MOST}];uniform vec2 levels[${MOST}];uniform int slot[${MOST}];uniform int boxes;uniform int over;uniform bool team;uniform vec4 lens;uniform float lensFloor;uniform float lensOuter;uniform int lensCount;uniform vec4 blockers[64];
const int DRAWN=${LAYERS.length};
in vec2 uv;in vec3 w;flat in int layer;in float sky;in vec3 k1;in vec3 k2;in float torch;flat in float glow;
out vec4 o;
${SIMPLE_MATERIAL?`
vec3 surface(vec3 c,inout float opacity){
 if(layer==${LAYERS.indexOf('water')})opacity*=.84;
 if(layer==${LAYERS.indexOf('beam')}){opacity*=.48;return k1;}
 if(layer==${LAYERS.indexOf('tint')}&&alpha<.8){
   vec2 border=min(uv,1.-uv);
   opacity*=min(border.x,border.y)<.065?.88:.40;
   return k1*.95;
 }
 return c;
}`:`
// 격자에 고정된 무늬를 시간에 따라 바꾼다. 카메라를 움직여도 흐름이 지형에서 떨어지지 않는다.
uniform float time;
float grain(vec2 p){
 vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
float mist(vec2 p){
 vec2 i=floor(p),t=fract(p);t=t*t*(3.-2.*t);
 return mix(mix(grain(i),grain(i+vec2(1,0)),t.x),mix(grain(i+vec2(0,1)),grain(i+1.),t.x),t.y);
}
// 흐르는 물과 용암은 흐르는 쪽으로 결을 눕히고, 그쪽을 가리키는 옅은 줄을 얹는다. 방향은 둘째 색(k2)에 담겨 온다. 움직이지는 않는다.
// 반환값: x는 결(0~1), y는 화살 줄의 세기
vec2 stream(vec3 d){
 vec3 q=floor(w*16.)/16.;float along,across;
 if(d.z>.75){vec3 n=abs(normalize(cross(dFdx(w),dFdy(w))));along=-q.y;across=n.x>n.z?q.z:q.x;}
 else{vec2 f=normalize(d.xy*2.-1.);along=dot(q.xz,f);across=dot(q.xz-floor(w.xz)-.5,vec2(-f.y,f.x))+.5;}
 float grainy=mist(vec2((across+floor(dot(w.xz,vec2(1.)))*3.)*7.,along*1.3))*.62+mist(vec2(across*13.,along*2.3))*.38;
 float tip=fract(along+abs(fract(across)-.5)*.9);
 return vec2(grainy,smoothstep(.0,.05,tip)*(1.-smoothstep(.13,.2,tip))*step(abs(fract(across)-.5),.34));
}
vec3 surface(vec3 c,inout float opacity){
 if(layer==${LAYERS.indexOf('water')}||layer==${LAYERS.indexOf('lava')}){
  bool wet=layer==${LAYERS.indexOf('water')};
  if(k2.z>.25){
    vec2 s=stream(k2);
    if(wet){opacity*=.86;return c*(.72+.5*s.x)+smoothstep(.62,.8,s.x)*vec3(.05,.08,.12)+s.y*vec3(.24,.27,.3);}
    return mix(vec3(.66,.1,.012),vec3(1.,.64,.07),smoothstep(.25,.75,s.x))+s.y*vec3(.2,.42,.3);
  }
  vec2 p=floor((w.xz+vec2(.45,1.)*w.y)*16.)/16.;
  float age=time*(wet?.42:.21);
  float r=mist(p*2.8+vec2(age,-age))*.64+mist(p*5.1+vec2(-age,.35*age))*.36;
  if(wet){
    float foam=1.-smoothstep(.0,.056,abs(r-.64));
    opacity*=.84;
    return c*(.85+.42*r)+foam*vec3(.07,.15,.15);
  }
  return mix(vec3(.69,.105,.012),vec3(1.,.68,.075),smoothstep(.27,.73,r))+vec3(.12,.11,.02)*step(.72,r);
 }
 if(layer==${LAYERS.indexOf('fire')}){
   vec2 p=floor(uv*16.)/16.;
   float y=1.-p.y;
   float hot=mist(vec2(p.x*5.+w.x+w.z*2.,p.y*3.+time*3.));
   float strength=hot*.65+.5-y*.85-abs(p.x-.5)*.69;
   if(strength<.015)discard;
   return mix(k2,k1,smoothstep(.08,.66,strength));
 }
 if(layer==${LAYERS.indexOf('rift')}){
   vec2 p=floor(vec2(w.x+w.z,w.y)*16.)/16.;
   float a=mist(p*2.+vec2(time*.4,-time*.65));
   float swirl=sin(a*10.+p.y*3.+time*1.3+mist(p*5.-time*.2));
   return mix(vec3(.25,.042,.51),vec3(.82,.34,.98),.25+.32*swirl+.37*a);
 }
 if(layer==${LAYERS.indexOf('voidsky')}){
   vec2 p=floor((w.xz+w.y)*24.+vec2(.4,.7)*time);
   float r=grain(p);
   return mix(vec3(.012,.038,.08),vec3(.37,.94,.83),step(.964,r)*(.55+.43*cos(time+r*350.)))+vec3(.04,.01,.075)*mist(p/10.+time*.17);
 }
 if(layer==${LAYERS.indexOf('tint')}&&alpha<.8){
   vec2 border=min(uv,1.-uv);
   opacity*=min(border.x,border.y)<.065?.88:.40;
   return k1*.95;
 }
 if(layer==${LAYERS.indexOf('beam')}){
   float stripe=.5+.5*sin(uv.x*6.283+w.y*2.8-time*3.5);
   opacity*=.36+.24*stripe;
   return k1*(.84+.16*stripe);
 }
 return c;
}`}
void main(){
 // 받은 땅은 앞에 있을수록 자세합니다. 앞선 땅이 있는 자리에는 뒤엣것을 그리지 않습니다. q는 받은 땅들을 합친 것의 끝까지 남은 칸 수입니다.
 vec3 faceNormal=normalize(cross(dFdx(w),dFdy(w)))*(gl_FrontFacing?1.:-1.);
 float q=0.;vec2 e=clamp(fwidth(w.xz),.02,.7); // e는 화면 한 점의 너비입니다. 이음매에서 그만큼 겹쳐 그려야 틈이 안 보입니다.
 for(int i=0;i<boxes;i++){vec4 k=box[i];if(w.x>k.x&&w.x<k.z&&w.z>k.y&&w.z<k.w){float m=texelFetch(mask,ivec2(floor(w.xz-k.xy))+ivec2(0,slot[i]*${SLOT}),0).r*255.;
 if(i<over&&m>95.&&w.y>=levels[i].x&&w.y<=levels[i].y&&all(greaterThan(w.xz,k.xy+e))&&all(lessThan(w.xz,k.zw-e)))discard;q=max(q,m>95.?(m-100.)/20.:m/10.);}}
 vec4 t=texture(tex,vec3(uv,float(layer)));
 if(t.a<.5&&${SIMPLE_MATERIAL?'':`layer!=${LAYERS.indexOf('fire')}&&`}!(layer==${LAYERS.indexOf('tint')}&&alpha<.8))discard;
 vec3 base=layer==${LAYERS.indexOf('water')}?k1*(t.r*1.275):layer==${LAYERS.indexOf('lava')}?mix(k1,vec3(1.,.827,.302),t.g)*(t.r*1.275):layer<DRAWN?mix(k1,k2,t.g)*(t.r*1.275):t.rgb*k1;
 float near=lamp*clamp(1.15-distance(w,me+vec3(0.,1.,0.))/13.,0.,1.);
 vec3 light=max(max(sun*sky,vec3(1.,.8,.52)*torch),vec3(1.,.93,.8)*near*sky);
 float opacity=alpha;
 vec3 litBase=base*max(light,vec3(glow));
 vec3 c=surface(litBase,opacity);
${SIMPLE_MATERIAL?'':`
 // 한 픽셀 안에 여러 칸이 들어가는 거리에서 물결과 포털의 잔무늬를 줄인다.
 if(layer==${LAYERS.indexOf('water')}||layer==${LAYERS.indexOf('lava')}||layer==${LAYERS.indexOf('rift')}||layer==${LAYERS.indexOf('voidsky')})c=mix(c,litBase,smoothstep(.12,.62,max(e.x,e.y)));`}
 float f=boxes>0?1.-smoothstep(.6,6.,q):smoothstep(rim.z,rim.w,distance(w.xz,rim.xy));
 if(team&&boxes>0){
   f=0.; // 기억한 땅과 이어지는 데가 허옇게 뜨지 않게 가장자리를 흐리지 않습니다.
 }
 // 원 안은 벽을 그리지 않고, 원 밖에서부터 서서히 원래 불투명도로 돌아간다.
 if(lensCount!=0){
   float radius=length(gl_FragCoord.xy-lens.xy);
   bool covered=false;
   if(radius<lensOuter && w.y>lensFloor && gl_FragCoord.w*lens.w>1.){
     vec3 cell=floor(w-faceNormal*.003),n=abs(faceNormal);
     int axis=n.x>.5?1:n.y>.5?2:4;
     for(int i=0;i<abs(lensCount);++i){
       if(all(equal(cell,blockers[i].xyz))){covered=(int(blockers[i].w)&axis)!=0;break;}
     }
   }
   if(lensCount>0){
     if(covered)discard;
   }else{
     if(!covered||radius<=lens.z)discard;
     opacity*=smoothstep(lens.z,lensOuter,radius);
   }
 }
 o=vec4(mix(c,fog,f),opacity*(1.-f*step(opacity,.99)));
}`
// 하늘: 지평선은 안개색, 위로 갈수록 하늘색. 네모난 해와 달, 별, 구름도 여기서 계산해 그립니다.
const SKYV=`#version 300 es
out vec2 q;void main(){q=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(q,1.,1.);}`
const SKYF=SIMPLE_MATERIAL?`#version 300 es
precision highp float;
uniform vec3 fog;uniform vec3 top;in vec2 q;out vec4 o;
void main(){o=vec4(mix(fog,top,smoothstep(-.8,1.,q.y)),1.);}`:`#version 300 es
precision highp float;
uniform vec3 fog;uniform vec3 top;uniform vec3 rt;uniform vec3 up;uniform vec3 dir;uniform vec4 lens;uniform vec3 eye;uniform float ang;uniform float night;uniform float time;uniform float open;
in vec2 q;out vec4 o;
float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*p.y*17.);}
void main(){
 vec3 d=normalize(rt*(q.x-lens.z)*lens.y/lens.x+up*(q.y-lens.w)/lens.x-dir);
 vec3 c=mix(fog,top,smoothstep(-.02,.42,d.y));
 if(open>.5){
  vec3 s=vec3(cos(ang),sin(ang),0.),t=vec3(-sin(ang),cos(ang),0.);
  if(night>.02){vec3 g=vec3(dot(d,s),dot(d,t),d.z);vec2 k=g.xy/(abs(g.z)+.35)*60.+g.z*7.;vec2 i=floor(k);if(h(i)>.985&&distance(fract(k),vec2(.5))<.3)c+=vec3(.75)*night*smoothstep(0.,.2,d.y);}
  float a=dot(d,s);vec2 p=vec2(d.z,dot(d,t))/max(abs(a),.001);
  // 해는 하늘색과 섞어 작고 은은하게 그립니다. 주변 밝기와 지형 조명은 그대로 둡니다.
  if(a>0.&&max(abs(p.x),abs(p.y))<.022)c=mix(c,vec3(.94,.85,.62),.75);
  if(a<0.&&max(abs(p.x),abs(p.y))<.075){vec2 m=floor((p+.075)/.01875);c=mix(c,vec3(.86,.88,.93)-.16*step(.62,h(m)),.25+.75*night);}
  if(d.y>.015){float l=(192.-eye.y)/d.y;vec2 w=eye.xz+d.xz*l+vec2(time*.9,0.),i=floor(w/12.);float n=h(floor(i/3.))*.55+h(i)*.45;
   if(n>.6)c=mix(c,mix(vec3(1.),top*.5+.12,night),.78*(1.-smoothstep(260.,900.,l)));}
 }
 o=vec4(c,1.);
}`
// 게임 시각(0~23999)마다의 하늘. 낮은 하늘색, 해 질 녘은 주황과 보라, 밤은 어두운 남색에 달과 별, 해 뜰 녘은 연한 분홍입니다.
// 가벼운 화면(SIMPLE)은 늘 낮 12시 하늘이라 밤과 아침이 구분되지 않았습니다(빠다씨, 2026-12-31: “밤하고 아침하고 구분이 안 가니까 하늘색을 바꿔줘”). 밤에도 땅은 알아볼 만큼 밝게 둡니다.
const DAYSKY={fog:[.70,.81,.92],top:[.50,.68,.89],sun:[.93,.93,.91],night:0},NIGHTSKY={fog:[.17,.21,.40],top:[.035,.05,.17],sun:[.66,.71,.92],night:1},SETSKY={fog:[.95,.57,.36],top:[.36,.34,.60],sun:[.98,.78,.64],night:.18},RISESKY={fog:[.98,.76,.66],top:[.50,.58,.84],sun:[.97,.86,.78],night:.1}
const SKYS=[[0,RISESKY],[1100,DAYSKY],[11200,DAYSKY],[12500,SETSKY],[13700,NIGHTSKY],[22300,NIGHTSKY],[23300,RISESKY],[24000,RISESKY]]
// 서버가 보내는 수면 좌표는 머리 칸 아래에 있을 수 있다. 시선 대신 두 칸의 방향과 매트리스 높이를 사용한다.
const bedDirs=[[0,1],[-1,0],[0,-1],[1,0]]
export function bedPlace(at,block){
  const [x,y,z]=at.map(Math.floor)
  let best=null,cost=Infinity
  for(const h of [0,1,-1,2,-2])for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
    const X=x+i,Y=y+h,Z=z+j,name=block(X,Y,Z)
    const m=name&&/^(?:\w+_)?bed#([0-3])(h?)$/.exec(name);if(!m)continue
    const [dx,dz]=bedDirs[+m[1]],hx=X+(m[2]?0:dx),hz=Z+(m[2]?0:dz)
    const foot=block(hx-dx,Y,hz-dz),head=block(hx,Y,hz)
    const full=!!head&&!!foot&&head===foot+'h'
    const d=Math.hypot(at[0]-hx-.5,at[2]-hz-.5)+Math.abs(h)*.16+(full?0:1)
    if(d<cost){best={at:[hx+.5-dx*.5,Y+.56,hz+.5-dz*.5],yaw:Math.atan2(dx,dz)};cost=d}
  }
  return best
}
export function sleepStep(p,T,block){
  const down=!!(p.flags&32)
  if(!down&&!p.bed){p.rest=0;return}
  if(down&&(!p.bed||!p.bed.found||Math.hypot(...p.bed.at.map((v,i)=>v-p.at[i]))>4)){
    const r=bedPlace(p.at,block)
    if(r)p.bed={...r,found:true}
    else if(!p.bed||p.bed.found)p.bed={at:p.at.slice(),yaw:p.body}
  }
  if(!p.bed)return
  if(p.down!==down){
    p.startRest=p.rest??(down?1:0);p.bedTime=T;p.down=down
  }
  const t=clamp((T-p.bedTime)/(down?540:410),0,1),k=p.rest=lerp(p.startRest,down?1:0,t*t*(3-2*t))
  if(!down&&t>=1){p.bed=null;p.top=0;return}
  p.at=p.at.map((v,i)=>lerp(v,p.bed.at[i],k))
  p.top=lerp(1.82,.58,k);p.pace=p.amount=p.hit=p.climb=p.lie=0
}
export function skyTime(scene,now){
  const skip=scene.sunrise
  if(!skip)return scene.day
  const k=clamp((now-skip.at)/1500,0,1)
  if(k===1){scene.sunrise=null;return scene.day}
  return (skip.from+((scene.day-skip.from+24000)%24000)*k*k*(3-2*k))%24000
}
export function daySky(day){
  const t=((Number(day)||0)%24000+24000)%24000,i=SKYS.findIndex(k=>k[0]>t),[a,A]=SKYS[i-1],[b,B]=SKYS[i],k=(t-a)/(b-a),e=k*k*(3-2*k),mix=(u,v)=>u.map((n,j)=>n+(v[j]-n)*e)
  return {fog:mix(A.fog,B.fog),top:mix(A.top,B.top),sun:mix(A.sun,B.sun),night:A.night+(B.night-A.night)*e}
}
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
const move=(x,y,z)=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]),size=k=>new Float32Array([k,0,0,0,0,k,0,0,0,0,k,0,0,0,0,1]),chain=(...m)=>m.reduce(mul)
const rotX=a=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1])},rotY=a=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1])},rotZ=a=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1])}
const lerp=(a,b,t)=>a+(b-a)*t,turn=(a,b,t)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
// 봇의 눈으로 볼 때 화면이 고개를 그대로 따라가면 싸우거나 두리번거릴 때 어지럽습니다. 조금 돌린 것은 무시하고, 크게 돌리면 정해진 빠르기 안에서 부드럽게 따라갑니다.
export function ease(at,want,v,dt,{slack=.16,tau=.42,top=1.5}={}){
  const gap=Math.atan2(Math.sin(want-at),Math.cos(want-at)),far=Math.sign(gap)*Math.max(0,Math.abs(gap)-slack)
  v+=(clamp(far/tau,-top,top)-v)*(1-Math.exp(-dt*9));return [at+v*dt,v]
}
const hue=n=>{let h=7;for(const c of n)h=(h*33+c.charCodeAt(0))>>>0;return h}
const hex=h=>[h>>16,h>>8&255,h&255]
// 면마다: 방향, 네 꼭짓점, 무늬 좌표, 기본 밝기
// 이전 녹화는 화면에 잡힌 피라미드로 판단하고, 새 녹화는 봇이 확인한 결과를 우선한다.
export function beaconPath(land,x,y,z,active){
 const {s:[w,h,d],v,p}=land
 const block=(a,b,c)=>a>=0&&a<w&&c>=0&&c<d&&b>=0&&b<h?p[v[a+c*w+b*w*d]]?.split('#')[0]:''
 if(active==='0')return []
 if(active!=='1')for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
   if(!/^(iron|gold|diamond|emerald|netherite)_block$/.test(block(x+dx,y-1,z+dz)))return []
 }
 const sections=[]
 let color=[179,240,247],start=y+.86,colored=false
 for(let i=y+1;i<h;i++){
   const n=block(x,i,z)
   if(!n||n==='air'||n==='bedrock')continue
   if(/stained_glass(_pane)?$/.test(n)){
     const tint=look(n).c1.map(a=>Math.round(48+a*.8))
     if(i>start)sections.push([start,i,color])
     color=colored?color.map((c,j)=>Math.round((c+tint[j])/2)):tint;colored=true;start=i
   }else if(active!=='1'&&look(n)?.solid)return []
 }
 sections.push([start,Math.max(h,y+184),color])
 return sections
}
function pillar(buffer,x,y,z,lo,hi,width,color,layer){
 for(const face of FACES.slice(1,5)){
  buffer.room(4,6)
  face.v.forEach(([a,b,c],i)=>buffer.vertex(x+(a-.5)*width,y+(b?hi:lo),z+(c-.5)*width,...face.t[i],layer,1,color,0,color,1))
  buffer.quad()
 }
}
const effects='효과 신속 감속 성급함 채굴피로 힘 즉시회복 즉시피해 점프강화 멀미 재생 저항 화염저항 수중호흡 투명 실명 야간투시 허기 나약함 독 위더 체력증가 흡수 포화 공중부양 치명적인독 전달체의힘 느린낙하 흉조 마을의영웅 어둠 시련의징조 돌풍 방적 점액화 감염 습격의징조 노틸러스의숨결'.split(' ')
const colors='ffffff 7bdafa 7695bd f9d65c 997647 e35c42 ff5367 762144 83f475 81569d f45e9b 9c6c56 fba245 4c95fe a6c2be 565464 75eb5d 82945b 71716a 85ae3c 514754 e9704d ffdf57 fd9d62 d1f3ff 4e9823 55decc f9ede0 608772 47cd90 473357 46c3ba bfdde4 bfb3a1 9acb68 989289 458c77 66cfe6'.split(' ').map(x=>parseInt(x,16))
export function statusText(list){
 return (Array.isArray(list)?list:[]).filter(Array.isArray).map(([id,n])=>(effects[id]||'효과 '+id)+(id&&n>1?' '+n:'')).join(' · ')
}
const FACES=[
  {n:[0,1,0],v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],t:[[0,0],[0,1],[1,1],[1,0]],l:1,s:0},
  {n:[0,0,1],v:[[0,1,1],[0,0,1],[1,0,1],[1,1,1]],t:[[0,0],[0,1],[1,1],[1,0]],l:.8,s:1},
  {n:[0,0,-1],v:[[1,1,0],[1,0,0],[0,0,0],[0,1,0]],t:[[0,0],[0,1],[1,1],[1,0]],l:.8,s:1},
  {n:[1,0,0],v:[[1,1,1],[1,0,1],[1,0,0],[1,1,0]],t:[[0,0],[0,1],[1,1],[1,0]],l:.62,s:1},
  {n:[-1,0,0],v:[[0,1,0],[0,0,0],[0,0,1],[0,1,1]],t:[[0,0],[0,1],[1,1],[1,0]],l:.62,s:1},
  {n:[0,-1,0],v:[[0,0,1],[0,0,0],[1,0,0],[1,0,1]],t:[[0,0],[0,1],[1,1],[1,0]],l:.5,s:2}
]
// 울타리와 담, 유리판은 이웃과 이어지는 쪽으로만 뻗습니다.
const LINK={fence:{post:[.375,0,.375,.625,1,.625],arm:[[.4375,.375,.5625],[.4375,.75,.9375]]},wall:{post:[.25,0,.25,.75,1,.75],arm:[[.3125,0,.8125]]},pane:{post:[.4375,0,.4375,.5625,1,.5625],arm:[[.4375,0,1]]}}
// 무늬를 90도씩 돌립니다(침대, 방향 있는 블록의 윗면).
const spin=(u,v,r)=>r===1?[v,1-u]:r===2?[1-u,1-v]:r===3?[1-v,u]:[u,v]
const DIRS=[[0,-1,'n'],[0,1,'s'],[1,0,'e'],[-1,0,'w']]
// 블록의 쓰임. 봇의 길 찾기와 같은 기준입니다: 지나갈 수 있음, 딛고 설 수 있음, 물, 뜨거움, 막힘(잎, 울타리, 문, 포털).
const OPEN=0,FLOOR=1,WET=2,HOT=3,SHUT=4
export function usage(name){
  const n=name.split('#')[0],b=look(name)
  if(/^((flowing_)?lava|(soul_)?(fire|campfire)|magma(_block)?|powder_snow|cactus)$/.test(n))return HOT
  if(b?.water)return WET
  if(!b&&!/^(barrier|unknown)$/.test(n)||/^(cross|rows|plate)$/.test(b?.shape)&&!/bamboo$|azalea$|pitcher_crop$|shelf_mushroom$|^web$/.test(n)||
    /torch$|^(ladder|snow_layer|lever|(glow_)?frame|(crimson|warped)_(roots|fungus)|nether_sprouts|leaf_litter)$|(?<!hanging)_sign$|(pressure_plate|button)$/.test(n))return OPEN
  return !b||b.leaf||b.link||/^(post|small)$/.test(b.shape)||/door$|gate$|portal|^web$|lantern$|candle/.test(n)?SHUT:FLOOR
}
const BOX={low:[0,0,0,1,.94,1],half:[0,0,0,1,.5,1],thin:[0,0,0,1,.1,1],post:[.36,0,.36,.64,1,.64],small:[.25,0,.25,.75,.6,.75],inset:[.06,0,.06,.94,.9,.94]}
// 지도에서 직접 묻는 질문만 처리합니다. 사냥 지시나 봇의 말은 표시를 켜지 않습니다.
const passive=new Set('happy_ghast skeleton_horse zombie_horse strider sniffer iron_golem copper_golem allay wandering_trader'.split(' '))
const monster=p=>p.kind==='foe'||(!['bot','player','item'].includes(p.kind)&&!!CALL[p.name]&&!passive.has(p.name))
export function asksMonsters(text){
  const s=text.replace(/\s/g,'').replace(/^[.>＞!！<＜%％&＆]/,'').replace(/[?!？！~.]+$/,'')
  return /^(?:(?:빠다봇아?|봇아|혹시|지금|현재|여기|우리|내|네|너|봇|주변|주위|근처|가까이|이근방)(?:에|에는|에있는|엔|의)?)*(?:적대적인?|적대)?(?:몬스터|몹|괴물|적)(?:들)?(?:가|이|은|는|을|를|도)?(?:(?:어디에?|몇마리|뭐가?|좀|위치|표시)?(?:있어|있니|있냐|있나|있음|있을까|없어|없니|없나|보여줘|보여|보이니|보이나|알려줘|찾아줘|확인해줘)|어디야|몇마리야|표시해줘)(?:요)?$/.test(s)
}
// 상자 본체와 같은 치수입니다. 큰 상자의 두 칸 사이에는 선을 그리지 않습니다.
export function crateBounds(c){
  const [x,y,z]=c.at,[X,Z]=c.two||[x,z],r=c.two?1/16:BOX.inset[0]
  return [[Math.min(x,X)+r,y,Math.min(z,Z)+r],[Math.max(x,X)+1-r,y+(c.two ? .875 : BOX.inset[4]),Math.max(z,Z)+1-r]]
}
const isChest=n=>/^(?:\w*chest|barrel|\w*shulker_box)(?:#|$)/.test(n)
function hitsBox(eye,d,lo,hi,limit){
  let start=0,end=limit
  for(let i=0;i<3;i++){
    if(!d[i]){if(eye[i]<lo[i]||eye[i]>hi[i])return false;continue}
    const a=(lo[i]-eye[i])/d[i],b=(hi[i]-eye[i])/d[i]
    start=Math.max(start,Math.min(a,b));end=Math.min(end,Math.max(a,b))
    if(start>end)return false
  }
  return true
}
class Mesh{
  constructor(){this.f=new Float32Array(1<<16);this.b=new Uint8Array(this.f.buffer);this.i=new Uint32Array(1<<14);this.nv=0;this.ni=0}
  clear(){this.nv=this.ni=0}
  room(v,i){
    if((this.nv+v)*STRIDE>this.b.length){const f=new Float32Array(this.f.length*2);f.set(this.f);this.f=f;this.b=new Uint8Array(f.buffer)}
    if(this.ni+i>this.i.length){const n=new Uint32Array(this.i.length*2);n.set(this.i);this.i=n}
  }
  vertex(x,y,z,u,v,layer,sky,c1,torch,c2,glow){
    const k=this.nv*6,q=this.nv*STRIDE,b=this.b
    this.f[k]=x;this.f[k+1]=y;this.f[k+2]=z
    b[q+12]=Math.round(u*112)+(layer>255?128:0);b[q+13]=Math.round(v*112);b[q+14]=layer&255;b[q+15]=clamp(sky,0,1)*255
    b[q+16]=c1[0];b[q+17]=c1[1];b[q+18]=c1[2];b[q+19]=clamp(torch,0,1)*255
    b[q+20]=c2[0];b[q+21]=c2[1];b[q+22]=c2[2];b[q+23]=clamp(glow,0,1)*255
    return this.nv++
  }
  quad(flip){const s=this.nv-4,i=this.i;let n=this.ni;if(flip){i[n++]=s+1;i[n++]=s+2;i[n++]=s+3;i[n++]=s+1;i[n++]=s+3;i[n++]=s}else{i[n++]=s;i[n++]=s+1;i[n++]=s+2;i[n++]=s;i[n++]=s+2;i[n++]=s+3}this.ni=n}
}
// 도면에는 물과 용암을 부은 자리만 있고 흐르는 자리는 없어서, 공장을 미리 볼 때 물길이 비어 보였습니다(빠다씨, 2027-01-02 19:44). 게임처럼 흘려 보고 그 자리를 채웁니다.
// 물은 일곱 칸, 용암은 세 칸까지. 밑이 비면 떨어지고, 네 칸(용암은 두 칸) 안에 떨어질 데가 있으면 그쪽으로만 갑니다. 도면 밖으로는 안 흘립니다. 짓는 재료와 순서는 안 바뀝니다.
export function flood(h){
  const [W,H,D]=h.s,S=W*D,kind=h.p.map(n=>/^(flowing_)?water(#|$)/.test(n)?1:/^(flowing_)?lava(#|$)/.test(n)?2:!n||/^(air|cave_air|void_air|structure_void)$/.test(n)?0:3)
  if(!kind.some(k=>k===1||k===2)||h.v.length>3e6)return h
  const p=h.p.slice(),v=p.length+24>255&&h.v.BYTES_PER_ELEMENT<2?Uint16Array.from(h.v):h.v.slice(),kindAt=i=>v[i]?kind[v[i]]??3:0,level=new Map(),names=new Map();let changed=false
  const id=(k,d)=>{const n=(k===1?'water':'lava')+'#'+d;let q=names.get(n);if(q===undefined){q=p.indexOf(n);if(q<0){q=p.length;p.push(n)}kind[q]=k;names.set(n,q)}return q}
  for(const k of [1,2]){
    const far=k===1?4:2,step=k===1?1:2,queue=[];for(let i=0;i<v.length;i++)if(kindAt(i)===k){const d=+(h.p[v[i]].split('#')[1]||0);level.set(i,d);if(!d)queue.push(i)}
    const empty=i=>!kindAt(i),sides=i=>{const x=i%W,z=(i/W|0)%D,o=[];if(x)o.push(i-1);if(x<W-1)o.push(i+1);if(z)o.push(i-W);if(z<D-1)o.push(i+W);return o},hole=i=>i>=S&&(empty(i-S)||kindAt(i-S)===k&&level.get(i-S)>0)
    const put=(i,d)=>{const was=level.get(i);if(was!==undefined&&was%8<=d%8&&(was>=8||d<8))return;if(was===0)return;level.set(i,d);v[i]=id(k,d);changed=true;queue.push(i)}
    for(let n=0;n<queue.length&&n<400000;n++){
      const i=queue[n],d=level.get(i);if(i>=S&&(empty(i-S)||kindAt(i-S)===k&&level.get(i-S)>0)){put(i-S,8);if(d)continue;if(sides(i).filter(j=>level.get(j)===0&&kindAt(j)===k).length<3)continue}
      if(d&&i>=S&&kindAt(i-S)===k)continue
      const next=(d>=8?0:d)+step;if(next>7)continue
      const open=sides(i).filter(j=>empty(j)||kindAt(j)===k&&level.get(j)>0);let best=99,to=[]
      for(const j of open){ // 떨어질 데까지의 걸음
        let dist=99;const seen=new Set([i,j]),line=[[j,0]];for(const [q,m] of line){if(hole(q)){dist=m;break}if(m<far)for(const t of sides(q))if(!seen.has(t)&&(empty(t)||kindAt(t)===k&&level.get(t)>0)){seen.add(t);line.push([t,m+1])}}
        if(dist<best){best=dist;to=[j]}else if(dist===best)to.push(j)
      }
      for(const j of to)put(j,next)
    }
  }
  return changed?{...h,p,v}:h
}
export async function unpack(world){
  const raw=Uint8Array.from(atob(world.d),c=>c.charCodeAt(0)),size=world.s[0]*world.s[1]*world.s[2]
  let v=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())
  // 블록 종류가 256가지를 넘으면 칸마다 두 바이트입니다. 앞 절반이 아래 바이트, 뒤 절반이 위 바이트입니다(봇의 wide.js squash).
  if(world.p.length>256&&v.length===size*2){const w=new Uint16Array(size);for(let i=0;i<size;i++)w[i]=v[i]|v[i+size]<<8;v=w}
  if(v.length!==size)throw Error('지형 크기가 맞지 않습니다')
  return {o:world.o,s:world.s,p:world.p,v}
}
// 관전할 때는 갑옷을 벗겨 스킨을 보여 줍니다. 손에 든 것과 방패, 겉날개, 몬스터의 갑옷은 그대로 둡니다.
export const shed=gear=>gear?.map((n,i)=>i>1&&/_(?:helmet|chestplate|leggings|boots)$/.test(n||'')?null:n)
// 같은 자리를 잇달아 두 번 눌렀는지. 한 번만 누른 것으로는 봇을 보내지 않습니다(빠다씨 지시, 2026-12-26).
export function twice({ms=650,far=44}={}){
  let last=null
  return (x,y,now=performance.now())=>{const two=!!last&&now-last.t<=ms&&Math.hypot(x-last.x,y-last.y)<=far;last=two?null:{x,y,t:now};return two}
}
// 봇이 떠난 땅을 보던 모습 그대로 남깁니다. 먼 땅 타일을 지우지 않고 넘겨받아 같은 무늬로 그립니다(빠다씨 지시, 2026-12-29 01:43: “불러왔던 지형들도 … 원래 표시하던 대로만 유지하면 되는데”).
// 전에는 겉면의 높이와 색만 적어 두고 무늬 없는 어두운 기둥으로 다시 그려서 이상해 보였습니다. 되돌리지 마세요. 이동할 X/Z 선택에만 사용하고 길찾기·상자 선택·생물 표시에는 쓰지 않습니다.
// 화면에 그린 지형의 경계에서 시작한다. 시점을 멀리 빼도 카메라와 땅 사이 빈 공간은 건너뛴다.
function traceLand(eye,d,o,size,limit,visit){
  let start=0,end=limit,side=-1
  for(let i=0;i<3;i++){
    if(!d[i]){if(eye[i]<o[i]||eye[i]>=o[i]+size[i])return;continue}
    const a=(o[i]-eye[i])/d[i],b=(o[i]+size[i]-eye[i])/d[i]
    if(Math.min(a,b)>start){start=Math.min(a,b);side=i}
    end=Math.min(end,Math.max(a,b));if(start>=end)return
  }
  const step=d.map(Math.sign),delta=d.map(v=>Math.abs(1/v)),cell=eye.map((v,i)=>Math.floor(v+d[i]*(start+1e-7)))
  const next=cell.map((v,i)=>d[i]?(v+(step[i]>0?1:0)-eye[i])/d[i]:Infinity)
  for(let t=start;t<end;){
    if(side>=0&&visit(cell,side,step[side],t))return
    side=next[0]<next[1]?(next[0]<next[2]?0:2):(next[1]<next[2]?1:2)
    t=next[side];cell[side]+=step[side];next[side]+=delta[side]
  }
}
// 이전 지형은 좌표 선택용 높이만 남긴다. 현장에 가까워졌을 때 봇이 다시 길을 확인한다.
export function tileHeights(j,[a,b,c,d]){
  const {o:[X,Y,Z],s:[W,H,D],v}=j.land,top=new Int16Array(1024).fill(-32768)
  for(let z=c;z<d;z++)for(let x=a;x<b;x++){
    const i=x+z*W
    for(let y=H-1;y>=0;y--){
      const k=j.uses[v[i+y*W*D]]
      if(k===OPEN)continue
      if(k!==HOT)top[((X+x)&31)+((Z+z)&31)*32]=Y+y
      break
    }
  }
  return top
}
// 도면을 놓을 바닥을 고를 때 지나치는 것과 땅으로 보는 것. 봇의 house.js commonFloor와 같은 규칙입니다.
const SKIM=/^(?:(?:soul_)?(?:wall_)?torch|short_grass|tall_grass|tallgrass|grass|wildflowers|sunflower|rose_bush|lilac|peony|large_fern|fern|poppy|dandelion|cornflower|allium|blue_orchid|azure_bluet|lily_of_the_valley|oxeye_daisy|[a-z]+_tulip|pink_petals|torchflower|wither_rose)$|leaves|_log$|_stem$|_wood$|snow_layer|carpet$|azalea|bamboo|mushroom_block/,SOIL=/^(grass_block|dirt|coarse_dirt|rooted_dirt|dirt_with_roots|podzol|mycelium|mud|moss_block|clay|snow|sand|red_sand|gravel|stone|deepslate|granite|diorite|andesite|tuff|calcite|sandstone|red_sandstone|netherrack|end_stone|grass_path|farmland)$/
export function commonFloor(tops){
  if(!tops.length)return null
  const soil=tops.filter(t=>t[1]),l=soil.length>=tops.length*.1?soil:tops,n=new Map();for(const [y] of l)n.set(y,(n.get(y)||0)+1)
  if(l===soil)return [...n].sort((a,b)=>b[1]-a[1]||a[0]-b[0])[0][0]
  return Math.min(...[...n].filter(v=>v[1]>=l.length*.15).map(v=>v[0]),[...n].sort((a,b)=>b[1]-a[1])[0][0]) // 흙이 안 보이면 넓은 높이 가운데 가장 낮은 데
}
// 광역 지도는 층간 바닥 아래를 돌로 압축할 수 있습니다. 가까이서 확인한 공기까지
// 16³ 단위로 기억합니다. 0은 미수신, 1은 확인한 공기입니다. 월드별 화면 전용입니다.
export class DetailMemory{
  constructor(limit=globalThis.matchMedia?.('(pointer:coarse)').matches?768:2048){
    this.limit=limit;this.cells=new Map();this.names=[null,'air'];this.by=new Map([['air',1]])
  }
  observe(L){
    const [X,Y,Z]=L.o,[W,H,D]=L.s,WD=W*D
    const ids=Uint16Array.from(L.p,name=>{
      let id=this.by.get(name)
      if(id===undefined&&this.names.length<65536){id=this.names.push(name)-1;this.by.set(name,id)}
      return id||0
    })
    let changed=false
    for(let z=Z&~15;z<Z+D;z+=16)for(let x=X&~15;x<X+W;x+=16){
      const a=Math.max(x,X),b=Math.min(x+16,X+W),c=Math.max(z,Z),d=Math.min(z+16,Z+D)
      // 빈 청크 전체를 공기로 덮어 쓰지 않습니다.
      let valid=false
      for(let h=0;h<H&&!valid;h++)for(let k=c;k<d&&!valid;k++){
        for(let i=a-X+(k-Z)*W+h*WD,end=i+b-a;i<end;i++)if(L.v[i]){valid=true;break}
      }
      if(!valid)continue
      for(let y=Y&~15;y<Y+H;y+=16){
        const key=x+','+y+','+z,t=this.cells.get(key)||{x,y,z,data:new Uint16Array(4096)}
        this.cells.delete(key);this.cells.set(key,t)
        for(let h=Math.max(Y,y);h<Math.min(Y+H,y+16);h++)for(let k=c;k<d;k++){
          let i=a-X+(k-Z)*W+(h-Y)*WD,j=a-x+(k-z)*16+(h-y)*256
          for(let u=a;u<b;u++,i++,j++){
            const id=ids[L.v[i]]
            if(id&&t.data[j]!==id){t.data[j]=id;changed=true}
          }
        }
      }
    }
    while(this.cells.size>this.limit)this.cells.delete(this.cells.keys().next().value)
    return changed
  }
  display(L){
    const [X,Y,Z]=L.o,[W,H,D]=L.s,WD=W*D,stone=L.p.indexOf('stone')
    if(stone<1||!this.cells.size)return L
    let v=L.v,p=L.p,ids
    const tops=new Int16Array(WD).fill(-1)
    // 표면과 새로 도착한 실제 재질을 우선합니다. 원본과 리플레이에는 쓰지 않습니다.
    for(const {x,y,z,data} of this.cells.values()){
      if(x>=X+W||z>=Z+D||y>=Y+H||x+16<=X||z+16<=Z||y+16<=Y)continue
      const a=Math.max(x,X),b=Math.min(x+16,X+W),c=Math.max(z,Z),d=Math.min(z+16,Z+D)
      for(let h=Math.max(Y,y);h<Math.min(Y+H-1,y+16);h++)for(let k=c;k<d;k++){
        let i=a-X+(k-Z)*W+(h-Y)*WD,j=a-x+(k-z)*16+(h-y)*256
        for(let u=a;u<b;u++,i++,j++){
          if(L.v[i]!==stone||!data[j])continue
          const name=this.names[data[j]]
          if(name==='stone')continue
          const col=i%WD
          if(tops[col]<0){
            let top=H-1
            while(top>0&&!L.v[col+top*WD])top--
            tops[col]=top
          }
          if(h-Y>=tops[col])continue
          if(!ids){v=L.v.slice();p=L.p.slice();ids=new Map(p.map((n,k)=>[n,k]))}
          let id=ids.get(name)
          if(id===undefined){
            if(p.length>=65536)continue
            if(p.length===256&&v.BYTES_PER_ELEMENT===1)v=Uint16Array.from(v)
            id=p.push(name)-1;ids.set(name,id)
          }
          v[i]=id
        }
      }
    }
    return ids?{...L,p,v}:L
  }
}
// 사용자가 여는 조작실에서만 기록한다. 빈 열은 미관측이며 이전 관측을 지우지 않는다.
// 한 칸에 높이 2바이트와 타일 안의 재질 번호 2바이트. 실제 블록과 위치는 네트워크로 보내지 않는다.
let seenDatabase
function openSeen(){
  if(!seenDatabase)seenDatabase=new Promise(resolve=>{
    try{
      const r=indexedDB.open('ppada-seen-surface-v1',1)
      r.onupgradeneeded=()=>r.result.createObjectStore('tiles').createIndex('age','time')
      r.onsuccess=()=>{const db=r.result;db.onversionchange=()=>{db.close();seenDatabase=null};resolve(db)}
      r.onerror=r.onblocked=()=>resolve(null)
    }catch{resolve(null)}
  })
  return seenDatabase
}
export class SeenSurface{
  constructor(scope,wake,db=openSeen()){
    this.scope=scope;this.wake=wake;this.data=new Map();this.dirty=new Set();this.gpu=new Map()
    this.page=()=>this.flush();globalThis.addEventListener?.('pagehide',this.page)
    db.then(d=>{this.db=d;if(this.closed)this.flush();else if(d){this.view='';this.flush();wake()}})
  }
  tile(x,z){
    const k=x+','+z
    let t=this.data.get(k)
    if(!t)t={x,z,k,cells:new Uint32Array(1024),names:[''],rev:0}
    else this.data.delete(k)
    this.data.set(k,t)
    return t
  }
  record(L,rect,uses){
    if(this.closed||!L?.v||L.cave)return
    const [X,Y,Z]=L.o,[W,H,D]=L.s,[a,b,c,d]=rect||[0,W,0,D],p=L.p,v=L.v,step=W*D
    for(let z=c;z<d;z++)for(let x=a;x<b;){
      const end=Math.min(b,x+32-((x+X)&31)),t=this.tile((x+X)>>5,(z+Z)>>5)
      let change=false
      for(;x<end;x++){
        const i=x+z*W,k=((x+X)&31)+((z+Z)&31)*32
        for(let y=H-1;y>=0;y--){
          const id=v[i+y*step]
          if(!id||uses[id]===OPEN)continue
          if(!rect&&y===H-1)break
          const name=p[id],old=t.cells[k]
          if(!name||name==='unknown'||name==='barrier'||(old&&(old&65535)===Y+y+512&&t.names[old>>>16]===name))break
          let n=t.names.indexOf(name)
          if(n<0)n=t.names.push(name)-1
          t.cells[k]=(n<<16)|(Y+y+512);change=true;break
        }
      }
      if(change){t.rev++;this.dirty.add(t)}
    }
    if(this.dirty.size&&!this.timer)this.timer=setTimeout(()=>this.flush(),1250)
  }
  merge(t,row){
    if(!row?.cells||!row.names)return
    let changed=false
    for(let i=0;i<1024;i++){
      const v=row.cells[i]
      if(!v||t.cells[i])continue
      const name=row.names[v>>>16];if(!name)continue
      let n=t.names.indexOf(name);if(n<0)n=t.names.push(name)-1
      t.cells[i]=(n<<16)|(v&65535);changed=true
    }
    if(changed)t.rev++
  }
  trim(){
    for(const [k,t] of this.data){
      if(this.data.size<=1536)break
      if(!this.dirty.has(t)&&!this.gpu.has(k))this.data.delete(k)
    }
  }
  flush(){
    clearTimeout(this.timer);this.timer=null
    if(!this.db||!this.dirty.size){if(this.db===null)this.dirty.clear();this.trim();return}
    try{
      const tx=this.db.transaction('tiles','readwrite'),s=tx.objectStore('tiles'),batch=[...this.dirty]
      this.dirty.clear()
      for(const t of batch){
        const key=[this.scope,t.z,t.x],r=s.get(key)
        r.onsuccess=()=>{
          this.merge(t,r.result)
          s.put({x:t.x,z:t.z,time:Date.now(),names:t.names,cells:t.cells},key)
        }
      }
      const count=s.count()
      count.onsuccess=()=>{
        // 저장 한도에 닿으면 오래된 타일부터 비운다.
        let drop=count.result>8192?count.result-7800:0
        if(drop>0){const r=s.index('age').openCursor();r.onsuccess=()=>{const cur=r.result;if(cur&&drop>0){drop--;cur.delete();cur.continue()}}}
      }
      tx.oncomplete=()=>{this.trim();if(!this.closed)this.wake()}
      tx.onabort=()=>{this.db=null;this.trim()}
    }catch{this.db=null;this.trim()}
  }
  load(cx,cz,r){
    const view=[cx,cz,r].join(',')
    if(!this.db||this.view===view)return
    this.view=view
    try{
      const tx=this.db.transaction('tiles'),s=tx.objectStore('tiles')
      for(let z=cz-r;z<=cz+r;z++){
        const req=s.getAll(IDBKeyRange.bound([this.scope,z,cx-r],[this.scope,z,cx+r]))
        req.onsuccess=()=>{
          if(this.closed||this.view!==view)return
          for(const row of req.result)this.merge(this.tile(row.x,row.z),row)
        }
      }
      tx.oncomplete=()=>{if(!this.closed){this.trim();this.wake()}}
    }catch{this.db=null}
  }
  release(s){for(const o of this.gpu.values())s.wipe(o);this.gpu.clear()}
  close(s){
    this.closed=true;globalThis.removeEventListener?.('pagehide',this.page)
    this.flush();this.release(s);this.data.clear()
  }
  build(s,t){
    const m=this.mesh??=new Mesh();m.clear()
    const coats=t.names.map(n=>n&&s.skinOf(n))
    for(let i=0;i<1024;i++){
      const code=t.cells[i],skin=coats[code>>>16]
      if(!code||!skin)continue
      const x=i&31,z=i>>5,y=(code&65535)-512
      for(let j=0;j<5;j++){
        const f=FACES[j],u=x+f.n[0],w=z+f.n[2]
        let bottom=y
        if(j){
          const other=u>=0&&u<32&&w>=0&&w<32?t.cells[u+w*32]:0
          if(!other||((other&65535)-512)>=y)continue
          bottom=(other&65535)-511
        }
        const [layer,c1,c2]=skin[j]
        m.room(4,6)
        for(let q=0;q<4;q++){
          const [a,b,c]=f.v[q]
          m.vertex(32*t.x+x+a,b?y+1:bottom,32*t.z+z+c,...f.t[q],layer,f.l*.91,c1,0,c2,0)
        }
        m.quad(false)
      }
    }
    const o=this.gpu.get(t.k)||s.vao()
    s.upload(o,m,s.gl.STATIC_DRAW);s.gl.bindVertexArray(null);o.rev=t.rev;this.gpu.set(t.k,o)
    return o
  }
  draw(s,lay){
    if(this.closed||s.rewinding||s.cut!==null||s.land?.cave||!s.focus)return
    const gl=s.gl,cx=Math.floor(s.focus[0]/32),cz=Math.floor(s.focus[2]/32)
    const r=Math.min(16,Math.ceil((s.cam.dist*1.8+65)/32)),near=[]
    this.load(cx,cz,r)
    for(const t of this.data.values()){
      const dist=Math.max(Math.abs(cx-t.x),Math.abs(cz-t.z))
      if(dist>r)continue
      const full=s.memory?.tiles.get(t.k)
      if(full?.area===1024&&full.o.top&&!full.o.top.includes(-32768))continue
      const X=t.x*32,Z=t.z*32
      if(lay.some(({land:L})=>L.fullSurface&&X>=L.o[0]&&Z>=L.o[2]&&X+32<=L.o[0]+L.s[0]&&Z+32<=L.o[2]+L.s[2]))continue
      near.push({t,dist})
    }
    const keep=new Set(near.sort((a,b)=>a.dist-b.dist).slice(0,this.limit??=globalThis.matchMedia?.('(pointer:coarse)').matches?96:256).map(a=>a.t.k))
    for(const [k,o] of this.gpu)if(!keep.has(k)){s.wipe(o);this.gpu.delete(k)}
    const end=performance.now()+2.5
    gl.uniform1i(s.u.over,MOST)
    for(const k of keep){
      const t=this.data.get(k)
      let o=this.gpu.get(k)
      if(o?.rev!==t.rev){
        if(performance.now()<end)o=this.build(s,t)
        else s.wake(150)
      }
      if(o?.n){gl.bindVertexArray(o.vao);gl.drawElements(gl.TRIANGLES,o.n,gl.UNSIGNED_INT,0)}
    }
    gl.uniform1i(s.u.over,0)
  }
}


export class TerrainMemory{
  constructor(limit=globalThis.matchMedia?.('(pointer:coarse)').matches?160:360){this.tiles=new Map();this.limit=limit}
  // key는 32칸 타일 자리, o는 그래픽카드에 올린 타일, area는 그 타일에서 받은 칸 수입니다. 일부만 받은 타일은 다 받았던 것을 밀어내지 않습니다.
  keep(gl,key,o,area){
    const old=this.tiles.get(key);if(!o?.n||old&&old.area>area){this.release(gl,o);return}
    if(old&&old.o!==o)this.release(gl,old.o);const [x,z]=key.split(',').map(Number);this.tiles.delete(key);this.tiles.set(key,{o,area,X:x*32,Z:z*32})
    while(this.tiles.size>this.limit){const k=this.tiles.keys().next().value;this.release(gl,this.tiles.get(k).o);this.tiles.delete(k)}
  }
  release(gl,o){if(o?.vao){gl.deleteVertexArray(o.vao);gl.deleteBuffer(o.vb);gl.deleteBuffer(o.ib)}}
  clear(gl){for(const t of this.tiles.values())this.release(gl,t.o);this.tiles.clear()}
  *visible(s,lay){
    const reach=s.cam.dist*1.7+70
    for(const {X,Z,o} of this.tiles.values()){
      if(Math.abs(X+16-s.focus[0])>reach||Math.abs(Z+16-s.focus[2])>reach)continue
      if(lay.some(({land:L,far})=>far&&L.fullSurface&&X>L.o[0]&&Z>L.o[2]&&X+32<L.o[0]+L.s[0]&&Z+32<L.o[2]+L.s[2]))continue
      yield {X,Z,o}
    }
  }
  draw(s,lay){
    const gl=s.gl;if(!this.tiles.size||s.cut!==null)return
    gl.uniform1i(s.u.over,MOST)
    for(const {o} of this.visible(s,lay)){
      gl.bindVertexArray(o.vao);gl.drawElements(gl.TRIANGLES,o.n,gl.UNSIGNED_INT,0)
    }
    gl.uniform1i(s.u.over,0)
  }
}

// 같은 차원의 봇만 한 표씩 갖는다. 세 점이면 무게중심, 네 점이면 네 꼭짓점의 평균이다.
// 다각형 순서가 바뀌거나 둘이 교차할 때도 중심이 불연속으로 뛰지 않는다.
export function groupFrame(coords,canvas,insets,yaw,pitch){
 const points=coords.filter(a=>Array.isArray(a)&&a.length>=3&&a.slice(0,3).every(Number.isFinite))
 if(!points.length)return null
 const center=[0,1,2].map(i=>points.reduce((s,a)=>s+a[i],0)/points.length)
 const w=canvas.clientWidth||1,h=canvas.clientHeight||1
 const tx=Math.max(.32*w,w-insets.l-insets.r-72)/h*Math.tan(.37)
 const ty=Math.max(.32*h,h-insets.t-insets.b-100)/h*Math.tan(.37)
 const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch)
 let distance=25
 for(const [x,y,z] of points){
   const a=x-center[0],b=y-center[1],c=z-center[2],f=sy*a+cy*c
   const right=cy*a-sy*c,up=cp*b-sp*f,depth=cp*f+sp*b
   distance=Math.max(distance,depth+Math.max((Math.abs(right)+4)/tx,(Math.abs(up)+4)/ty))
 }
 return {center,distance:Math.min(4800,distance),points:points.slice().sort((a,b)=>
   Math.atan2(a[2]-center[2],a[0]-center[0])-Math.atan2(b[2]-center[2],b[0]-center[0]))}
}

// 화면 출력만 제한합니다. 게임·조작 입력·녹화의 시간축은 그대로 둡니다.
export class RenderBudget{
  constructor(mobile=false,light=false){
    this.mobile=mobile;this.light=light
    this.rates=mobile?(light?[24,20,15]:[30,24,20]):[60,45,30]
    this.level=0;this.next=0;this.rate=0;this.last=0
  }
  scale(w,h,ratio){
    const pixels=this.mobile?(this.light?720000:1100000):3686400
    return Math.min(2,ratio||1,Math.sqrt(pixels/Math.max(1,w*h)))
  }
  due(now,busy,focused){
    const rate=busy?(focused?this.rates[this.level]:this.mobile?8:12):this.mobile?5:8
    if(this.rate!==rate||now-this.last>500){
      this.rate=rate;this.next=now;this.since=now;this.samples=0;this.slow=0;this.cost=0;this.good=0
    }
    // 유지할 주기에 맞춰 예약해 90/120/144/240Hz에서도 오차가 쌓이지 않게 합니다.
    if(now+.6<this.next)return false
    const step=1000/rate
    this.next=Math.max(now+step*.5,this.next+step)
    if(this.samples&&now-this.last>step*1.65)this.slow++
    this.last=now;this.samples++
    return true
  }
  spent(ms){
    if(this.rate!==this.rates[this.level])return
    this.cost+=ms
    if(this.last-this.since<2000)return
    // 한 번의 큰 지형 로딩만으로 낮추지 않고, 여유가 6초간 이어질 때 복원합니다.
    const load=this.cost/this.samples*this.rate/1000,slow=this.slow/this.samples
    if(load>.68||slow>.24){this.level=Math.min(2,this.level+1);this.good=0}
    else if(load<.38&&slow<.06){if(++this.good>=3){this.level=Math.max(0,this.level-1);this.good=0}}
    else this.good=0
    this.samples=0;this.slow=0;this.cost=0;this.since=this.last
  }
}

// 카메라 밖의 개체는 관절 행렬과 장비를 만들지 않습니다. 시야 경계에 걸친 그림자와 큰 몹은 보존합니다.
export function inView(m,p){
  const [x,y,z]=p.at,v=m.vp,h=y+1
  const r=p.kind==='item'?1.6:p.kind==='player'||p.kind==='bot'?3.5:Math.max(6,p.top||0)
  if(/dragon|ghast|giant/.test(p.name))return true
  const w=v[3]*x+v[7]*h+v[11]*z+v[15]
  if(w < -r)return false
  const X=v[0]*x+v[4]*h+v[8]*z+v[12],Y=v[1]*x+v[5]*h+v[9]*z+v[13]
  return Math.abs(X)<=w+r*(m.fl*m.h/m.w+1+Math.abs(m.ox))&&Math.abs(Y)<=w+r*(m.fl+1+Math.abs(m.oy))
}
// 1칸 중심을 기준으로 90도씩 회전합니다. b의 끝 좌표는 범위 밖입니다.
export function rotateFootprint(zone,steps=0){
  const {b,g:{o}}=zone
  let w=b[3]-b[0],d=b[5]-b[2],u=o[0]-b[0],v=o[2]-b[2]
  for(let i=0;i<((steps%4)+4)%4;i++)[u,v,w,d]=[d-1-v,u,d,w]
  const x=Math.floor((b[0]+b[3])/2)-Math.floor(w/2),z=Math.floor((b[2]+b[5])/2)-Math.floor(d/2)
  return {b:[x,b[1],z,x+w,b[4],z+d],o:[x+u,o[1],z+v]}
}
export function draftMatrix(vp,zone,draft){
  const r=draft.steps||0,c=[1,0,-1,0][r],s=[0,1,0,-1][r]
  const a=zone.g.o,b=draft.zone.g.o,x=a[0]+.5,z=a[2]+.5
  return mul(vp,[c,0,s,0,0,1,0,0,-s,0,c,0,b[0]+.5-c*x+s*z,b[1]-a[1],b[2]+.5-s*x-c*z,1])
}
// 지하 판정은 길 설계와 다른 봇의 지형 합성에도 쓰인다. 주 화면은 항상 3D로 유지한다.
const rockRoof=/^(?:stone|granite|andesite|diorite|tuff|deepslate|calcite|dripstone_block|dirt|grass_block|mud|clay|gravel|sand|sandstone|red_sandstone|.*terracotta|.*_ore|bedrock|netherrack|basalt|blackstone|end_stone)$/
export function trailOnly(L,me,dim='overworld'){
  if(!me||!L)return true
  const [w,h,d]=L.s,x=Math.floor(me[0])-L.o[0],z=Math.floor(me[2])-L.o[2],y=Math.floor(me[1])-L.o[1]
  if(x<0||x>=w||z<0||z>=d||y<0||y+2>=h)return true
  if((dim==='overworld'||dim==='minecraft:overworld')&&me[1]<50)return true
  // 한 칸짜리 지붕이나 나뭇잎은 그대로 둡니다. 갱도 위가 흙이나 바위로 덮이면 숨깁니다.
  let cap=0
  for(let j=y+2;j<h;j++){
    const name=L.p[L.v[x+z*w+j*w*d]]?.split('#')[0]||''
    if(rockRoof.test(name)&&++cap>=2)return true
  }
  return false
}
// 봇이 실제로 지나간 위치와 그때 눈에 들어온 통로만 보관한다. 예정 경로는 별도다.
export class CaveRoute{
  constructor(){this.reset()}
  reset(){this.points=[];this.seen=new Map();this.last=-Infinity;this.revision=(this.revision||0)+1}
  // 봇이 알려 준 지나온 칸. [기준 x, y, z, 그다음부터 기준과의 차이]. 조작실을 켜기 전에 판 길도 보입니다(빠다씨, 2027-01-02 20:47: “지금까지 파온 길은 왜 안 보이는데”).
  learn(list){
    if(!Array.isArray(list)||list.length<6||list.length>3000||!list.every(Number.isInteger))return
    const [X,Y,Z]=list,before=this.seen.size;for(let i=3;i+2<list.length;i+=3){const p=[X+list[i],Y+list[i+1],Z+list[i+2]],k=p.join();if(!this.seen.has(k))this.seen.set(k,p)}
    if(this.seen.size!==before)this.revision=(this.revision||0)+1
  }
  add(t,pos){
    if(t<=this.last||!Number.isFinite(t)||!pos?.slice(0,3).every(Number.isFinite))return
    const [x,y,z]=pos,p=this.points.at(-1)
    if(p){
      const d=Math.hypot(x-p.x,y-p.y,z-p.z)
      if(t-this.last>5000||d>3)this.points=[] // 끊겼다 이어져도 본 통로는 잊지 않습니다.
      else if(d<.1){this.last=t;return}
    }
    this.last=t
    this.points.push({t,x,y,z})
    if(this.points.length>2400)this.points.splice(0,200)
  }
  record(live,t,samples){
    if(t<this.last-60000)this.reset();else if(t<this.last)return
    for(const [id,list] of samples)if(id==='me')for(const [at,v] of list)if(at<=t)this.add(at,v)
    this.add(t,live.me)
  }
}
// 카메라로 잘린 바깥 면에 실제 광석·빈 동굴이 드러나지 않도록 렌더링용 사본만 만든다.
// 눈높이에서 각 방향의 첫 벽까지만 원본을 사용한다. 천장이 없는 지상은 그대로 둔다.
export function caveView(L,me,dim='overworld',route=null,map=false){
  if(!L||!me||!trailOnly(L,me,dim))return L
  const [W,H,D]=L.s,WD=W*D,[X,Y,Z]=L.o
  const x=Math.floor(me[0])-X,y=Math.floor(me[1])-Y,z=Math.floor(me[2])-Z
  if(x<0||x>=W||z<0||z>=D||y<0||y+2>=H)return L
  const base=x+z*W,solid=L.p.map(name=>!!look(name)?.solid)
  let roof=false
  for(let j=y+2;j<H;j++)if(solid[L.v[base+j*WD]]){roof=true;break}
  if(!roof)return L
  const p=L.p.slice(),stone=dim==='nether'?'netherrack':me[1]<0?'deepslate':'stone'
  let fill=p.indexOf(stone)
  if(fill<0)fill=p.push(stone)-1
  const v=new Uint16Array(L.v.length).fill(fill),visible=new Uint8Array(v.length)
  const eye=solid[L.v[base+(y+1)*WD]]?y:y+1
  // 격자 경계를 하나씩 넘어가므로 얇은 벽을 건너뛰지 않는다.
  function ray(a,b,c){
    const dx=Math.sign(a),dy=Math.sign(b),dz=Math.sign(c)
    const ax=1/Math.abs(a),ay=1/Math.abs(b),az=1/Math.abs(c)
    let tx=ax*.5,ty=ay*.5,tz=az*.5,i=x,j=eye,k=z
    while(i>=0&&i<W&&j>=0&&j<H&&k>=0&&k<D){
      const at=i+k*W+j*WD,id=L.v[at]
      v[at]=id
      if(solid[id])break
      visible[at]=1
      if(tx<=ty&&tx<=tz){if(tx>1)break;i+=dx;tx+=ax}
      else if(ty<=tz){if(ty>1)break;j+=dy;ty+=ay}
      else{if(tz>1)break;k+=dz;tz+=az}
    }
  }
  const r=16
  for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)for(const d of [-r,r]){
    ray(d,a,b);ray(a,d,b);ray(a,b,d)
  }
  const open=(a,b,c)=>{
    const i=Math.floor(a)-X,j=Math.floor(b)-Y,k=Math.floor(c)-Z
    return i>=0&&i<W&&j>=0&&j<H&&k>=0&&k<D&&!!visible[i+k*W+j*WD]
  }
  // 현재 시야와 기억한 통로를 구분해 벽 너머의 개체나 광석은 새로 노출하지 않는다.
  const uses=L.p.map(usage),floors=new Set()
  const clear=idx=>uses[L.v[idx]]===OPEN&&uses[L.v[idx+WD]]===OPEN&&uses[L.v[idx-WD]]===FLOOR
  const key=(a,b,c)=>a+','+b+','+c
  const remember=(a,b,c,idx)=>{
    floors.add(idx)
    if(!route)return
    const k=key(a,b,c)
    route.seen.delete(k);route.seen.set(k,[a,b,c])
  }
  // 두 칸 높이의 통로만 기록한다. 한 칸 너머에 있는 빈 공간을 따라 더 탐색하지 않는다.
  for(let j=Math.max(1,y-16);j<=Math.min(H-2,y+1);j++)
    for(let k=Math.max(0,z-16);k<=Math.min(D-1,z+16);k++)
      for(let i=Math.max(0,x-16);i<=Math.min(W-1,x+16);i++){
        const idx=i+k*W+j*WD
        if(visible[idx]&&visible[idx+WD]&&clear(idx))remember(i+X,j+Y,k+Z,idx)
      }
  if(route){
    // 지형 묶음의 원점이 바뀌어도 같은 월드 좌표로 찾고, 막힌 길은 즉시 지운다.
    const recall=(a,b,c,k)=>{
      const i=a-X,j=b-Y,l=c-Z
      if(i<0||i>=W||j<1||j>=H-1||l<0||l>=D)return
      const idx=i+l*W+j*WD
      if(!clear(idx)){if(k)route.seen.delete(k);return}
      if(floors.has(idx))return
      floors.add(idx)
      if(!visible[idx])v[idx]=0
      if(!visible[idx+WD])v[idx+WD]=0
    }
    while(route.seen.size>4096)route.seen.delete(route.seen.keys().next().value)
    for(const [k,[a,b,c]] of route.seen)recall(a,b,c,k)
    for(const p of route.points)recall(Math.floor(p.x),Math.floor(p.y+.04),Math.floor(p.z))
  }
  const floorAt=(a,b,c)=>{
    const i=Math.floor(a)-X,j=Math.floor(b+.04)-Y,k=Math.floor(c)-Z
    return i>=0&&i<W&&j>=1&&j<H-1&&k>=0&&k<D&&floors.has(i+k*W+j*WD)
  }
  // 위에서 볼 때는 안 가 본 바위를 통째로 비우고, 지나온 길과 지금 보이는 데의 바닥만 남깁니다. 전에는 바위로 메워서 봇 둘레 세 칸 말고는 온통 회색이었습니다
  // (빠다씨, 2027-01-02 20:47: “지금까지 파온 길, 볼 수 있는 구간은 왜 안 보이는데”). 되돌리지 마세요. 벽 속 광석은 눈에 들어온 것만 남습니다.
  if(map){
    const keep=new Set(),ore=/_ore$|^ancient_debris$|chest|barrel|furnace|crafting_table|torch|lantern|ladder|rail|water|lava|bed$|door/,named=L.p.map(name=>ore.test(name.split('#')[0]))
    for(const idx of floors)if(idx>=WD){keep.add(idx-WD);keep.add(idx);keep.add(idx+WD)}
    for(let i=0;i<v.length;i++)if(!keep.has(i)&&!(visible[i]&&L.v[i]&&!solid[L.v[i]])&&!(v[i]===L.v[i]&&named[v[i]]))v[i]=0
    return {...L,v,p,cave:{level:H-1,open,floors,floorAt,map:true}}
  }
  return {...L,v,p,cave:{level:y+1,open,floors,floorAt}}
}

export class Scene{
  // 다른 월드의 지형에는 현재 월드 좌표를 사용하지 않습니다.
  separate(list){
    list=list.filter(q=>!trailOnly(q.land,q.me,q.dim))
    if(!this.mini&&!list.length)return
    if(!this.mini){
      this.mini=document.createElement('div')
      this.mini.className='other-worlds'
      this.mini.setAttribute('aria-label','따로 보는 시야')
      this.canvas.after(this.mini)
      this.cards=new Map()
      const log=document.getElementById('log')
      if(log){
        const place=()=>{
          const base=log.getBoundingClientRect().top
          if(base>100)this.mini.style.setProperty('--mini-gap',(innerHeight-base+12)+'px')
        }
        this.placeMini=place;this.miniObserver=new ResizeObserver(place);this.miniObserver.observe(this.canvas);this.miniObserver.observe(log)
      }
    }
    const keep=new Set(list.map(q=>q.id))
    for(const [id,b] of this.cards)if(!keep.has(id)){b.remove();this.cards.delete(id)}
    for(const q of list){
      if(!q.land)continue
      let b=this.cards.get(q.id)
      if(!b){
        b=document.createElement('button');b.type='button'
        b.append(document.createElement('canvas'),document.createElement('span'))
        b.onclick=()=>this.pickBot?.(q.id)
        this.mini.append(b);this.cards.set(q.id,b)
      }
      const text=q.id+'호 · '+q.why
      if(b.lastChild.textContent!==text)b.lastChild.textContent=text
      b.title=text+' 보기';b.disabled=!this.pickBot
      b.eye=q.me
      if(b.ref!==q.wide?.id||b.scope!==q.scope){
        b.scope=q.scope;b.ref=q.wide?.id;b.detail=null
        if(q.wide)unpack(q.wide.house).then(L=>{
          if(this.cards.get(q.id)===b&&b.ref===q.wide.id&&b.scope===q.scope){b.detail=L;this.paintMini(b,L)}
        }).catch(()=>{})
      }
      this.paintMini(b,b.detail||q.land)
    }
    this.mini.hidden=!this.group||!list.length
    if(list.length&&this.pickBot&&document.getElementById('room')){
      const base=document.getElementById('log')?.getBoundingClientRect().top
      if(base>100)this.mini.style.setProperty('--mini-gap',(innerHeight-base+12)+'px')
    }
  }
  paintMini(b,L){
    const [w,h,d]=L.s,n=w*d,canvas=b.firstChild,ctx=canvas.getContext('2d')
    if(b.last!==L){
      b.last=L;canvas.width=w;canvas.height=d
      const img=b.img=ctx.createImageData(w,d),p=img.data,heights=new Int16Array(n)
      const colors=L.p.map(name=>{const a=look(name);return a?.top||a?.c1})
      for(let i=0;i<n;i++){
        let y=h-1
        while(y>=0&&!colors[L.v[i+y*n]])y--
        if(y<0)continue
        heights[i]=y
        const c=colors[L.v[i+y*n]],k=i*4,f=i<w||heights[i-w]===y?1:heights[i-w]>y?.74:1.16
        for(let j=0;j<3;j++)p[k+j]=c[j]*f
        p[k+3]=255
      }
    }
    const x=b.eye[0]-L.o[0],z=b.eye[2]-L.o[2]
    ctx.putImageData(b.img,0,0)
    ctx.beginPath();ctx.arc(x,z,w*.034,0,Math.PI*2);ctx.fillStyle='#ffed7c';ctx.fill();ctx.lineWidth=w*.014;ctx.strokeStyle='#181e25';ctx.stroke()
  }

  memoryScope(key,scope=null){
    if(this.savedScope!==scope){
      this.saved?.close(this);this.savedScope=scope
      this.saved=scope?new SeenSurface(scope,()=>this.wake(250)):null
    }
    if(this.worldKey===key)return
    this.separate([]);this.worldKey=key;this.memory?.clear(this.gl);this.memory=key?new TerrainMemory():null
    this.details=key?new DetailMemory():null
    this.formation=null
  }
  observeLand(land){
    if(this.rewinding)return
    if(this.saved&&!land.cave)this.saved.record(land,null,land.p.map(usage))
    if(!this.details?.observe(land))return
    // 광역 지도의 번호가 그대로여도 주변에서 새로 확인한 칸을 반영합니다.
    const [x,,z]=land.o,[w,,d]=land.s
    const mark=(p,L)=>{
      if(!p||!L)return
      const [a,,b]=L.o
      if(x<a+L.s[0]&&z<b+L.s[2]&&x+w>a&&z+d>b)p.refresh=true
    }
    mark(this.wideTiles,this.wideLand)
    for(const e of this.extra.values())mark(e.wide,e.wide.next||e.wide.land)
  }
  groupView(on=true){
    this.show('top')
    this.group=on;this.groupZoom=1;this.spin=0
    if(on){
      Object.assign(this.goal,{yaw:0,pitch:1.16})
      this.frameGroup(0)
    }
    this.wake(1500)
  }
  frameGroup(dt){
    this.formation=null
    if(!this.group||this.whole||this.mode!=='top'||this.draft||!this.spot)return
    const first=!this.mapAt
    const points=[this.people.get('me')?.at||this.spot]
    for(const [id,e] of this.extra){
      if(!e.me)continue
      // 이미 보간한 캐릭터가 있으면 그 위치를 쓴다. 표시 범위 밖에 있는 봇은 관측 좌표를 보간한다.
      let pos=e.me
      for(const p of this.people.values())if(p.kind==='player'&&this.numbers?.get(p.name)===id&&p.gone==null){pos=p.at;break}
      if(!pos.slice(0,3).every(Number.isFinite))continue
      e.center=!e.center||first?pos.slice(0,3):e.center.map((v,i)=>lerp(v,pos[i],1-Math.exp(-dt*10)))
      points.push(e.center)
    }
    const g=this.goal,r=groupFrame(points,this.canvas,this.insets,g.yaw,g.pitch)
    if(!r)return
    this.formation=r;this.mapAt=r.center
    if(first&&this.cut!==null&&this.land)this.mesh()
    const d=clamp(r.distance*(this.groupZoom||1),7,4800)
    // 1칸 안팎의 발걸음마다 화면이 커졌다 작아지지 않게 여유를 둔다.
    if(first||d>g.dist*1.014||d<g.dist*.955)g.dist=d
    if(Math.abs(this.cam.dist-g.dist)>.2||!this.focus||Math.hypot(...r.center.map((v,i)=>v-this.focus[i]))>.05)this.wake(190)
  }
  drawGroup(m){
    const r=this.formation
    if(!this.tags||!r||r.points.length<2){
      if(this.outline)this.outline.style.display='none'
      return
    }
    if(!this.outline){
      const make=n=>document.createElementNS('http://www.w3.org/2000/svg',n)
      const svg=this.outline=make('svg')
      svg.setAttribute('aria-hidden','true')
      svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:hidden'
      const line=make('path'),dot=make('circle')
      line.style.cssText='stroke:#ceffec;stroke-width:1.65;stroke-dasharray:7 5;stroke-linejoin:round;fill:#66e8bf;fill-opacity:.055;filter:drop-shadow(0 1px 1px #182b32)'
      dot.setAttribute('r','3.7');dot.style.cssText='stroke:#143e36;stroke-width:1.4;fill:#afffdb'
      svg.append(line,dot);this.tags.prepend(svg)
    }
    const svg=this.outline,project=([x,y,z])=>this.project(m,x,y+.14,z),c=project(r.center),points=r.points.map(project)
    if(c.w<=0||points.some(p=>p.w<=0)){svg.style.display='none';return}
    svg.style.display=''
    const d='M'+points.map(p=>p.x.toFixed(1)+' '+p.y.toFixed(1)).join('L')+(points.length>2?'Z':'')
    if(svg.firstChild.getAttribute('d')!==d)svg.firstChild.setAttribute('d',d)
    const dot=svg.lastChild,x=c.x.toFixed(1),y=c.y.toFixed(1)
    if(dot.getAttribute('cx')!==x)dot.setAttribute('cx',x)
    if(dot.getAttribute('cy')!==y)dot.setAttribute('cy',y)
  }
  constructor(canvas,{onpick=()=>{},tags}={}){
    Object.assign(this,{canvas,onpick,tags,cam:{yaw:.72,pitch:.8,dist:30},goal:{yaw:.72,pitch:.8,dist:30},mode:'top',set:false,touched:-1e9,held:null,focus:null,insets:{l:0,r:0,t:0,b:0},people:new Map(),path:[],shapes:new Map(),day:6000,dim:'overworld',labels:new Map(),busyUntil:0,cut:null,bubbles:new Map(),clock:new Clock(),given:new Map(),outfit:null,armor:false})
    const gl=this.gl=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'})
    if(!gl)throw Error('이 브라우저는 입체 지도를 그리지 못합니다')
    this.build();this.input()
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true})
    canvas.addEventListener('webglcontextrestored',()=>{this.lost=false;this.saved?.gpu.clear();this.worldKey=null;this.memory=null;this.build();if(this.land)this.setLand(this.land);this.paintWide()})
    keptPack().then(p=>{if(p)this.wearPack(p)})
    this.last=performance.now()
    const mobile=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>0&&matchMedia('(pointer:coarse)').matches
    const budget=this.budget=new RenderBudget(mobile,navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4)
    const loop=now=>{
      this.raf=requestAnimationFrame(loop)
      if(this.lost||document.hidden||!budget.due(now,now<=this.busyUntil,document.hasFocus()))return
      const start=performance.now()
      this.frame(now)
      budget.spent(performance.now()-start)
    }
    this.raf=requestAnimationFrame(loop)
  }
  stop(){this.saved?.close(this);this.siteLabel?.remove();this.outline?.remove();this.fxLabel?.remove();this.miniObserver?.disconnect();this.mini?.remove();this.memory?.clear(this.gl);cancelAnimationFrame(this.raf);for(const l of this.labels.values())l.remove();this.labels.clear();for(const l of this.ownerTags?.values()||[])l.remove();this.ownerTags?.clear();this.setCrates([])}
  build(){
    const gl=this.gl,sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o}
    const p=this.prog=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS))
    ;['p','a','c1','c2'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p)
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
    this.u=Object.fromEntries(['vp','time','wave','tex','fog','rim','sun','me','lamp','alpha','mask','box','levels','slot','boxes','over','team','lens','lensFloor','lensOuter','lensCount','blockers'].map(n=>[n,gl.getUniformLocation(p,n)]))
    const q=this.skyProg=gl.createProgram();gl.attachShader(q,sh(gl.VERTEX_SHADER,SKYV));gl.attachShader(q,sh(gl.FRAGMENT_SHADER,SKYF));gl.linkProgram(q)
    if(!gl.getProgramParameter(q,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(q))
    this.su=Object.fromEntries(['fog','top','rt','up','dir','lens','eye','ang','night','time','open'].map(n=>[n,gl.getUniformLocation(q,n)]));this.blank=gl.createVertexArray()
    gl.bindTexture(gl.TEXTURE_2D_ARRAY,this.tex=gl.createTexture());this.room=Math.min(512,gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS));gl.texStorage3D(gl.TEXTURE_2D_ARRAY,5,gl.RGBA8,N,N,this.room)
    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,0,N,N,LAYERS.length,gl.RGBA,gl.UNSIGNED_BYTE,sheet());gl.generateMipmap(gl.TEXTURE_2D_ARRAY)
    this.slots=new Map();this.known=null // 그림 이름 → 무늬 번호
    gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAX_LEVEL,4)
    for(const wrap of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D_ARRAY,wrap,gl.CLAMP_TO_EDGE)
    const vao=this.vao=()=>{const o={vao:gl.createVertexArray(),vb:gl.createBuffer(),ib:gl.createBuffer(),n:0};gl.bindVertexArray(o.vao);gl.bindBuffer(gl.ARRAY_BUFFER,o.vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,o.ib)
      gl.vertexAttribPointer(0,3,gl.FLOAT,false,STRIDE,0);for(let i=1;i<4;i++)gl.vertexAttribPointer(i,4,gl.UNSIGNED_BYTE,true,STRIDE,8+i*4);for(let i=0;i<4;i++)gl.enableVertexAttribArray(i);return o}
    this.solid=vao();this.fluid=vao();this.moving=vao();this.area=vao();this.ghost=vao();this.wide=vao();gl.bindVertexArray(null)
    // 가림판: 땅마다 한 칸씩 어디까지 받았는지 적은 그림. 땅 하나에 SLOT×SLOT 자리를 씁니다.
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.mask=gl.createTexture());gl.texStorage2D(gl.TEXTURE_2D,1,gl.R8,SLOT,SLOT*MOST);for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.activeTexture(gl.TEXTURE0)
    this.free=Array.from({length:MOST-2},(_,i)=>i+2);this.extra=new Map() // 0은 내 가까운 땅, 1은 내 먼 땅
    this.fig=new Figures(gl);this.suit=null;for(const l of this.given.values())this.learn(l)
    this.m={solid:new Mesh(),fluid:new Mesh(),moving:new Mesh(),area:new Mesh(),ghost:new Mesh(),wide:new Mesh(),wet:new Mesh()};this.ghostKey='';this.zoneKey=''
  }
  upload(o,m,usage){if(!m.ni){o.n=0;return}const gl=this.gl;gl.bindVertexArray(o.vao);gl.bindBuffer(gl.ARRAY_BUFFER,o.vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,o.ib);gl.bufferData(gl.ARRAY_BUFFER,m.b.subarray(0,m.nv*STRIDE),usage);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m.i.subarray(0,m.ni),usage);o.n=m.ni}
  // 지형 -----------------------------------------------------------------------
  // 그림 꾸러미를 바꿉니다. 없으면 계산해 그린 무늬를 씁니다.
  // 이 브라우저에 넣어 둔 게임 그림이 있으면 그것으로 바꿉니다.
  dress(on){this.armor=!!on;this.wake(300)}
  wearPack(p){useArt(p&&new Pack(p));this.pack=p?.name||'';this.repaint();this.onart?.()}
  redo(){this.saved?.release(this);this.memory?.clear(this.gl);for(const o of this.wideTiles?.tiles?.values()||[])o.h=null;for(const e of this.extra.values())for(const p of [e.near,e.wide]){if(p===e.wide){if(p.job){p.next??=p.job.land;p.nextId??=p.from;p.dirty=true}p.job=null;for(const o of p.tiles?.values()||[])o.h=null}if(p.land){p.dirty=true;p.at=-1e9}}} // 그림 번호가 바뀌면 모두 다시 그립니다.
  repaint(){this.slots.clear();this.known=null;this.redo();if(this.land)this.setLand(this.land);this.paintWide();this.wake(300)}
  slot(key){ // 처음 쓰는 그림은 무늬 묶음에 올립니다. 멀리서 볼 작은 그림도 함께 만들되, 풀과 잎이 사라지지 않게 채운 비율을 지킵니다.
    if(this.slots.has(key))return this.slots.get(key)
    let px=art().tile(key);const i=LAYERS.length+this.slots.size,gl=this.gl;let at=-1
    if(px&&i<this.room){
      let n=N,hole=false;for(let k=3;k<px.length;k+=4)if(px[k]<250){hole=true;break}
      if(hole){ // 투명한 점에도 둘레 색을 넣어 검은 테가 생기지 않게 합니다.
        px=px.slice();const m=[0,0,0,0];for(let k=0;k<px.length;k+=4)if(px[k+3]>127){m[0]+=px[k];m[1]+=px[k+1];m[2]+=px[k+2];m[3]++}
        for(let k=0;k<px.length;k+=4)if(px[k+3]<128)for(let j=0;j<3;j++)px[k+j]=m[j]/(m[3]||1)
      }
      gl.bindTexture(gl.TEXTURE_2D_ARRAY,this.tex)
      for(let level=0;level<5;level++){
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,level,0,0,i,n,n,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(level===4)break
        const h=n/2,q=new Uint8Array(h*h*4)
        for(let y=0;y<h;y++)for(let x=0;x<h;x++){const c=[0,0,0,0];let w=0
          for(const [dx,dy] of [[0,0],[1,0],[0,1],[1,1]]){const o=((y*2+dy)*n+x*2+dx)*4,a=px[o+3]/255+.001;for(let j=0;j<3;j++)c[j]+=px[o+j]*a;c[3]+=px[o+3];w+=a}
          const o=(y*h+x)*4;for(let j=0;j<3;j++)q[o+j]=c[j]/w;q[o+3]=hole?Math.min(255,c[3]/4*1.7):255}
        px=q;n=h
      }
      at=i
    }
    this.slots.set(key,at);return at
  }
  // 블록 한 종류의 여섯 면(위, 남, 북, 동, 서, 아래): [무늬 번호, 색, 둘째 색, 돌림]
  skinOf(name){
    const m=this.known??=new Map();if(m.has(name))return m.get(name)
    if(name.startsWith('item:')){const n=pictureKey(name.slice(5)),l=art().item(n)?this.slot('thing:'+n):-1,out=l>=0?Array(6).fill([l,[255,255,255],[255,255,255],0]):this.skinOf(n);m.set(name,out);return out}
    const b=look(name);let out=null
    if(b){
      const drawn=b.custom?null:art().faces(name)?.map(f=>{if(!f)return null;const l=this.slot(f[0]);return l<0?null:[l,f[1],f[1],f[2]||0]})
      out=drawn?.length===6&&drawn.every(Boolean)?drawn:FACES.map(f=>{
        const end=b.axis?b.axis==='x'?!!f.n[0]:!!f.n[2]:f.s!==1,top=b.axis?end:f.s===0||f.s===2&&!!b.top2
        const l=b.front&&f.s===1&&f.n[0]+','+f.n[2]!=={n:'0,-1',s:'0,1',e:'1,0',w:'-1,0'}[b.front]?b.plain:b.tex[b.axis?end?0:1:f.s===2&&!b.top2?1:f.s?f.s===2?0:1:0]
        const c=b.custom?null:shade(name,l,f.s===0)
        return [l,c||(top&&b.top?b.top:b.c1),top&&b.top2?b.top2:b.c2,f.s===0?b.spin||0:0]
      })
    }
    m.set(name,out);return out
  }
  setLand(land){if(this.slots.size>this.room-LAYERS.length-90){this.slots.clear();this.known=null;this.redo();if(this.wideLand)queueMicrotask(()=>this.paintWide())} // 오래 걸으면 안 쓰는 그림을 비웁니다.
    if(land===this.land&&land.cave&&this.sourceLand)land=this.sourceLand
    this.sourceLand=land
    this.caveCell=this.spot?[...this.spot.map(Math.floor),this.dim].join('/'):''
    land=caveView(land,this.spot,this.dim,this.spot?this.caveRoute:null,this.mode==='top')
    if(!land.cave&&this.spot&&!trailOnly(land,this.spot,this.dim))this.observeLand(land)
    this.land=land;this.looks=land.p.map(look);this.coats=land.p.map(n=>this.skinOf(n));this.uses=land.p.map(usage);const n=land.s[0]*land.s[2],v=land.v;this.bare=new Uint8Array(n).fill(1);for(let i=0;i<v.length;i++)if(v[i])this.bare[i%n]=0;this.cover();this.mesh();this.wake(300)}
  // 봇 머리 위가 막혔다고 땅을 걷어 내지 않습니다. 나무 밑이나 구덩이를 지날 때마다 먼 땅이 통째로 사라지고 둘레가 잘려서 땅이 꺼진 것처럼 보였습니다(빠다씨 지시, 2026-12-29 03:35:
  // “봇 주변은 그냥 냅두면 되잖아”, “볼 때 예쁘도록 땅은 안 꺼지게 하자고”). 되돌리지 마세요. 하늘까지 막힌 네더에서만 천장을 걷습니다.
  get lidded(){return this.dim==='nether'}
  roof(){
    if(this.land?.cave&&this.mode==='top')return this.land.cave.level
    if(!this.lidded)return null
    const L=this.land,m=this.focus||this.spot
    if(!L||!m||this.mode!=='top'||this.mapAt||this.whole&&this.zone?.k==='house')return null
    const [W,H,D]=L.s,x=Math.floor(m[0])-L.o[0],z=Math.floor(m[2])-L.o[2],y=Math.round(m[1])-L.o[1]
    if(x<0||z<0||x>=W||z>=D)return null
    for(let j=y+2;j<H;j++)if(this.looks[L.v[x+z*W+j*W*D]]?.solid)return y+1
    return null
  }
  // G는 지을 집의 모양입니다. 지형과 같은 방법으로 그려 따로 담습니다.
  // 가까운 지형에 블록이 있는 칸. 골짜기처럼 가까운 지형의 높이 범위 밖인 칸은 맨 아래가 비어 있으므로 거기는 먼 지형을 보여 줍니다.
  cover(){this.stamp(0,this.land)}
  // 칸마다 받은 땅의 끝까지 몇 칸 남았는지 적습니다. 100보다 크면 바닥까지 채워진 칸이라 뒤에 깔린 땅을 가립니다.
  stamp(slot,L,any=false){
    const [W,H,D]=L.s,WD=W*D,v=L.v,far=new Uint8Array(WD),out=new Uint8Array(WD),gl=this.gl;if(W>SLOT||D>SLOT)return
    for(let y=0,q=0;y<H;y++)for(let i=0;i<WD;i++,q++)if(v[q])far[i]=7
    for(let z=0;z<D;z++)for(let x=0;x<W;x++){const i=x+z*W;if(far[i])far[i]=Math.min(far[i],(x?far[i-1]:0)+1,(z?far[i-W]:0)+1)}
    for(let z=D-1;z>=0;z--)for(let x=W-1;x>=0;x--){const i=x+z*W;if(far[i])far[i]=Math.min(far[i],(x<W-1?far[i+1]:0)+1,(z<D-1?far[i+W]:0)+1)}
    for(let i=0;i<WD;i++)if(far[i])out[i]=any||v[i]?100+far[i]*20:far[i]*10
    if(L.cave?.map)out.fill(240) // 굴 지도는 띄엄띄엄 있는 바닥뿐이라 가장자리를 흐리면 다 사라집니다.
    L.masked=out;L.fullSurface=!far.includes(0)
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.mask);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texSubImage2D(gl.TEXTURE_2D,0,0,slot*SLOT,W,D,gl.RED,gl.UNSIGNED_BYTE,out);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.activeTexture(gl.TEXTURE0)
  }
  // 같은 월드에 있는 다른 봇들이 보는 땅(빠다씨 지시, 2026-12-27 19:30: “다른 봇들 시야도 확보돼 있을 거 아니야. 그럼 그것까지 같이 보여줘야지, 같은 월드에 있으면”). 되돌리지 마세요.
  // list는 [{id, land, wide, me}]입니다. 받은 것이 바뀐 땅만 tend가 하나씩 다시 그립니다.
  others(list){
    list=list.filter(q=>!trailOnly(q.land,q.me,q.dim))
    const has=new Set(list.map(q=>q.id));for(const [k,e] of this.extra)if(!has.has(k)){for(const p of [e.near,e.wide])this.drop(p);this.extra.delete(k);this.wake(300)}
    for(const q of list){
      let e=this.extra.get(q.id);if(!e){if(this.free.length<2)continue;this.extra.set(q.id,e={near:this.part(),wide:{...this.part(),far:true}})}
      e.me=e.near.eye=e.wide.eye=q.me;if(q.land&&e.near.from!==q.land){this.observeLand(q.land);e.near.from=q.land;e.near.dirty=true}
      const w=q.wide;if(w&&e.wide.from!==w.id){e.wide.from=w.id;unpack(w.house).then(h=>{if(e.wide.from===w.id&&this.extra.get(q.id)===e){e.wide.nextId=w.id;e.wide.next=h;e.wide.dirty=true;this.wake(300)}}).catch(()=>{})}
      if(!w){e.wide.land=e.wide.from=e.wide.next=e.wide.id=e.wide.job=null;this.leave(e.wide);e.wide.dirty=false}
      if(!q.land){e.near.land=e.near.from=null;e.near.solid.n=e.near.fluid.n=0;e.near.dirty=false}
    }
  }
  part(){const p={slot:this.free.shift(),solid:this.vao(),fluid:this.vao(),at:-1e9,land:null,from:null};this.gl.bindVertexArray(null);return p}
  drop(p){const gl=this.gl;p.gone=true;p.job=null;this.leave(p);this.free.push(p.slot);for(const o of [p.solid,p.fluid]){gl.deleteVertexArray(o.vao);gl.deleteBuffer(o.vb);gl.deleteBuffer(o.ib)}}
  // 한 번에 하나만 다시 그려 화면이 끊기지 않게 합니다. 일하는 봇의 땅은 쉴 새 없이 바뀌므로 조금씩 모아서 합니다.
  tend(now){
    const p0=this.wideTiles
    if(p0?.refresh&&!p0.job&&now-(p0.lastPaint??-Infinity)>1100)this.paintWide()
    for(const {wide:p} of this.extra.values())if(p.refresh&&!p.job&&p.land)p.dirty=true
    if(!this.extra.size||now-(this.tended||0)<180||!this.land)return
    for(const far of [false,true])for(const e of this.extra.values()){
      const p=far?e.wide:e.near,L=far?p.next||p.land:p.from;if(p.job||!p.dirty||!L||now-p.at<(this.replayTime?320:far?4200:1400))continue
      if(far){const id=p.nextId;p.next=null;p.dirty=false;p.at=this.tended=now
        this.queueFar(p,L,()=>{p.land=L;p.id=id;this.stamp(p.slot,L,true);if(this.shown?.k==='plan')this.paintZone()});return}
      p.land=L;p.dirty=false;p.at=this.tended=now;const looks=p.looks=L.p.map(look)
      if(!far&&(p.under=this.roofed(L,looks,e.me))){p.solid.n=p.fluid.n=0;continue} // 땅속에 있는 봇의 가까운 땅은 위에서 보면 돌덩이라서, 겉면(먼 땅)만 보여 줍니다.
      this.stamp(p.slot,L,far);this.mesh({land:L,looks,coats:L.p.map(n=>this.skinOf(n)),far,to:p});if(far&&this.shown?.k==='plan')this.paintZone();this.wake(300);return
    }
  }
  roofed(L,looks,m){const [W,H,D]=L.s,x=Math.floor(m[0])-L.o[0],z=Math.floor(m[2])-L.o[2];if(x<0||z<0||x>=W||z>=D)return false;for(let y=Math.max(0,Math.round(m[1])-L.o[1]+2);y<H;y++)if(looks[L.v[x+z*W+y*W*D]]?.solid)return true;return false}
  // 지금 그릴 땅들. 앞에 있을수록 자세합니다: 내 가까운 땅, 다른 봇의 가까운 땅, 내 먼 땅, 다른 봇의 먼 땅. 굴속을 들여다볼 때는 내 가까운 땅만 그립니다.
  get layers(){
    const out=[],L=this.land;if(L)out.push({slot:0,land:L,solid:this.solid,fluid:this.fluid,mine:true});if(this.cut!==null||L?.cave)return out
    const E=[...this.extra.values()],add=p=>{if(p.solid.n&&p.land)out.push(p)};for(const e of E)add(e.near);if(this.wide.n&&this.wideShown)out.push({slot:1,far:true,land:this.wideShown,solid:this.wide});for(const e of E)add(e.wide);return out.slice(0,MOST)
  }
  // 받은 땅 모두를 두르는 네모
  get around(){const l=this.layers.map(p=>p.land);return l.length?[Math.min(...l.map(v=>v.o[0])),0,Math.min(...l.map(v=>v.o[2])),Math.max(...l.map(v=>v.o[0]+v.s[0])),0,Math.max(...l.map(v=>v.o[2]+v.s[2]))]:null}
  seen(x,z,layers=this.layers){return layers.some(({land:{o,s}})=>x>o[0]+1&&z>o[2]+1&&x<o[0]+s[0]-1&&z<o[2]+s[2]-1)}
  // 먼 지형: 가까운 지형(49칸) 바깥을 땅 겉면만 그립니다. 가까운 지형과 겹치는 데는 셰이더가 지웁니다.
  async spread(l){try{this.wideRequest=l.id;const h=await unpack(l.house);if(this.wideRequest!==l.id)return;this.wideId=l.id;this.wideLand=h;this.paintWide();this.wake(300)}catch{}}
  paintWide(){
    const land=this.wideLand;if(!land){if(this.wide)this.wide.n=0;return}
    const p=this.wideTiles??={tiles:new Map()};if(p.solid!==this.wide){p.solid=this.wide;p.tiles=new Map()}
    this.queueFar(p,land,()=>{this.wideShown=land;this.stamp(1,land,true);if(this.shown?.k==='plan'&&this.land)this.paintZone()})
  }
  noWide(){this.wideRequest=this.wideId=null;this.wideLand=this.wideShown=null;this.wide.n=0;if(this.wideTiles){this.jobs?.delete(this.wideTiles);this.leave(this.wideTiles);this.wideTiles=null}}
  // 먼 땅은 32칸 타일로 나눠 바뀐 타일만 다시 만듭니다. 전에는 봇이 한 칸만 캐도 300만 칸을 다시 만들어 화면이 0.6초씩 멈췄습니다(빠다씨, 2026-12-29 01:06: “왜 이렇게 렉 걸려?”). 되돌리지 마세요.
  // p는 {tiles, solid, ...}을 담을 곳입니다. 한 장면에 몇 밀리초씩만 일하고, 바뀐 타일만 그래픽카드에 올립니다.
  queueFar(p,land,done){
    p.refresh=false;p.lastPaint=performance.now()
    p.job={land,done,archive:this.rewinding?null:this.saved,step:0,at:0,tiles:null};(this.jobs??=new Set()).add(p);this.wake(300)
  }
  plan0(p){ // 땅을 읽을 준비. 타일마다 내용을 한 수로 줄여, 앞서 만든 것과 다른 타일만 다시 만듭니다.
    if(this.details&&!this.rewinding)p.job.land=this.details.display(p.job.land)
    const j=p.job,land=j.land,[W,H,D]=land.s,WD=W*D,v=land.v,hash=n=>{let h=2166136261;for(let i=0;i<n.length;i++)h=Math.imul(h^n.charCodeAt(i),16777619);return h|0}
    j.looks=land.p.map(look);j.uses=land.p.map(usage);j.coats=land.p.map(n=>this.skinOf(n));j.ids=Int32Array.from(land.p,hash);const solid=Uint8Array.from(j.looks,b=>b?.solid?1:b?.leaf?2:0)
    const cover=j.cover=new Int16Array(WD).fill(-1),leafy=j.leafy=new Int16Array(WD).fill(-1)
    for(let i=0;i<WD;i++)for(let y=H-1,q=i+(H-1)*WD;y>=0;y--,q-=WD){const k=solid[v[q]];if(k===1){cover[i]=y;break}if(k===2&&leafy[i]<0)leafy[i]=y}
    const [X,,Z]=land.o,me=this.spot||[X+W/2,0,Z+D/2];j.keep=new Set();j.tiles=[]
    for(let tz=Z>>5;tz<=(Z+D-1)>>5;tz++)for(let tx=X>>5;tx<=(X+W-1)>>5;tx++){
      const key=tx+','+tz;j.keep.add(key);j.tiles.push({key,rect:[Math.max(0,tx*32-X),Math.min(W,tx*32+32-X),Math.max(0,tz*32-Z),Math.min(D,tz*32+32-Z)],far:Math.hypot(tx*32+16-me[0],tz*32+16-me[2])})
    }
    // 인접 타일의 등불도 영향권에 넣습니다. 바뀐 조명은 해당 타일만 다시 그립니다.
    const power=Uint8Array.from(j.looks,b=>b?.light||0)
    if(power.some(Boolean)){
      const tiles=new Map(j.tiles.map(t=>[t.key,t]))
      for(let q=0;q<v.length;q++){
        const n=power[v[q]];if(!n)continue
        const x=q%W+.5,z=Math.floor(q/W)%D+.5,y=Math.floor(q/WD)+.5
        for(let tz=(Z+z-n)>>5;tz<=(Z+z+n)>>5;tz++)for(let tx=(X+x-n)>>5;tx<=(X+x+n)>>5;tx++){
          const t=tiles.get(tx+','+tz)
          if(t&&(!t.lights||t.lights.length<60))(t.lights??=[]).push([x,y,z,n])
        }
      }
    }
    j.tiles.sort((q,r)=>q.far-r.far)
  }
  sumOf(j,[a,b,c,d],lights){
    const {land,ids}=j,[W,H,D]=land.s,WD=W*D,v=land.v,[X,Y,Z]=land.o,A=Math.max(0,a-1),B=Math.min(W,b+1),C=Math.max(0,c-1),E=Math.min(D,d+1)
    let h=2166136261;for(const n of [A+X,B+X,C+Z,E+Z,Y])h=Math.imul(h^n,16777619)
    for(let y=0;y<H;y++)for(let z=C;z<E;z++)for(let x=A,q=A+z*W+y*WD,s=Math.imul(z+Z,83492791)^Math.imul(y+Y,19349663);x<B;x++,q++){const k=v[q];if(k)h=Math.imul(h^ids[k]^Math.imul(x+X,73856093)^s,16777619)}
    if(lights)for(const [x,y,z,n] of lights)for(const k of [x+X,y+Y,z+Z,n])h=Math.imul(h^(k*2),16777619)
    return h
  }
  // ms만큼만 일합니다. 남았으면 true
  work(ms=4){
    if(!this.jobs?.size)return false;const end=performance.now()+ms
    for(const p of this.jobs){
      const j=p.job;if(!j||p.gone){this.jobs.delete(p);continue}
      p.tiles??=new Map();if(!j.tiles){this.plan0(p);if(performance.now()>=end)return this.wake(200),true}
      while(j.at<j.tiles.length){
        const t=j.tiles[j.at++],h=this.sumOf(j,t.rect,t.lights),area=(t.rect[1]-t.rect[0])*(t.rect[3]-t.rect[2]);let old=p.tiles.get(t.key)
        if(old?.h!==h){
          const rect=t.rect.map((v,i)=>v+j.land.o[i<2?0:2]),top=tileHeights(j,t.rect)
          // 가로세로 크기가 같아도 청크 일부가 누락됐거나 경계가 한 칸 움직일 수 있습니다.
          if(old&&(old.area>area||old.rect?.some((v,i)=>i%2?v>rect[i]:v<rect[i])||
            old.top?.some((v,i)=>v!==-32768&&top[i]===-32768))){this.recall(t.key,old);old=null}
          if(j.archive&&j.archive===this.saved&&!this.rewinding)j.archive.record(j.land,t.rect,j.uses)
          const M=this.m.tile??=new Mesh(),o=old||{...this.vao()};o.h=h;o.area=area;o.top=top;o.rect=rect;this.mesh({land:j.land,looks:j.looks,coats:j.coats,far:true,to:p,rect:t.rect,out:M,cover:j.cover,leafy:j.leafy,lights:t.lights})
          this.upload(o,M,this.gl.STATIC_DRAW);this.gl.bindVertexArray(null);p.tiles.set(t.key,o);p.made=(p.made||0)+1
        }
        if(performance.now()>=end)break
      }
      if(j.at<j.tiles.length){this.wake(200);return true}
      this.jobs.delete(p);p.job=null;for(const [k,o] of p.tiles)if(!j.keep.has(k)){this.recall(k,o);p.tiles.delete(k)}
      const S=p.solid;S.parts=p.tiles;S.n=0;for(const o of p.tiles.values())S.n+=o.n
      j.done();this.wake(200);if(performance.now()>=end)return this.jobs.size>0
    }
    return false
  }
  leave(p){for(const [k,o] of p.tiles||[])this.recall(k,o);if(p.tiles)p.tiles=new Map();this.forget(p)}
  recall(key,o){if(this.memory&&o.n&&o.h!==null)this.memory.keep(this.gl,key,o,o.area||0);else this.wipe(o)} // 떠난 땅을 그대로 남깁니다.
  wipe(o){const gl=this.gl;gl.deleteVertexArray(o.vao);gl.deleteBuffer(o.vb);gl.deleteBuffer(o.ib)}
  forget(p){for(const o of p?.tiles?.values()||[])this.wipe(o);if(p){p.tiles=new Map();if(p.solid){p.solid.parts=null;p.solid.n=0}}}
  mesh(G=null){
    const T=G||this,land=T.land,{o,s:[W,H,D],v}=land,looks=T.looks,coats=T.coats,S=G?.out||(G?G.far||G.to?this.m.wide:this.m.ghost:this.m.solid),F=G?G.to&&!G.far?this.m.wet:S:this.m.fluid,WD=W*D,[x0,x1,z0,z1]=G?.rect||[0,W,0,D];S.clear();F.clear()
    const cut=G?null:this.cut=this.roof(),top=cut===null?H-1:Math.min(H-1,cut)
    const at=(x,y,z)=>x<0||z<0||x>=W||z>=D||y>top?null:y<0?undefined:looks[v[x+z*W+y*WD]]
    const full=(x,y,z)=>{const b=at(x,y,z);return b===undefined||!!b?.solid}
    const cover=G?.cover||new Int16Array(WD).fill(-1),leafy=G?.leafy||new Int16Array(WD).fill(-1),lights=G?.lights||[]
    if(!G?.cover)for(let i=0;i<WD;i++)for(let y=top;y>=0;y--){const b=looks[v[i+y*WD]];if(b?.solid){cover[i]=y;break}if(b?.leaf&&leafy[i]<0)leafy[i]=y}
    if(!G?.far)for(let y=0;y<=top;y++)for(let i=0;i<WD;i++){const b=looks[v[i+y*WD]];if(b?.light&&lights.length<60)lights.push([i%W+.5,y+.5,Math.floor(i/W)+.5,b.light])}
    const dest=G?.to?.solid||(G?.far?this.wide:!G?this.solid:null)
    const open=cut!==null
    const ambient=this.dim==='overworld' ? .67 : .5
    const sky=(x,y,z)=>{if(x<0||z<0||x>=W||z>=D||open)return 1;const i=x+z*W;return y<=cover[i]?ambient:y<=leafy[i]?.7:1}
    const torch=(x,y,z)=>{let m=0;for(const l of lights){const d=Math.abs(l[0]-x)+Math.abs(l[1]-y)+Math.abs(l[2]-z);if(d<l[3])m=Math.max(m,1-d/l[3])}return m*m*.4+m*.6}
    const X=o[0],Y=o[1],Z=o[2],shade=[.5,.7,.86,1]
    // 사람과 동물도 선 자리의 밝기를 받습니다: [하늘빛, 불빛]
    if(!G)this.lit=(x,y,z)=>[sky(Math.floor(x)-X,Math.min(H-1,Math.max(0,Math.floor(y)-Y)),Math.floor(z)-Z),torch(x-X,y-Y,z-Z)]
    for(let y=0;y<=top;y++)for(let z=z0;z<z1;z++)for(let x=x0,q=x0+z*W+y*WD;x<x1;x++,q++){
      const id=v[q];if(!id)continue;const b=looks[id],A=coats[id]
      if(!b)continue
      if(b.fx==='beacon'&&dest&&cut===null){
        for(const [lo,hi,color] of beaconPath(land,x,y,z,b.active)){
          pillar(S,X+x+.5,Y,Z+z+.5,lo,hi,.145,color,FLAT)
          if(F!==S)pillar(F,X+x+.5,Y,Z+z+.5,lo,hi,.36,color,LAYERS.indexOf('beam'))
        }
      }
      if(b.shape==='fluid'){
        const same=q=>b.water?q?.water:q?.lava,up=same(at(x,y+1,z))
        const surface=q=>q.deep>0&&q.deep<8?.91-q.deep*.105:.91
        const buffer=b.water?F:S
        // 공통 모서리 높이를 인접한 액체와 함께 계산해 흐르는 면이 서로 이어진다.
        let heights
        const height=(a,c)=>{
          if(up)return 1
          const i=a+2*c
          if(heights?.[i]!=null)return heights[i]
          let s=0,count=0
          for(let j=z+c-1;j<=z+c;j++)for(let k=x+a-1;k<=x+a;k++){
            const q=at(k,y,j);if(!same(q))continue
            if(same(at(k,y+1,j)))return 1
            const weight=q.deep?1:4;s+=surface(q)*weight;count+=weight
          }
          return (heights??=[])[i]=s/count
        }
        // 흐르는 쪽. 윗면은 낮은 모서리 쪽이고, 떨어지는 물과 옆면은 아래쪽이다. 고인 물은 방향이 없다.
        const still=[128,128,0],fall=[128,128,255],a00=height(0,0),a10=height(1,0),a01=height(0,1),a11=height(1,1)
        const fx=a00+a01-a10-a11,fz=a00+a10-a01-a11,fd=Math.hypot(fx,fz),way=b.fx?still:fd>.03?[128+fx/fd*127,128+fz/fd*127,128]:still,drop=b.fx||!(b.deep||fd>.03)?still:fall
        for(const f of FACES){
          if(f.s===2)continue
          const nb=at(x+f.n[0],y+f.n[1],z+f.n[2]),edge=x+f.n[0]<0||z+f.n[2]<0||x+f.n[0]>=W||z+f.n[2]>=D
          if(same(nb)||nb?.solid||edge||b.water&&nb?.lava)continue
          buffer.room(4,6);const l=f.l*sky(x+f.n[0],y+f.n[1],z+f.n[2]),t=torch(x+.5,y+1,z+.5)*f.l
          f.v.forEach((c,i)=>buffer.vertex(X+x+c[0],Y+y+(c[1]?height(c[0],c[2]):0),Z+z+c[2],f.t[i][0],f.t[i][1],A[0][0],l,A[0][1],t,f.s?drop:way,b.glow||0));buffer.quad()
        }
        continue
      }
      if(b.shape==='cross'){
        const l=sky(x,y,z)*.98,t=torch(x+.5,y+.5,z+.5),r=Math.imul((x+X)*3129871^(z+Z)*116129781,1103515245)>>>8,own=/sugar_cane|reeds|sapling|bamboo/.test(land.p[v[x+z*W+y*WD]]),jx=own?0:(r&15)/50-.15,jz=own?0:(r>>4&15)/50-.15,T=A[at(x,y-1,z)===b?1:0],tall=T[0]<LAYERS.length?.95:1
        for(const [ax,az,bx,bz] of [[.12,.12,.88,.88],[.88,.12,.12,.88]]){
          S.room(8,12)
          for(const side of [0,1]){const p=side?[[bx,1,bz],[bx,0,bz],[ax,0,az],[ax,1,az]]:[[ax,1,az],[ax,0,az],[bx,0,bz],[bx,1,bz]]
            p.forEach((c,i)=>S.vertex(X+x+c[0]+jx,Y+y+c[1]*tall,Z+z+c[2]+jz,FACES[1].t[i][0],FACES[1].t[i][1],T[0],l,T[1],t,T[2],b.glow||0));S.quad()}
        }
        continue
      }
      if(b.shape==='rows'){ // 작물은 우물 정 자로 선 네 장
        const l=sky(x,y,z)*.98,t=torch(x+.5,y+.5,z+.5),h=A[0][0]<LAYERS.length?Math.min(1,b.tall):1,low=Y+y-.06
        for(const [ax,az,bx,bz] of [[.25,0,.25,1],[.75,0,.75,1],[0,.25,1,.25],[0,.75,1,.75]]){
          S.room(8,12)
          for(const side of [0,1]){const P=side?[bx,bz]:[ax,az],Q=side?[ax,az]:[bx,bz]
            ;[[P,h],[P,0],[Q,0],[Q,h]].forEach(([p,v],i)=>S.vertex(X+x+p[0],low+v,Z+z+p[1],i<2?0:1,v?0:1,A[0][0],l,A[0][1],t,A[0][2],0));S.quad()}
        }
        continue
      }
      if(b.shape==='boxes'||b.shape==='link'){
        let list=b.boxes
        const portal=b.fx==='rift'&&b.axis!==undefined
        if(portal&&!b.axis&&(at(x,y,z-1)?.fx==='rift'||at(x,y,z+1)?.fx==='rift'))list=look('portal#z').boxes
        const target=portal?F:S
        if(b.link){
          const k=LINK[b.link];list=[k.post]
          for(const [dx,dz] of DIRS){
            const nb=at(x+dx,y,z+dz);if(!nb||!(nb.solid||nb.link===b.link||b.link==='fence'&&nb.link==='wall'||nb.clear))continue
            for(const [w,lo,hi] of k.arm)list.push(dx?[dx>0?.5:0,lo,w,dx>0?1:.5,hi,1-w]:[w,lo,dz>0?.5:0,1-w,hi,dz>0?1:.5])
          }
        }
        const own=sky(x,y,z)
        for(const q of list)FACES.forEach((f,fi)=>{ // q[6]은 그 상자만의 빛, q[7]은 그 상자만의 무늬
          const edge=f.n[0]>0?q[3]===1:f.n[0]<0?q[0]===0:f.n[1]>0?q[4]===1:f.n[1]<0?q[1]===0:f.n[2]>0?q[5]===1:q[2]===0,nb=edge?at(x+f.n[0],y+f.n[1],z+f.n[2]):null
          if(edge&&(nb===undefined||nb?.solid))return
          target.room(4,6);const l=f.l*(edge?Math.max(own,sky(x+f.n[0],y+f.n[1],z+f.n[2])):own),[lay,k1,k2,rot]=(q[7]&&this.skinOf(q[7])||A)[fi]
          f.v.forEach(c=>{const px=c[0]?q[3]:q[0],py=c[1]?q[4]:q[1],pz=c[2]?q[5]:q[2],[tu,tv]=spin(f.n[0]?f.n[0]>0?1-pz:pz:f.n[2]<0?1-px:px,f.n[1]?pz:1-py,rot),[su,sv]=q[8]?[f.n[0]?f.n[0]>0?1-c[2]:c[2]:f.n[2]<0?1-c[0]:c[0],f.n[1]?c[2]:1-c[1]]:[tu,tv];target.vertex(X+x+px,Y+y+py,Z+z+pz,su,sv,lay,l,k1,torch(x+px,y+py,z+pz)*f.l,k2,q[6]??b.glow??0)})
          target.quad()
        })
        continue
      }
      if(b.shape==='plate'){
        S.room(4,6);const l=sky(x,y,z);FACES[0].v.forEach((c,i)=>S.vertex(X+x+c[0],Y+y+.05,Z+z+c[2],FACES[0].t[i][0],FACES[0].t[i][1],A[0][0],l,A[0][1],0,A[0][2],0));S.quad();continue
      }
      const glass=b.clear&&A[0][0]===LAYERS.indexOf('tint')?F:S
      const lay0=A[0][0],box=BOX[b.shape],capped=cut!==null&&y===top&&y+1<H&&b.solid&&looks[v[x+z*W+(y+1)*WD]]?.solid
      for(let fi=0;fi<6;fi++){
        const f=FACES[fi];if(f.s===2&&cut!==null)continue
        const nx=x+f.n[0],ny=y+f.n[1],nz=z+f.n[2],nb=at(nx,ny,nz)
        if(!box){
          if(nb===undefined||nb?.solid)continue
          if(b.clear&&nb===b||b.leaf&&nb?.leaf&&lay0<LAYERS.length)continue
        }else if(b.shape!=='post'&&b.shape!=='small'&&b.shape!=='inset'&&f.n[1]===0&&(nb?.solid||nb===b))continue
        glass.room(4,6)
        const [lay,k1,k2,rot]=A[fi],vary=box||lay>=LAYERS.length?1:.955+((x+X)*73856093^(y+Y)*19349663^(z+Z)*83492791)%97/97*.045,ao=[3,3,3,3]
        f.v.forEach((c,i)=>{
          let light=f.l*vary,lit=1
          if(!box){ // 모서리 그늘과 부드러운 그림자
            const u=[c[0]*2-1,c[1]*2-1,c[2]*2-1],ax=[0,1,2].filter(k=>f.n[k]===0),p=k=>{const q=[nx,ny,nz];q[k]+=u[k];return q},p1=p(ax[0]),p2=p(ax[1]),p3=[...p1];p3[ax[1]]+=u[ax[1]]
            const s1=full(...p1),s2=full(...p2),s3=full(...p3);ao[i]=s1&&s2?0:3-s1-s2-s3
            let sum=sky(nx,ny,nz),k=1;if(!s1){sum+=sky(...p1);k++}if(!s2){sum+=sky(...p2);k++}if(!s3&&!(s1&&s2)){sum+=sky(...p3);k++}
            lit=sum/k;light*=shade[ao[i]]
          }else lit=sky(x,Math.max(y,ny),z)
          const px=box?lerp(box[0],box[3],c[0]):c[0],py=box?lerp(box[1],box[4],c[1]):c[1],pz=box?lerp(box[2],box[5],c[2]):c[2]
          const tv=box&&f.s===1?1-lerp(box[1],box[4],1-f.t[i][1]):f.t[i][1]
          if(land.cave&&cut!==null&&f.s===0){
            if(land.cave.map){light=Math.max(light,.75);lit=Math.max(lit,.95)} // 지나온 길은 어디든 환하게 보입니다.
            else if(y===cut)light*=.46
            else if(land.cave.floors.has(x+z*W+(y+1)*WD))light=Math.max(light,1)
          }
          if(capped&&!land.cave&&f.s===0)glass.vertex(X+x+px,Y+y+py,Z+z+pz,.5,.5,FLAT,.3,[52,54,62],0,[52,54,62],0)
          else{const [tu,tw]=spin(f.t[i][0],tv,rot);glass.vertex(X+x+px,Y+y+py,Z+z+pz,tu,tw,lay,light*lit,k1,torch(x+px,y+py,z+pz)*light,k2,b.glow||0)}
        })
        glass.quad(ao[0]+ao[2]<ao[1]+ao[3])
      }
    }
    if(!G&&land.cave&&cut!==null){
      // 위에서 볼 때 앞뒤로 보이는 통로와 갈림길의 바닥 가장자리를 가늘게 표시한다.
      const {floors,floorAt}=land.cave,col=[99,151,164],width=.055
      for(const id of floors){
        const x=X+id%W,z=Z+Math.floor(id%WD/W),y=Y+Math.floor(id/WD)
        if(y>Y+cut)continue
        for(const [dx,dz] of DIRS){
          if([0,1,-1].some(dy=>floorAt(x+dx,y+dy,z+dz)))continue
          const a=x+(dx>0?1-width:0),b=z+(dz>0?1-width:0)
          S.room(4,6)
          for(const [u,,v] of FACES[0].v)S.vertex(a+u*(dx?width:1),y+.018,b+v*(dz?width:1),.5,.5,FLAT,.88,col,0,col,.8)
          S.quad()
        }
      }
    }
    if(G?.out)return
    if(G?.to){this.upload(G.to.solid,S,this.gl.STATIC_DRAW);if(F!==S)this.upload(G.to.fluid,F,this.gl.STATIC_DRAW);return}
    if(G)return this.upload(G.far?this.wide:this.ghost,S,this.gl.STATIC_DRAW)
    this.upload(this.solid,S,this.gl.STATIC_DRAW);this.upload(this.fluid,F,this.gl.STATIC_DRAW);this.paintZone();this.paintGhost()
  }
  // 지을 집의 모양을 반투명으로 그립니다. 이미 놓인 칸은 빼서, 짓는 동안에는 남은 데만 보입니다.
  async shape(l){try{const h=await unpack(l.house);this.shapes.delete(l.id);this.shapes.set(l.id,h);if(this.shapes.size>4)this.shapes.delete(this.shapes.keys().next().value);this.ghostKey='';this.paintGhost();if(this.sunk(this.zone))this.paintZone();this.wake(300)}catch{}}
  // 거의 땅에 묻히는 도면은 길이다. 비워 둘 공간을 띄워 그리면 길이 솟은 것처럼 보이므로 길만 보여 준다.
  sunk(z){
    const h=z?.k==='house'&&this.shapes.get(z.g?.id);if(!h||h.o[1]>=0)return false
    if(h.sunk===undefined){const [W,H,D]=h.s,cut=Math.min(H,-h.o[1])*W*D;let n=0,all=0;for(let i=0;i<h.v.length;i++)if(h.v[i]){all++;if(i<cut)n++}h.sunk=n>all*.45}
    return h.sunk
  }
  paintGhost(){
    const g=this.zone?.g,plan=g&&this.shapes.get(g.id),L=this.land,h=plan&&(plan.wet??=flood(plan));if(!h||!L){this.ghost.n=0;this.ghostKey='';return}
    const o=h.o.map((n,i)=>n+g.o[i]),[W,H,D]=h.s,[w,k,d]=L.s,v=h.v.slice();let left=0
    for(let y=0,i=0;y<H;y++)for(let z=0;z<D;z++)for(let x=0;x<W;x++,i++){if(!v[i])continue;if(this.draft){left++;continue}const a=x+o[0]-L.o[0],b=y+o[1]-L.o[1],c=z+o[2]-L.o[2];if(a>=0&&b>=0&&c>=0&&a<w&&b<k&&c<d){const n=L.p[L.v[a+c*w+b*w*d]];if(n&&n!=='air'&&n.split('#')[0]===h.p[v[i]].split('#')[0]){v[i]=0;continue}}left++}
    const key=()=>g.id+o+left+this.slots.size;if(key()===this.ghostKey)return;const land={o,s:h.s,p:h.p,v}
    this.mesh({land,looks:h.p.map(look),coats:h.p.map(n=>this.skinOf(n))});this.ghostKey=key()
  }
  // 할 자리(평지화할 구역, 메울 구덩이, 돌보는 밭)를 노란색으로 칠하고, 가장자리에 줄과 낮은 벽을 세웁니다(빠다씨 지시, 2026-12-26).
  // 지을 집을 미리 볼 때는 건물 전체와 둘레가 다 들어오게 물러나고, 끝나면 보던 거리와 봇으로 돌아옵니다(빠다씨 지시, 2026-12-27: “건물의 전체 모습을 보여주게 해 주변 건물과 지형을 같이”).
  // 손으로 돌리거나 확대하면 그때부터는 손대지 않습니다.
  // 범위 전체가 화면에 들어오는 거리
  fit(b,most=520){const w=this.canvas.clientWidth||1,h=this.canvas.clientHeight||1,tan=.388*Math.min(1,(w-(this.insets.l||0)-(this.insets.r||0))/Math.max(1,h-(this.insets.t||0)-(this.insets.b||0)));return Math.min(most,Math.max(24,(Math.hypot(b[3]-b[0],b[5]-b[2],b[4]-b[1])/2+6)/Math.max(.12,tan)))}
  frameAll(z){
    const b=z?.k==='house'&&!z.on?z.b:z?.k==='plan'&&z.ask?[z.b[0],z.y??0,z.b[1],z.b[2]+1,(z.y??0)+1,z.b[3]+1]:null,key=b?.join()||'';if(key===(this.boxKey||''))return;this.boxKey=key
    const kept=!!b&&!!this.whole&&z.k==='house'&&this.looked // 손으로 돌리거나 옮겨 둔 화면은 자리를 새로 확인해도 그대로 둡니다(빠다씨 지시, 2026-12-29 18:26).
    if(!kept){this.mapAt=null;this.mapTool='';this.looked=false}this.cancelGesture?.()
    if(!b){const w=this.whole;if(!w)return;this.whole=null;if(this.mode==='top'&&!this.chose){if(w.was!=='top')this.show(w.was);else this.goal.dist=w.dist}return}
    const old=this.whole,was=old?.was??this.mode,dist=old?.dist??this.goal.dist;if(!old)this.chose=false
    if(this.mode!=='top'&&!this.chose)this.show('top') // 봇 뒤에서 보는 화면이면 위에서 보는 화면으로 바꿨다가 끝나면 되돌립니다.
    this.whole={was,dist,at:[(b[0]+b[3])/2,(b[1]+b[4])/2-1,(b[2]+b[5])/2],far:z.k==='plan'?this.fit(b)*(z.o?.78:1):Math.min(480,this.fit(b)*1.48)};this.chose=false;if(this.mode==='top'&&!kept)Object.assign(this.goal,{dist:this.whole.far,pitch:z.k==='house'?.8:.62});this.wake(1500)
  }
  // 지금 땅에 칠할 자리. 평지화할 땅을 고르는 동안에는 고르고 있는 자리를 칠합니다(survey.mjs).
  get shown(){return this.draft?.zone||this.pickZone||this.zone}
  setPick(z){this.pickZone=z||null;if(this.land)this.paintZone();this.wake(400)}
  setZone(z){const k=z?JSON.stringify(z):'';if(k===this.zoneKey)return;this.zoneKey=k
    if(this.draft&&(z?.on||z?.g?.ticket!==this.draft.ticket))this.endDraft()
    if(this.zone?.k==='house'&&z?.k!=='house'){this.mapAt=null;this.mapTool=''}
    this.zone=z||null;if(!this.pickZone)this.frameAll(z);if(this.land){this.paintZone();this.paintGhost()}this.wake(300)}
  // 땅 겉면의 높이. 자세히 받은 땅, 멀리 받은 겉면 차례로 찾고, 둘 다 없으면 null입니다.
  topOf(L,looks,cut){
    const {o,s:[W,H,D],v}=L,seen=new Map(),tree=L.p.map(n=>/_log|_wood$|leaves|mushroom_stem/.test(n));return (x,z)=>{const a=x-o[0],c=z-o[2];if(a<0||c<0||a>=W||c>=D)return null;const i=a+c*W;let y=seen.get(i);if(y!==undefined)return y
      let j=cut===null?H-1:Math.min(H-1,cut);for(;j>=0;j--){const b=looks[v[i+j*W*D]];if(b&&!tree[v[i+j*W*D]]&&(b.solid||b.shape==='low'||b.shape==='half'||b.shape==='fluid'))break}
      seen.set(i,y=j<0?null:o[1]+j+1);return y}
  }
  // 지금 보는 쪽(0 북, 1 서, 2 남, 3 동). 땅 위 구역 이름을 이쪽으로 바로 세웁니다.
  quarter(){return ((Math.round((this.goal?.yaw||0)/(Math.PI/2))%4)+4)%4}
  paintPlan(z){
    const A=this.m.area,L=this.land,w=this.wideLand,near=this.topOf(L,this.looks,this.cut),far=w&&this.cut===null?this.topOf(w,w.p.map(look),null):null,more=this.cut===null?[...this.extra.values()].map(e=>e.wide.land&&this.topOf(e.wide.land,e.wide.land.p.map(look),null)).filter(Boolean):[],key=(z.o||z.b).join()
    if(this.planKey!==key){this.planKey=key;this.planY=z.y??Math.floor(this.people.get('me')?.at?.[1]??L.o[1])} // 땅을 못 받은 데는 정한 높이에 칠합니다. 봇이 오르내려도 바뀌지 않습니다.
    this.planTurn=this.quarter();const {fill,line,text}=planMesh({...z,turn:this.planTurn},(x,q)=>{let y=near(x,q)??far?.(x,q)??null;for(const f of more){if(y!==null)break;y=f(x,q)}return y},this.planY),put=(l,s)=>{for(const {p,c} of l){A.room(4,6);for(const q of p)A.vertex(q[0],q[1],q[2],.5,.5,FLAT,1,c,0,c,s);A.quad()}}
    // 농사할 땅을 고를 때 물 놓을 칸
    if(z.w)for(const [x,q] of z.w){const y=(near(x,q)??far?.(x,q)??this.planY)+.08;line.push({p:[[x,y,q],[x,y,q+1],[x+1,y,q+1],[x+1,y,q]],c:[40,120,255]})}
    put(fill,.9);put(text||[],1);this.area.cut=A.ni;put(line,1);this.area.red=A.ni;this.upload(this.area,A,this.gl.STATIC_DRAW)
  }
  paintZone(){
    const A=this.m.area,z=this.shown,L=this.land;A.clear();this.area.n=this.area.cut=0;if(z?.k==='plan'&&L)return this.paintPlan(z);if(!z?.r?.length||!L)return
    const {o,s:[W,H,D],v}=L,top=this.cut===null?H-1:Math.min(H-1,this.cut),own=new Int16Array(W*D).fill(-1),high=new Float32Array(W*D),R=z.g?.wreck?.r?[...z.r,...z.g.wreck.r]:z.r
    R.forEach((r,n)=>{for(let c=Math.max(0,r[1]-o[2]);c<=Math.min(D-1,r[3]-o[2]);c++)for(let a=Math.max(0,r[0]-o[0]);a<=Math.min(W-1,r[2]-o[0]);a++){
      const i=a+c*W;let y=r[5]
      if(y===null||y===undefined){let j=top;for(;j>=0;j--){const b=this.looks[v[i+j*W*D]];if(b&&(b.solid||b.shape==='low'||b.shape==='half'||b.shape==='fluid'))break}if(j<0)continue;y=o[1]+j}
      else if(y-o[1]>top)continue
      own[i]=n;high[i]=y+1.03
    }})
    const plain=z.k!=='level',same=(i,j)=>plain?own[j]>=0:own[j]===own[i],quad=(p,c,l=1)=>{A.room(4,6);for(const q of p)A.vertex(q[0],q[1],q[2],.5,.5,FLAT,1,c,0,c,l);A.quad()},each=f=>{for(let c=0;c<D;c++)for(let a=0;a<W;a++){const i=a+c*W;if(own[i]>=0)f(a,c,i,o[0]+a,o[2]+c,high[i],R[own[i]][4])}}
    const sunk=this.sunk(z),YES=[255,206,20],LATER=[255,226,110],EDGE=[255,196,0],BAD=[255,45,45]
    each((a,c,i,x,q,y,now)=>{
      if(now===2||sunk)return;const k=now?YES:LATER;quad([[x,y,q],[x,y,q+1],[x+1,y,q+1],[x+1,y,q]],k,.85)
      for(const [dx,dz] of DIRS){const n=a+dx,e=c+dz;if(n<0||e<0||n>=W||e>=D||own[n+e*W]>=0)continue // 바깥 가장자리에만 벽을 세웁니다. 화면 끝에서 잘린 데는 세우지 않습니다.
        const x0=x+(dx>0?1:0),z0=q+(dz>0?1:0),x1=dx?x0:x+1,z1=dz?z0:q+1;quad([[x0,y+.7,z0],[x0,y,z0],[x1,y,z1],[x1,y+.7,z1]],EDGE,.9)}
    })
    // 지을 집은 받은 지형보다 클 수 있어서, 바닥 전체를 한 장으로 칠합니다.
    if(z.b&&!sunk){const [x0,y0,z0,x1,,z1]=z.b,y=y0+.05;quad([[x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0]],YES,.85)}
    this.area.cut=A.ni
    if(z.b&&!sunk){ // 비워 둘 공간의 모서리 열두 줄
      const [x0,y0,z0,x1,y1,z1]=z.b,w=Math.max(.08,Math.hypot(x1-x0,z1-z0)/420),bar=(a,c)=>{const l=a.map((v,i)=>Math.min(v,c[i])-w),u=a.map((v,i)=>Math.max(v,c[i])+w),[a0,b0,c0]=l,[a1,b1,c1]=u
        quad([[a0,b1,c0],[a0,b1,c1],[a1,b1,c1],[a1,b1,c0]],EDGE);quad([[a0,b1,c1],[a0,b0,c1],[a1,b0,c1],[a1,b1,c1]],EDGE);quad([[a1,b1,c0],[a1,b0,c0],[a0,b0,c0],[a0,b1,c0]],EDGE);quad([[a1,b1,c1],[a1,b0,c1],[a1,b0,c0],[a1,b1,c0]],EDGE);quad([[a0,b1,c0],[a0,b0,c0],[a0,b0,c1],[a0,b1,c1]],EDGE)}
      for(const y of [y0,y1]){bar([x0,y,z0],[x1,y,z0]);bar([x0,y,z1],[x1,y,z1]);bar([x0,y,z0],[x0,y,z1]);bar([x1,y,z0],[x1,y,z1])}for(const x of [x0,x1])for(const c of [z0,z1])bar([x,y0,c],[x,y1,c])
    }
    if(!sunk)each((a,c,i,x,q,y)=>{for(const [dx,dz] of DIRS){const n=a+dx,e=c+dz;if(n<0||e<0||n>=W||e>=D||same(i,n+e*W))continue
      const w=.1,h=y+.015,x0=dx>0?x+1-w:x,x1=dx<0?x+w:x+1,z0=dz>0?q+1-w:q,z1=dz<0?q+w:q+1;quad([[x0,h,z0],[x0,h,z1],[x1,h,z1],[x1,h,z0]],EDGE)}})
    this.area.red=A.ni // 지을 자리와 겹치는 블록. 건물 모양에 가려도 보이게 맨 나중에 따로 그립니다.
    each((a,c,i,x,q,y,now)=>{if(now!==2)return;const u=x+1,w=q+1,l=y-1.03;quad([[x,y,q],[x,y,w],[u,y,w],[u,y,q]],BAD);for(const p of [[[x,y,q],[x,l,q],[x,l,w],[x,y,w]],[[u,y,q],[u,l,q],[u,l,w],[u,y,w]],[[x,y,q],[x,l,q],[u,l,q],[u,y,q]],[[x,y,w],[x,l,w],[u,l,w],[u,y,w]]])quad(p,BAD,.8)})
    this.upload(this.area,A,this.gl.STATIC_DRAW)
  }
  // 움직이는 것 -----------------------------------------------------------------
  // at은 봇이 이 소식을 만든 시각입니다. 없으면 받은 때로 봅니다.
  setLive(live,gap,at){
    const now=performance.now(),T=live.tr?.t||at||Date.now(),seen=new Set(['me']);this.clock.heard(T,now)
    let active=!!live.dig||!!live.tr?.a?.length
    const put=(key,pos,look,flags,info)=>{
      let p=this.people.get(key)
      if(!p)this.people.set(key,p={at:[...pos],track:new Track(),notes:[],acts:[],yaw:look[0],head:look[2],pitch:look[1],body:look[0],step:0,amount:0,pace:0,born:now,since:T,flags})
      const v=[...pos,...look],end=p.track.end?.v;if(end&&T>p.track.end.t&&Math.hypot(end[0]-v[0],end[1]-v[1],end[2]-v[2])<.02)for(let i=0;i<3;i++)v[i]=end[i] // 멈춰 있는데 반올림 때문에 떨리지 않게
      if(!end||v.some((n,i)=>i<3?Math.abs(n-end[i])>.015:Math.abs(n-end[i]-Math.round((n-end[i])/(2*Math.PI))*2*Math.PI)>.025)||p.flags!==flags)active=true
      p.last=[T,v];if(p.notes.at(-1)?.[1]!==flags)p.notes.push([T,flags]);p.gone=null
      return Object.assign(p,info)
    }
    const m=live.me;put('me',[m[0],m[1],m[2]],[m[3],m[4],m[3]],m[5]||0,{kind:'bot',name:this.botName||'빠다봇',dig:live.dig,effects:m[6]})
    for(const [id,kind,name,x,y,z,yaw,flags,head,pitch,look,gear,effects] of live.e||[]){const k=String(id);seen.add(k);put(k,[x,y,z],[yaw,pitch||0,head??yaw],flags||0,{kind,name,effects,look:look||'',gearKey:gear,gear:gear?gear.split(','):null})}
    // 지나온 자리를 먼저 넣고, 지금 자리를 끝에 붙입니다.
    const samples=untrail(live.tr)
    const scope=JSON.stringify([this.worldKey,this.botName,this.botRank,live.dim||this.dim,!!this.rewinding])
    const reset=!this.spot||this.routeScope!==scope
    if(reset){const all=this.caveRoutes||=new Map();this.caveRoute=all.get(scope)||new CaveRoute();all.delete(scope);all.set(scope,this.caveRoute);if(all.size>12)all.delete(all.keys().next().value);this.routeScope=scope} // 봇을 바꿨다 와도 본 굴이 남습니다.
    const rev=this.caveRoute.revision
    if(live.been)this.caveRoute.learn(live.been)
    this.caveRoute.record(live,T,samples)
    if(reset||rev!==this.caveRoute.revision)this.caveCell=''
    for(const [id,l] of samples){const p=this.people.get(id);if(p)for(const [t,v] of l)p.track.add(t,v)}
    for(const [dt,id,w] of live.tr?.a||[]){const p=this.people.get(id),t=live.tr.t+dt;if(p&&!p.acts.some(a=>a[1]===w&&Math.abs(a[0]-t)<30))p.acts.push([t,w])}
    for(const [k,p] of this.people)if(seen.has(k))p.track.add(...p.last);else p.gone??=T
    {const k=JSON.stringify(live.lid||[]);if(k!==this.lidKey){this.lidKey=k;this.lids=live.lid||[];this.wake(400)}}
    this.setZone(live.zone);this.path=live.path||[];if(Number.isFinite(live.day)){
      const day=((live.day%24000)+24000)%24000
      if(reset||this.replayTime||live.dim&&live.dim!==this.dim)this.sunrise=null
      else if(this.day>12000&&this.day<23100&&(day<1600||day>23200)&&((day-this.day+24000)%24000)>700){
        this.sunrise={from:this.day,at:now};this.wake(1650)
      }
      this.day=day;if(SIMPLE&&this.dim==='overworld'){const g=((live.day-(this.skyDrawn??-1e9))%24000+24000)%24000;if(g>=150){this.skyDrawn=live.day;this.wake(120)}}}if(live.dim&&live.dim!==this.dim){this.scanUntil=0;this.dim=live.dim}
    this.spot=[m[0],m[1],m[2]]
    if(m[5]&32&&this.land){
      const bed=bedPlace(this.spot,(x,y,z)=>this.blockAt(x,y,z,true))
      if(bed)this.spot=bed.at
    }
    const cell=[...this.spot.map(Math.floor),this.dim].join('/')
    if(this.land&&this.sourceLand&&this.caveCell!==cell){
      const first=!this.caveCell
      this.caveCell=cell
      if(this.land.cave||trailOnly(this.sourceLand,this.spot,this.dim))this.setLand(this.sourceLand)
      else if(first)this.observeLand(this.land)
    }
    if(this.land&&this.roof()!==this.cut)this.mesh()
    if(!SIMPLE||active||this.people.size!==seen.size)this.wake(Math.min(4500,gap||400)+this.clock.delay+400)
  }
  // 녹화본은 다음 장면을 미리 알 수 있어 위치와 동작만 먼저 보간합니다.
  previewMotion(live,T){
    for(const [id,list] of untrail(live.tr&&{...live.tr,t:T})){
      const p=this.people.get(id)
      if(p&&!p.gone)for(const [at,v] of list)p.track.add(at,v)
    }
    const m=live.me
    this.people.get('me')?.track.add(T,[...m.slice(0,5),m[3]])
    for(const [id,,,x,y,z,yaw,,head,pitch] of live.e||[]){
      const p=this.people.get(String(id));if(p&&!p.gone)p.track.add(T,[x,y,z,yaw,pitch||0,head??yaw])
    }
    for(const [dt,id,w] of live.tr?.a||[]){
      const p=this.people.get(String(id)),t=T+dt
      if(p&&!p.acts.some(a=>a[1]===w&&Math.abs(a[0]-t)<30))p.acts.push([t,w])
    }
  }
  // 재생 시각에 맞춰 한 사람(동물)의 자리와 걸음을 정합니다.
  walk(p,T,now,dt){
    p.track.trim(T-400)
    if(SIMPLE&&p.kind!=='bot'&&p.kind!=='player'){
      const v=p.track.at(T);if(!v)return
      const [x,y,z,yaw]=v
      p.at=[x,y,z];p.body=p.head=p.yaw=Math.round(yaw*8/Math.PI)*Math.PI/8;p.pitch=0
      while(p.notes.length>1&&p.notes[1][0]<=T)p.notes.shift()
      p.flags=p.notes[0]?.[1]||0;p.acts.length=0
      return
    }
    const v=p.track.smooth(T);if(!v)return
    const w=p.track.smooth(T-60),vx=(v[0]-w[0])/.06,vz=(v[2]-w[2])/.06,fast=Math.hypot(vx,vz),jump=fast>45
    p.at=[v[0],v[1],v[2]];p.yaw=v[3];p.pitch=v[4];p.head=v[5];p.pace=jump?0:fast;p.climb=jump?0:(v[1]-w[1])/.06
    while(p.notes.length>1&&p.notes[1][0]<=T)p.notes.shift();p.flags=p.notes[0]?.[1]||0
    while(p.acts.length&&T-p.acts[0][0]>700)p.acts.shift()
    const act=(k,ms)=>{for(let i=p.acts.length-1;i>=0;i--){const d=T-p.acts[i][0];if(p.acts[i][1]===k&&d>=0&&d<ms)return d/ms}return 0}
    p.hit=p.kind==='bot'&&p.dig?now/300%1:act('s',300);p.hurt=act('h',500)
    // 걸음의 크기와 빠르기는 게임과 같은 식입니다(한 틱에 간 거리의 네 배, 최대 1).
    p.amount+=(Math.min(1,p.pace/5)-p.amount)*(1-Math.pow(.6,dt*20));if(p.amount<.004)p.amount=0;p.step+=p.amount*20*dt
    // 몸은 가는 쪽으로 돌되 고개와 50도 넘게 벌어지지 않습니다. 뒷걸음이면 앞을 본 채로 갑니다.
    const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));let want=p.body
    if(p.kind==='animal'||p.kind==='mob4')want=p.yaw
    else if(p.pace>.35){want=Math.atan2(-vx,-vz);if(Math.abs(wrap(want-p.head))>1.66)want+=Math.PI}
    if(p.hit>0||p.flags&8)want=p.head
    p.body=turn(p.body,want,1-Math.exp(-dt*7));const off=wrap(p.head-p.body);if(Math.abs(off)>.87)p.body=turn(p.body,p.head-Math.sign(off)*.87,1-Math.exp(-dt*(p.pace>.35?14:9)))
    if(p.kind==='bot'||p.kind==='player'){
      sleepStep(p,now,(x,y,z)=>this.blockAt(x,y,z,true))
      if(p.bed&&p.rest!==(p.down?1:0))this.wake(180)
    }
    const lit=this.lit?this.lit(p.at[0],p.at[1]+.9,p.at[2]):[1,0],k=1-Math.exp(-dt*8);p.light=p.light?p.light.map((a,i)=>lerp(a,lit[i],k)):lit
  }
  say(key,text){this.bubbles.set(key,{text,until:performance.now()+5200});this.wake(5400)}
  wake(ms){this.busyUntil=Math.max(this.busyUntil,performance.now()+ms)}
  box(mat,x,y,z,w,h,d,c,light=1,glow=0){ // 몸을 이루는 상자 하나. 원점은 상자 가운데
    const M=this.m.moving
    for(const f of FACES){
      M.room(4,6)
      f.v.forEach((v,i)=>{const px=x+(v[0]-.5)*w,py=y+(v[1]-.5)*h,pz=z+(v[2]-.5)*d
        M.vertex(mat[0]*px+mat[4]*py+mat[8]*pz+mat[12],mat[1]*px+mat[5]*py+mat[9]*pz+mat[13],mat[2]*px+mat[6]*py+mat[10]*pz+mat[14],f.t[i][0],f.t[i][1],FLAT,light*lerp(f.l,1,.35),c,0,c,glow)})
      M.quad()
    }
  }
  // 게임과 같은 64×64 스킨. 점 하나를 작은 네모 하나로 그려 원본 그대로 보입니다.
  async wear(s){
    if(!s?.png||s.png===this.skinKey)return
    this.skinKey=s.png
    try{
      const img=await createImageBitmap(new Blob([Uint8Array.from(atob(s.png),c=>c.charCodeAt(0))],{type:'image/png'})),cv=document.createElement('canvas');cv.width=cv.height=64
      const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);this.pixels={d:g.getImageData(0,0,64,64).data,slim:!!s.slim};this.outfit='bot-'+s.png.length+s.png.slice(-60,-8);this.learn({id:this.outfit,png:s.png,slim:s.slim,w:64,h:64})
    }catch{this.skinKey=''}
  }
  // 봇이 보내 준 다른 사람의 스킨. 이 화면에만 두고 저장하지 않습니다.
  async learn(look){
    if(!look?.id)return;if(look.house)return look.wide?this.spread(look):this.shape(look);this.given.delete(look.id);this.given.set(look.id,look);if(this.given.size>40)this.given.delete(this.given.keys().next().value)
    await this.fig.wear(look);this.wake(300)
  }
  // 발밑 그림자. 둘레 칸마다 바닥 높이를 찾아 그 위에만 드리웁니다.
  shadow(p,r){
    if(SIMPLE)return
    const L=this.land,[x,y,z]=p.at;if(!L)return
    const [W,H,D]=L.s,cells=[]
    for(let i=Math.floor(x-r);i<=Math.floor(x+r);i++)for(let k=Math.floor(z-r);k<=Math.floor(z+r);k++){
      const a=i-L.o[0],c=k-L.o[2];if(a<0||c<0||a>=W||c>=D)continue
      for(let j=Math.floor(y+.2);j>y-2.2;j--){const b=j-L.o[1];if(b<0||b>=H)break;const q=this.looks[L.v[a+c*W+b*W*D]];if(!q||q.shape==='cross'||q.shape==='rows'||q.shape==='plate'||q.water)continue
        const top=j+(q.solid?1:BOX[q.shape]?.[4]??1);if(top>y+.25)continue
        cells.push([Math.max(x-r,i),Math.max(z-r,k),Math.min(x+r,i+1),Math.min(z+r,k+1),top,Math.max(0,1-(y-top)/2)*.5*(p.light?.[0]??1)]);break}
    }
    if(cells.length)this.fig.spot(x,z,r,cells)
  }
  isMob(p){return p.kind!=='bot'&&p.kind!=='player'&&p.kind!=='item'}
  // 나중에 새로 생긴 몹처럼 모형이 없는 이름은 비슷한 것으로 보여 줍니다.
  breed(p){return known(p.name)?p.name:{foe:'zombie',npc:'villager'}[p.kind]||'sheep'}
  // 이 사람에게 입힐 모형. 스킨을 아직 못 받았으면 새로 그린 기본 옷을 입힙니다.
  model(p){
    if(this.isMob(p))return this.fig.man(this.breed(p))
    const l=this.fig.looks.get(p.kind==='bot'?this.outfit:p.look);return l?.ready?l:this.fig.guest(p.kind==='bot'?0:hue(p.name||''))
  }
  // 몹의 기본 자세를 한 번 만든 뒤 위치만 바꿉니다. 방향·장비·모델이 바뀌면 다시 만듭니다.
  stillMob(p,now){
    const fig=this.fig,[x,y,z]=p.at,old=p.still
    if(old&&old.fig===fig&&old.body===p.body&&old.flags===p.flags&&old.gear===p.gearKey&&old.name===p.name){
      if(x!==old.x||y!==old.y||z!==old.z){
        for(const {bones,offset} of old.buffers)for(let i=12,j=0;i<bones.length;i+=16){
          bones[i]=x+offset[j++];bones[i+1]=y+offset[j++];bones[i+2]=z+offset[j++]
        }
        old.x=x;old.y=y;old.z=z
      }
      fig.cast.push(...old.parts);return
    }
    const start=fig.cast.length
    this.person(p,now)
    // 든 장비는 캐릭터 이외의 도형에도 그리므로 캐시하지 않습니다.
    if(p.gear?.[0]||p.gear?.[1]||fig.cast.length===start){p.still=null;return}
    const parts=fig.cast.slice(start),buffers=[...new Set(parts.map(c=>c.bones))].map(bones=>{
      // 원점에서의 거리만 기억해 먼 좌표에서도 작은 움직임의 반올림 오차가 누적되지 않게 합니다.
      const offset=new Float32Array(3*bones.length/16)
      for(let i=12,j=0;i<bones.length;i+=16){offset[j++]=bones[i]-x;offset[j++]=bones[i+1]-y;offset[j++]=bones[i+2]-z}
      return {bones,offset}
    })
    p.still={fig,body:p.body,flags:p.flags,gear:p.gearKey,name:p.name,parts,buffers,x,y,z}
  }
  person(p,now){
    const [x,y,z]=p.at,sneak=p.flags&1,style={lit:p.light||[1,0],hurt:p.hurt>0?1:0},age=SIMPLE?0:(now-p.born)/50
    const baby=p.flags&128?.5:1,mob=this.isMob(p),it=mob&&this.fig.beast(this.breed(p))
    if(it){const k=(it.scale||1)/16*baby;p.top=it.top*k;this.shadow(p,Math.max(.2,Math.min(2.6,it.wide*k*1.05)));this.fig.animal(chain(move(x,y,z),rotY(p.body),size(k)),it,{step:0,amount:0,age:0,head:clamp(Math.atan2(Math.sin(p.head-p.body),Math.cos(p.head-p.body)),-1.2,1.2),pitch:p.pitch,flags:p.flags},style);return}
    const who=p.kind==='item'?null:this.model(p)
    if(who&&p.bed){
      const k=p.rest,U=.9375/16,angle=Math.PI*.5*k,hip=12*U,dy=hip*Math.cos(angle)+.165*Math.sin(angle)
      const W=chain(move(x,y+dy,z),rotY(p.bed.yaw),move(0,0,-4*U*Math.sin(angle)),rotX(angle),size(U),move(0,-12,0))
      const worn=p.kind==='bot'?[null,null,...[0,1,2,3].map(i=>this.gear?.[i]?.name)]:p.gear
      this.fig.human(W,who,{step:0,amount:0,age:0,head:0,pitch:0,flags:32,rest:k},this.armor&&worn?[null,null,...worn.slice(2)]:[],style)
      return
    }
    if(who){
      const U=(mob?who.scale||1:.9375)/16*baby,head=Math.atan2(Math.sin(p.head-p.body),Math.cos(p.head-p.body)),flat=p.flags&12&&!(p.flags&16)
      if(mob&&who.top)p.top=who.top*U
      this.shadow(p,mob&&who.wide?Math.max(.25,who.wide*U*.8):.5)
      p.lie=lerp(p.lie||0,flat?1:0,.18);let W=chain(move(x,y-(sneak&&!flat?.125:0),z),rotY(p.body))
      if(p.lie>.01)W=chain(W,move(0,p.flags&8?.3*p.lie:.4*p.lie,0),rotX((-Math.PI/2+p.pitch)*p.lie),move(0,-.95*p.lie,0))
      const bot=p.kind==='bot',worn=bot?this.gear:null,held=bot?this.held:p.gear?.[0],gear=bot?[held,worn?.[4]?.name,...[0,1,2,3].map(i=>worn?.[i]?.name)]:p.gear
      const q=this.fig.human(chain(W,size(U)),who,{step:mob?0:p.step,amount:mob?0:p.amount,age:mob?0:age,head,pitch:p.pitch,flags:p.flags,hit:mob?0:p.hit,fall:Math.max(0,-(p.climb||0)*.06),reach:p.kind==='foe'&&/zombie(?!_pigman)|husk|drowned/.test(p.name)},this.armor||mob?gear:shed(gear),style)
      const grip=(m,name,side)=>{if(!name)return;const a=chain(m,size((who.kind==='fairy'?.6:1)/U));if(name==='shield')this.fig.shield(chain(m,move(side*(who.arm-2.6),-7,0),side>0?rotY(Math.PI):move(0,0,0)),style);else this.carry(a,.0586,name)}
      grip(q.right,gear?.[0],1);grip(q.left,gear?.[1],-1);return
    }
    // 떨어진 물건
    const hover=SIMPLE?move(x,y+.35,z):mul(move(x,y+.35+Math.sin(now/500+p.born)*.1,z),rotY((now/1000+p.born/700)%(Math.PI*2)))
    if(isBlock(p.name)&&this.cube(hover,p.name,.25))return
    if(this.sprite(hover,p.name,.5))return
    const c=look(p.name)?.c1||[220,220,220];this.box(hover,0,0,0,.22,.22,.22,c);return
  }
  // 1인칭에서 보이는 손과 든 물건. 물건을 들면 물건만, 맨손이면 팔이 보입니다. 자리와 각도는 게임의 오른손 구도를 따르고, 좁은 화면에서는 안쪽으로 모읍니다.
  hand(m,me,now){
    const q=.72*m.w/m.h/m.fl,low=Math.min(.42,this.insets.b/m.h*1.1),x=Math.min(.42,q*.5),k=clamp(x/.42,.5,1)*.84,walk=me.amount,rad=Math.PI/180
    const p=this.replayTime?me.hit||0:me.dig?now/300%1:0,far=Math.sin(Math.sqrt(p)*Math.PI),near=Math.sin(p*p*Math.PI),cam=new Float32Array([...m.Rt,0,...m.Up,0,...m.dir,0,...m.eye,1])
    const at=chain(cam,move(x+Math.sin(me.step*.6662)*walk*.02-far*.22*k,-.5+(m.w<m.h?low*.72:0)-Math.abs(Math.cos(me.step*.6662))*walk*.02+Math.sin(Math.sqrt(p)*Math.PI*2)*.12,-.72-Math.sin(p*Math.PI)*.2),size(k))
    if(this.held){
      const dir=chain(at,rotY((45-near*20)*rad),rotZ(-far*20*rad),rotX(-far*80*rad),rotY(-45*rad))
      if(isBlock(this.held)&&this.cube(chain(dir,rotY(45*rad)),this.held,.4))return
      if(this.sprite(chain(dir,move(.07,.2,.07),rotY(-90*rad),rotZ(25*rad)),this.held,.68))return
      return this.hold(chain(dir,move(0,.1,.1),rotX(.9)),this.held,.0586*.72)
    }
    const arm=chain(at,move(.08,-.08,0),rotY((45+far*40)*rad),rotZ(-near*20*rad),move(-1,3.6,3.5),rotZ(120*rad),rotX(200*rad),rotY(-135*rad),move(5.6-5/16,2/16,0),rotZ(.1+Math.PI),move(1/16,0,0),size(1/16/.0586)),U=.0586
    const who=this.model(me),bones=new Float32Array(16*12);bones.set(chain(arm,size(U),move(-who.arm,-22,0)),16*3) // 다른 관절은 한 점으로 모아 숨기고 오른팔만 보입니다.
    this.fig.put(who.model,who.tex,bones,{lit:me.light||[1,0]})
  }
  // 3인칭에서 오른손에 든 것. q는 어깨를 원점으로 한 팔입니다.
  carry(q,U,n=this.held){
    const rad=Math.PI/180;if(!n)return
    const palm=chain(q,rotZ(Math.PI),size(U*16),rotX(-90*rad),rotY(Math.PI),move(0,2/16,-10/16))
    if(isBlock(n)&&this.cube(chain(palm,move(0,2.5/16,0),rotX(75*rad),rotY(45*rad)),n,.375))return
    if(this.sprite(chain(palm,move(0,4/16,.5/16),rotY(-90*rad),rotZ(55*rad)),n,.85))return
    this.hold(chain(q,move(0,-9*U,0),rotX(.45),move(0,10*U,0)),n,U)
  }
  // 무늬를 입힌 작은 블록. mat의 원점이 블록 가운데입니다.
  cube(mat,name,size,light=1){
    const A=this.skinOf(name),M=this.m.moving;if(!A)return false
    FACES.forEach((f,i)=>{const [lay,k1,k2,rot]=A[i];M.room(4,6)
      f.v.forEach((v,j)=>{const px=(v[0]-.5)*size,py=(v[1]-.5)*size,pz=(v[2]-.5)*size,[tu,tv]=spin(f.t[j][0],f.t[j][1],rot)
        M.vertex(mat[0]*px+mat[4]*py+mat[8]*pz+mat[12],mat[1]*px+mat[5]*py+mat[9]*pz+mat[13],mat[2]*px+mat[6]*py+mat[10]*pz+mat[14],tu,tv,lay,light*f.l,k1,0,k2,0)})
      M.quad()})
    return true
  }
  // 아이템 그림을 한 점 두께의 입체로. 원점이 그림 가운데이고 size는 그림의 큰 쪽 길이입니다.
  sprite(mat,name,size,light=1){
    const px=stamp(name);if(!px)return false
    const M=this.m.moving,u=size/Math.max(px.w,px.h)
    const cache=this.spriteFaces??=new WeakMap()
    let faces=cache.get(px)
    if(!faces){
      faces=[]
      const on=new Set(px.dots.map(([x,y])=>x+','+y))
      for(const [i,j,c] of px.dots)for(const f of FACES){
        if(!f.n[2]&&on.has((i+f.n[0])+','+(j-f.n[1])))continue
        faces.push({c,shade:f.n[2]?1:f.l,points:f.v.map(v=>[i+v[0]-px.w/2,px.h/2-j-1+v[1],v[2]-.5])})
      }
      cache.set(px,faces)
    }
    for(const face of faces){
      const c=face.c
      M.room(4,6)
      for(const v of face.points){
        const x=v[0]*u,y=v[1]*u,z=v[2]*u
        M.vertex(mat[0]*x+mat[4]*y+mat[8]*z+mat[12],mat[1]*x+mat[5]*y+mat[9]*z+mat[13],mat[2]*x+mat[6]*y+mat[10]*z+mat[14],.5,.5,FLAT,light*face.shade,c,0,c,0)
      }
      M.quad()
    }
    return true
  }
  // 손에 든 것
  hold(q,name,U){
    if(!name)return
    const t=name.match(/_(pickaxe|axe|shovel|hoe|sword)$/)?.[1],y=-10*U,mat=hex({wooden:0x9a7440,golden:0xf2d24a,stone:0x9a9a9a,iron:0xe0e0e0,diamond:0x5de0d8,netherite:0x4a4448,copper:0xd07a50}[name.split('_')[0]]||0xb9c4cc),wood=hex(0x7a5530)
    if(!t){const l=look(name.replace(/_(seeds|item)$/,'')),c=l?.top||l?.c1||[190,170,140];this.box(q,0,y,-3*U,4*U,4*U,4*U,c);return}
    if(t==='sword'){this.box(q,0,y,-1.5*U,U,U,3*U,wood);this.box(q,0,y,-3.4*U,U*1.1,3.4*U,U,mat.map(v=>v*.7));this.box(q,0,y,-9*U,U*.8,2*U,10*U,mat);return}
    this.box(q,0,y,-4.5*U,U,U,12*U,wood)
    if(t==='pickaxe'){this.box(q,0,y,-10*U,U*1.2,6*U,1.8*U,mat);for(const e of [-1,1])this.box(q,0,y+e*3.6*U,-8.9*U,U*1.2,2*U,1.8*U,mat)}
    if(t==='axe')this.box(q,0,y-1.6*U,-9*U,U*1.2,4*U,4*U,mat)
    if(t==='shovel')this.box(q,0,y,-11.4*U,U*1.2,2.6*U,3.4*U,mat)
    if(t==='hoe')this.box(q,0,y-1.2*U,-10*U,U*1.2,3.6*U,1.6*U,mat)
  }
  // 그리기 ---------------------------------------------------------------------
  mood(day=this.day){
    if(this.land?.cave)return {fog:[.13,.15,.19],sun:[.75,.77,.82]}
    if(SIMPLE){
      if(this.dim==='nether')return {fog:[.2,.07,.06],sun:[.78,.62,.56]}
      if(this.dim==='end')return {fog:[.08,.07,.12],sun:[.78,.74,.86]}
      if(this.cut!==null)return {fog:[.12,.14,.18],sun:[.66,.68,.72]}
      return daySky(day)
    }
    const t=((day%24000)+24000)%24000,s=Math.max(0,Math.min(1,.5+1.35*Math.cos((t-6000)/24000*Math.PI*2)+.35)),dusk=Math.max(0,1-Math.abs(s-.5)*2.4)
    const night=1-s
    if(this.dim==='nether')return {fog:[.2,.07,.06],sun:[.78,.62,.56]}
    if(this.dim==='end')return {fog:[.08,.07,.12],sun:[.78,.74,.86]}
    if(this.cut!==null)return {fog:[.055,.06,.075],sun:[.3,.32,.38]}
    const m=(a,b)=>a.map((v,i)=>lerp(v,b[i],s))
    const fog=m([.045,.055,.1],[.74,.85,1]).map((v,i)=>lerp(v,[.86,.55,.4][i],dusk*.55))
    return {fog,night,top:m([.012,.016,.045],[.47,.65,1]),sun:m([.3,.36,.56],[1,1,.98]).map((v,i)=>lerp(v,[1,.82,.68][i],dusk*.5))}
  }
  matrix(){
    const c=this.cam,f=this.focus,w=this.canvas.clientWidth||1,h=this.canvas.clientHeight||1,near=this.mode==='top'?clamp(c.dist*.012,.12,28):.08,r=this.extra.size?this.around:null,far=Math.max(260,c.dist*1.7+60,r?c.dist+Math.hypot(Math.max(f[0]-r[0],r[3]-f[0]),Math.max(f[2]-r[2],r[5]-f[2]))+40:0),top=this.mode==='top',fl=1/Math.tan(top?.37:.6),tall=top?1:this.eye??1.62
    const cp=Math.cos(c.pitch),dir=[Math.sin(c.yaw)*cp,Math.sin(c.pitch),Math.cos(c.yaw)*cp]
    // 3인칭은 벽에 닿아도 고른 거리를 유지한다. 가리는 부분은 봇 주변에서만 걷는다.
    const distance=this.mode==='first'?0:c.dist,eye=[f[0]+dir[0]*distance,f[1]+tall+dir[1]*distance,f[2]+dir[2]*distance]
    const Rt=[Math.cos(c.yaw),0,-Math.sin(c.yaw)],Up=[-Math.sin(c.yaw)*Math.sin(c.pitch),cp,-Math.cos(c.yaw)*Math.sin(c.pitch)],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
    const V=new Float32Array([Rt[0],Up[0],dir[0],0,Rt[1],Up[1],dir[1],0,Rt[2],Up[2],dir[2],0,-dot(Rt,eye),-dot(Up,eye),-dot(dir,eye),1])
    const i=this.insets,first=this.mode==='first',ox=first?0:(i.l-i.r)/w
    const mobileSite=top&&this.zone?.k==='house'&&w<600&&h>w,oy=first?0:(i.b-i.t)/h-(mobileSite?.24:0) // 패널에 가리지 않는 곳의 한가운데에 봇을 둡니다. 1인칭은 화면 한가운데가 시선입니다.
    const P=new Float32Array([fl*h/w,0,0,0,0,fl,0,0,-ox,-oy,-(far+near)/(far-near),-1,0,0,-2*far*near/(far-near),0])
    return {vp:mul(P,V),eye,Rt,Up,dir,fl,w,h,ox,oy}
  }
  // 봇의 몸을 향하는 선분이 실제로 지나는 블록만 모은다. 두꺼운 벽도 끝까지 검사한다.
  sightLens(m,bot,layers){
    if(!bot?.at||this.mode==='first'||!layers.length||bot.gone!=null)return null
    const [x,y,z]=bot.at,height=bot.flags&32?.48:bot.flags&12&&!(bot.flags&16)?.65:bot.flags&1?1.55:1.83
    const center=this.project(m,x,y+height*.5,z)
    if(center.w<=0||center.x<0||center.y<0||center.x>m.w||center.y>m.h)return null
    const cells=new Map(),affected=new Set(),owners=new Map()
    const hits=(h,offset)=>{
      const from=[x+offset*m.Rt[0],y+h,z+offset*m.Rt[2]],dir=m.eye.map((v,i)=>v-from[i])
      for(let layer=0;layer<layers.length;layer++){
        const {land:L,mine}=layers[layer],[X,Y,Z]=L.o,[W,,D]=L.s
        traceLand(from,dir,L.o,L.s,1,([a,b,c])=>{
          if(b+1<=y+.035||mine&&this.cut!=null&&b-Y>this.cut)return
          const k=L.v[a-X+(c-Z)*W+(b-Y)*W*D]
          if(!k)return
          const block=mine?this.looks[k]:look(L.p[k])
          if(!block?.solid&&!block?.leaf&&!isChest(L.p[k]))return
          const key=a+','+b+','+c
          if(!cells.has(key)&&cells.size<64){
            cells.set(key,[a,b,c])
            owners.set(key,L)
          }
          affected.add(layer)
        })
      }
    }
    for(const h of [.5,.91,.1,.72,.3])for(const dx of [0,-.29,.29])hits(height*h,dx)
    if(!cells.size)return null
    const unit=m.fl*m.h/(2*center.w),r=Math.max(24,unit*1.55),outer=r*1.7
    const inside=cells.has(m.eye.map(Math.floor).join(','))
    // 원 안은 전부 비운다. 몸에 닿은 벽이나 천장의 같은 면을 따라 바깥 띠만 더 찾는다.
    // 끊어진 벽, 바닥, 안쪽의 다른 지형까지 열리지 않게 면 방향과 연결 여부를 유지한다.
    const surface=new Map(),queue=[]
    for(const [key,pos] of cells)surface.set(key,[...pos,7])
    for(const [key,pos] of cells){
      const L=owners.get(key),[X,Y,Z]=L.o,[W,H,D]=L.s
      const solid=(a,b,c)=>{
        const i=a-X,j=b-Y,k=c-Z
        if(i<0||i>=W||j<0||j>=H||k<0||k>=D||L===this.land&&this.cut!=null&&j>this.cut)return false
        const id=L.v[i+k*W+j*W*D]
        if(!id)return false
        const shape=L===this.land?this.looks[id]:look(L.p[id])
        return shape?.solid||shape?.leaf
      }
      if(!solid(...pos))continue
      for(let axis=0;axis<3;axis++){
        if(axis===1&&pos[1]<=y+.035)continue
        if(!inside&&Math.abs(m.eye[axis]-pos[axis]-.5)<=.5)continue
        const sign=(m.eye[axis]>pos[axis]+.5?1:-1)*(inside?-1:1)
        const front=pos.slice();front[axis]+=sign
        if(!solid(...front))queue.push({pos,axis,sign,solid})
      }
    }
    for(let i=0;i<queue.length&&surface.size<64;i++){
      const {pos,axis,sign,solid}=queue[i],bit=1<<axis
      for(let t=0;t<3;t++)if(t!==axis)for(const step of [-1,1]){
        const next=pos.slice();next[t]+=step
        const key=next.join(','),prev=surface.get(key)
        if(surface.size>=64||(prev&&(prev[3]&bit))||next[1]+1<=y+.035||!solid(...next))continue
        const front=next.slice();front[axis]+=sign
        if(solid(...front))continue
        const q=this.project(m,next[0]+.5,next[1]+.5,next[2]+.5)
        if(q.w>0&&Math.hypot(q.x-center.x,q.y-center.y)>outer+m.fl*m.h/(2*q.w))continue
        if(prev)prev[3]|=bit
        else {surface.set(key,[...next,bit]);owners.set(key,owners.get(pos.join(',')))}
        queue.push({pos:next,axis,sign,solid})
      }
    }
    const data=Array.from(surface.values()).flat()
    return {x:center.x,y:center.y,r,outer,floor:y+.035,depth:center.w+Math.abs(m.dir[1])*height*.5+.04,cells,surface,affected,data,inside,owners}
  }
  // 벽이 불투명할 때 지형 메시에서 생략한 바로 아래 바닥의 윗면만 보충한다.
  lensFloor(lens,M){
    for(const [key,[x,y,z]] of lens.surface){
      if(y!==Math.floor(lens.floor))continue
      const L=lens.owners.get(key),[X,Y,Z]=L.o,[W,,D]=L.s
      if(y<=Y)continue
      const i=x-X+(z-Z)*W+(y-Y)*W*D,below=L.v[i-W*D]
      if(!below||!look(L.p[below])?.solid||!look(L.p[L.v[i]])?.solid)continue
      const tile=this.skinOf(L.p[below])?.[0]
      if(!tile)continue
      const [layer,k1,k2,rot]=tile
      M.room(4,6)
      for(const [u,,v] of FACES[0].v)M.vertex(x+u,y,z+v,...spin(u,v,rot),layer,.78,k1,0,k2,0)
      M.quad()
    }
  }
  // 시점 고르기: back 뒤에서, first 봇의 눈, top 위에서
  show(mode){
    this.group=false;this.formation=null;this.mapAt=null;this.mapTool='';this.cancelGesture?.();this.endDraft();this.chose=!!this.whole;const was=this.mode;this.mode=mode;this.canvas.dataset.view=mode;this.touched=-1e9;const me=this.people.get('me');this.set=!!me
    if(mode==='top')Object.assign(this.goal,{yaw:.72,pitch:.8,dist:this.near||30})
    else{Object.assign(this.goal,{pitch:.3,dist:this.canvas.clientHeight>this.canvas.clientWidth?6.4:4.8,yaw:me?.body??0});Object.assign(this.cam,{yaw:this.goal.yaw,pitch:.3,dist:this.goal.dist})}
    if(was!==mode&&this.land?.cave&&this.sourceLand)this.setLand(this.sourceLand)
    if(was!==mode&&this.land&&this.roof()!==this.cut)this.mesh()
    this.wake(900)
  }
  project(m,x,y,z){const v=m.vp,cw=v[3]*x+v[7]*y+v[11]*z+v[15];return {x:((v[0]*x+v[4]*y+v[8]*z+v[12])/cw*.5+.5)*m.w,y:(.5-(v[1]*x+v[5]*y+v[9]*z+v[13])/cw*.5)*m.h,d:(v[2]*x+v[6]*y+v[10]*z+v[14])/cw*.5+.5,w:cw}}
  frame(now){
    const elapsed=(now-this.last)/1000,dt=Math.min(.1,elapsed)
    this.last=now
    const gl=this.gl,cv=this.canvas,dpr=this.budget?.scale(cv.clientWidth,cv.clientHeight,devicePixelRatio)??1,w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr)
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
    if(!w||!h)return
    const T=this.replayTime?this.replayTime(now):this.clock.step(now,SIMPLE?Math.min(.3,elapsed):dt)
    if(T!==null)for(const [k,p] of this.people){
      if(p.gone&&T>=p.gone){this.people.delete(k);this.labels.get(k)?.remove();this.labels.delete(k);continue}
      this.walk(p,T,this.replayTime?T:now,this.replayTime?Math.min(.15,dt*this.replaySpeed()):dt)
    }
    if(this.clock.waiting&&!SIMPLE)this.wake(120)
    this.frameGroup(dt)
    if(this.mini){const hidden=!this.group||!this.cards.size;if(this.mini.hidden!==hidden)this.mini.hidden=hidden}
    const me=this.people.get('me'),aim=this.mode==='top'?(this.mapAt||this.whole?.at||me?.at):me?.at
    const leap=!!aim&&!(this.focus&&Math.hypot(...aim.map((v,i)=>v-this.focus[i]))<14)
    if(aim&&this.formation&&this.focus)this.focus=this.focus.map((v,i)=>lerp(v,aim[i],1-Math.exp(-dt*(i===1?3.2:4.8))))
    else if(aim)this.focus=this.focus&&Math.hypot(...aim.map((v,i)=>v-this.focus[i]))<14?this.focus.map((v,i)=>lerp(v,aim[i],1-Math.exp(-dt*(this.mode==='first'?60:i===1?9:22)))):[...aim]
    const c=this.cam,g=this.goal,k=1-Math.exp(-dt*12)
    if(me&&this.mode!=='top'){
      // 뒤에서 보는 3인칭은 방향을 고정합니다. 봇이 어디를 보든 내가 돌려 둔 쪽 그대로이고, 끌어서 돌리거나 “시점 처음으로”를 눌러야 바뀝니다(빠다씨 지시, 2026-12-26).
      this.eye=lerp(me.flags&1?1.4:1.62,.38,me.rest||0);if(this.mode==='first')g.yaw=me.bed?.yaw??me.head;else if(!this.set){this.set=true;g.yaw=c.yaw=me.body}
      if(this.mode==='first'){
        if(leap)Object.assign(this,{sway:0,nod:0}),c.yaw=g.yaw,c.pitch=-me.pitch // 처음 보거나 멀리 옮겨졌으면 바로 맞춥니다.
        ;[c.yaw,this.sway]=ease(c.yaw,g.yaw,this.sway||0,dt);[c.pitch,this.nod]=ease(c.pitch,clamp(me.bed?-.48*me.rest:-me.pitch,-1.25,1.25),this.nod||0,dt,{slack:.1,tau:.45,top:1.1})
        g.pitch=c.pitch;if(Math.abs(this.sway)+Math.abs(this.nod)>.01)this.wake(200)
      }
      else c.yaw=turn(c.yaw,g.yaw,now-this.touched<400?1:1-Math.exp(-dt*12))
      if(me.pace>.1||Math.abs(Math.sin((c.yaw-g.yaw)/2))>.004)this.wake(200)
    }else c.yaw+=(g.yaw-c.yaw)*k
    // 화면을 90도 넘게 돌리면 땅 위 구역 이름을 보는 쪽으로 다시 세웁니다.
    if(this.planTurn!==undefined&&this.land&&this.shown?.k==='plan'&&this.shown.g?.length>1&&now-(this.turnAt||0)>300){const q=this.quarter();if(q!==this.planTurn&&Math.abs(Math.atan2(Math.sin(g.yaw-this.planTurn*Math.PI/2),Math.cos(g.yaw-this.planTurn*Math.PI/2)))>.9){this.turnAt=now;this.paintZone()}}
    c.pitch+=(g.pitch-c.pitch)*k;c.dist+=(g.dist-c.dist)*(this.formation?1-Math.exp(-dt*(g.dist>c.dist?4.6:2.5)):k)
    if(this.spin){g.yaw+=dt*this.spin;this.wake(200)}
    const timeOfDay=skyTime(this,now),mood=this.mood(timeOfDay);gl.viewport(0,0,w,h);gl.clearColor(...mood.fog,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    if(!this.focus)return
    const m=this.view=this.matrix(),M=this.m.moving,f=this.focus;M.clear()
    const inside=this.mode==='first'
    for(const p of this.people.values()){
      if(p===me&&inside){if(!me.bed)this.shadow(p,.5);continue}
      if(p.kind!=='item'&&p!==me&&Math.hypot(p.at[0]-m.eye[0],p.at[2]-m.eye[2])<.75&&m.eye[1]>p.at[1]-.3&&m.eye[1]<p.at[1]+2.7)continue // 눈앞을 통째로 가리는 사람은 그리지 않습니다.
      if(!inView(m,p)||!this.inPassage(p))continue
      if(SIMPLE&&this.isMob(p))this.stillMob(p,now)
      else this.person(p,now)
    }
    const fxTime=0 // 신호기, 포탈, 물, 구름은 움직이지 않습니다. 몹도 팔다리는 두고 자리와 보는 쪽만 바뀝니다(빠다씨, 2026-12-29 01:09: “비콘이나 지옥문 애니메이션은 없애도 되고”). 되돌리지 마세요.
    this.drawReplay?.(T)
    this.marks(now)
    if(!SIMPLE)for(const p of this.people.values())if(p.kind==='item'&&inView(m,p))this.shadow(p,.18)
    if(mood.top){
      const q=this.su,open=this.dim==='overworld'&&this.cut===null&&!this.group;gl.useProgram(this.skyProg);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.bindVertexArray(this.blank)
      gl.uniform3fv(q.fog,mood.fog);gl.uniform3fv(q.top,mood.top);gl.uniform3fv(q.rt,m.Rt);gl.uniform3fv(q.up,m.Up);gl.uniform3fv(q.dir,m.dir);gl.uniform4f(q.lens,m.fl,m.w/m.h,m.ox,m.oy);gl.uniform3fv(q.eye,m.eye)
      {gl.uniform1f(q.ang,timeOfDay/24000*Math.PI*2);gl.uniform1f(q.night,mood.night||0);gl.uniform1f(q.time,fxTime);gl.uniform1f(q.open,open?1:0)}gl.drawArrays(gl.TRIANGLES,0,3)
    }
    gl.useProgram(this.prog);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,this.tex)
    this.tend(now);this.work(4);gl.useProgram(this.prog);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,this.tex)
    const u=this.u,lay=this.layers,clip=n=>gl.uniform1i(u.boxes,n?lay.length:0)
    gl.uniform1i(u.tex,0);gl.uniform1i(u.mask,1);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.mask);gl.activeTexture(gl.TEXTURE0);gl.uniformMatrix4fv(u.vp,false,m.vp);gl.uniform1f(u.time,fxTime);gl.uniform3fv(u.fog,mood.fog);gl.uniform3fv(u.sun,mood.sun)
    const team=!!(this.memory&&this.cut===null&&!this.land?.cave)
    gl.uniform1i(u.team,team?1:0)
    if(lay.length){gl.uniform4fv(u.box,lay.flatMap(({land:{o,s}})=>[o[0]+.001,o[2]+.001,o[0]+s[0]-.001,o[2]+s[2]-.001]));gl.uniform2fv(u.levels,lay.flatMap(({land:{o,s},far})=>far?[-1e6,1e6]:[o[1],o[1]+s[1]]));gl.uniform1iv(u.slot,lay.map(p=>p.slot))}clip(true);gl.uniform1i(u.over,0);gl.uniform4f(u.rim,f[0],f[2],13.5,18.5);gl.uniform3fv(u.me,f);const terrainLight=SIMPLE?(mood.night||0)*.4:this.cut!==null||this.mode!=='top'&&this.under()?1:this.dim==='overworld'?Math.max(0,.62-mood.sun[1]*.7):.5;gl.uniform1f(u.lamp,terrainLight)
    gl.uniform1f(u.wave,0);gl.uniform1f(u.alpha,1)
    // 가까운 땅과 먼 표면이 겹친 자리에서 두 면이 번갈아 보이지 않도록 깊이 순서를 고정한다.
    const lens=this.lens=this.sightLens(m,me,lay)
    if(lens)this.lensFloor(lens,M)
    this.upload(this.moving,M,gl.DYNAMIC_DRAW)
    if(lens){
      gl.uniform4f(u.lens,lens.x*w/m.w,(m.h-lens.y)*h/m.h,lens.r*h/m.h,lens.depth)
      gl.uniform1f(u.lensFloor,lens.floor)
      gl.uniform1f(u.lensOuter,lens.outer*h/m.h)
      gl.uniform4fv(u.blockers,lens.data)
      gl.uniform1i(u.lensCount,lens.surface.size)
    }
    if(lens?.inside)gl.disable(gl.CULL_FACE)
    else gl.enable(gl.CULL_FACE)
    const drawSolid=(p,i)=>{
      gl.polygonOffset(0,i*3);gl.uniform1i(u.over,i)
      for(const o of p.solid.parts?p.solid.parts.values():[p.solid])if(o.n){
        gl.bindVertexArray(o.vao);gl.drawElements(gl.TRIANGLES,o.n,gl.UNSIGNED_INT,0)
      }
    }
    gl.enable(gl.POLYGON_OFFSET_FILL)
    lay.forEach(drawSolid);gl.uniform1i(u.over,0)
    if(team){gl.polygonOffset(0,MOST*3);this.memory.draw(this,lay);gl.polygonOffset(0,MOST*5);this.saved?.draw(this,lay)}
    gl.disable(gl.POLYGON_OFFSET_FILL)
    if(lens){gl.uniform1i(u.lensCount,0);gl.enable(gl.CULL_FACE)}
    gl.uniform1i(u.team,0)
    gl.uniform1f(u.lamp,SIMPLE?0:this.cut!==null?1:.35);if(this.moving.n){gl.bindVertexArray(this.moving.vao);gl.drawElements(gl.TRIANGLES,this.moving.n,gl.UNSIGNED_INT,0)}
    const env={vp:m.vp,fog:mood.fog,sun:mood.sun,me:f,rim:lay.length?[f[0],f[2],1e5,1.1e5]:[f[0],f[2],13.5,18.5],lamp:SIMPLE?0:this.cut!==null?1:.35};this.fig.render(env);gl.useProgram(this.prog);gl.enable(gl.CULL_FACE);gl.bindTexture(gl.TEXTURE_2D_ARRAY,this.tex)
    // 캐릭터 스킨이 차지했던 텍스처 단위에 지형 범위 마스크를 되돌린다.
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.mask);gl.activeTexture(gl.TEXTURE0)
    if(lens){
      // 봇을 먼저 그린 다음 원 바깥의 가리는 면만 원래의 질감과 조명으로 알파 합성한다.
      const r=Math.ceil(lens.outer*h/m.h)+1
      gl.enable(gl.SCISSOR_TEST)
      gl.scissor(Math.floor(lens.x*w/m.w)-r,Math.floor((m.h-lens.y)*h/m.h)-r,2*r+1,2*r+1)
      if(lens.inside)gl.disable(gl.CULL_FACE)
      gl.uniform1i(u.team,team?1:0);gl.uniform1i(u.lensCount,-lens.surface.size)
      gl.uniform1f(u.lamp,terrainLight)
      gl.enable(gl.POLYGON_OFFSET_FILL)
      // 벽 앞뒷면이 겹쳐도 가장 가까운 면의 그라데이션만 한 번 적용한다.
      gl.colorMask(false,false,false,false)
      for(const i of lens.affected)drawSolid(lay[i],i)
      gl.colorMask(true,true,true,true);gl.depthFunc(gl.EQUAL)
      gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)
      for(const i of lens.affected)drawSolid(lay[i],i)
      gl.depthFunc(gl.LESS);gl.disable(gl.POLYGON_OFFSET_FILL)
      gl.uniform1i(u.over,0);gl.uniform1i(u.team,0);gl.uniform1i(u.lensCount,0)
      gl.uniform1f(u.lamp,env.lamp)
      gl.disable(gl.BLEND);gl.enable(gl.CULL_FACE);gl.disable(gl.SCISSOR_TEST)
    }
    if(this.area.n&&this.mode!=='first'){ // 노란 자리. 뒤가 비쳐 보이게 옅게 칠하고 줄은 또렷하게 긋습니다.
      const q=this.area,k=q.cut;if(this.shown?.b){clip(false);gl.uniform4f(u.rim,f[0],f[2],1e5,1.1e5)}gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.disable(gl.CULL_FACE);gl.uniform1f(u.wave,0);gl.bindVertexArray(q.vao)
      // 칠과 줄을 땅보다 조금 앞으로 당겨 그립니다. 블록 면과 같은 깊이라 멀리서 보면 번갈아 보이며 깜빡였습니다(빠다씨, 2026-12-29 01:41). 되돌리지 마세요.
      gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-1,-16)
      gl.uniform1f(u.alpha,.36);gl.drawElements(gl.TRIANGLES,k,gl.UNSIGNED_INT,0);gl.polygonOffset(-2,-32);gl.uniform1f(u.alpha,.95);const e=q.red??q.n;if(e>k)gl.drawElements(gl.TRIANGLES,e-k,gl.UNSIGNED_INT,k*4)
      gl.disable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(0,0)
      gl.depthMask(true);gl.enable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.uniform1f(u.alpha,1);clip(true)
    }
    if(this.penLayer?.n){
      clip(false);gl.uniform4f(u.rim,f[0],f[2],1e5,1.1e5)
      gl.uniform1f(u.wave,0);gl.uniform1f(u.alpha,1)
      gl.bindVertexArray(this.penLayer.vao)
      gl.drawElements(gl.TRIANGLES,this.penLayer.n,gl.UNSIGNED_INT,0)
      clip(true)
    }

    if(this.ghost.n){ // 지을 집. 먼저 깊이만 적어 안쪽 벽이 겹쳐 보이지 않게 하고, 그 위에 비쳐 보이게 칠합니다.
      // 마우스를 움직일 때마다 큰 도면을 다시 만들지 않고 그릴 위치만 바꿉니다.
      if(this.draft){
        const v=draftMatrix(m.vp,this.zone,this.draft)
        gl.uniformMatrix4fv(u.vp,false,v)
      }
      clip(false);gl.uniform4f(u.rim,f[0],f[2],1e5,1.1e5);gl.uniform1f(u.wave,0);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-1,-24);gl.bindVertexArray(this.ghost.vao);gl.colorMask(false,false,false,false);gl.uniform1f(u.alpha,1);gl.drawElements(gl.TRIANGLES,this.ghost.n,gl.UNSIGNED_INT,0)
      gl.colorMask(true,true,true,true);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthFunc(gl.LEQUAL);gl.uniform1f(u.alpha,this.sunk(this.zone)?.92:.62);gl.drawElements(gl.TRIANGLES,this.ghost.n,gl.UNSIGNED_INT,0);gl.disable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(0,0) // 땅에 묻힌 길바닥이 땅과 같은 면이라 가려지지 않게 앞으로 당깁니다.
      gl.depthFunc(gl.LESS)
      if(this.draft)gl.uniformMatrix4fv(u.vp,false,m.vp)
      const q=this.area;if(q.n>q.red){gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.uniform1f(u.alpha,.5);gl.bindVertexArray(q.vao);gl.drawElements(gl.TRIANGLES,q.n-q.red,gl.UNSIGNED_INT,q.red*4);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE)}
      gl.disable(gl.BLEND);gl.uniform1f(u.alpha,1);clip(true)
    }
    if(lay.some(p=>p.fluid?.n)){gl.uniform1i(u.team,team?1:0);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1f(u.alpha,.72);gl.uniform1f(u.wave,1);lay.forEach((p,i)=>{if(!p.fluid?.n)return;gl.uniform1i(u.over,i);gl.bindVertexArray(p.fluid.vao);gl.drawElements(gl.TRIANGLES,p.fluid.n,gl.UNSIGNED_INT,0)});gl.uniform1i(u.over,0);gl.depthMask(true)}
    gl.uniform1i(u.team,0)
    if(me&&inside&&!me.bed){ // 손은 맨 나중에 앞에 그려, 좁은 굴에서도 벽에 파묻히지 않습니다.
      gl.clear(gl.DEPTH_BUFFER_BIT);M.clear();this.hand(m,me,now);this.upload(this.moving,M,gl.DYNAMIC_DRAW)
      gl.disable(gl.BLEND);gl.uniform1f(u.wave,0);gl.uniform1f(u.alpha,1);gl.bindVertexArray(this.moving.vao);if(this.moving.n)gl.drawElements(gl.TRIANGLES,this.moving.n,gl.UNSIGNED_INT,0);this.fig.render(env)
    }
    gl.bindVertexArray(null);this.drawGroup(m);this.names(m,now,lay);this.siteTag(m)
  }
  under(){ // 머리 위가 막혔는지
    const L=this.land,f=this.focus;if(!L||!f)return false
    const [W,H,D]=L.s,x=Math.floor(f[0])-L.o[0],z=Math.floor(f[2])-L.o[2];if(x<0||z<0||x>=W||z>=D)return false
    for(let y=Math.max(0,Math.round(f[1])-L.o[1]+2);y<H;y++)if(this.looks[L.v[x+z*W+y*W*D]]?.solid)return true
    return false
  }
  marks(now){ // 갈 길, 도착할 곳, 방금 누른 칸, 1인칭에서 가리키는 블록
    const I=(x,y,z)=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]),path=this.path,first=this.mode==='first'
    path.forEach((p,i)=>{
      if(i===path.length-1){const s=.4,m=I(p[0],p[1]+.02,p[2]);for(const [x,z,w,d] of [[0,-s,s*2+.05,.05],[0,s,s*2+.05,.05],[-s,0,.05,s*2+.05],[s,0,.05,s*2+.05]])this.box(m,x,0,z,w,.02,d,[255,224,120],1,.9)}
      if(first)return
      const from=i?path[i-1]:this.people.get('me')?.at||p,d=Math.hypot(p[0]-from[0],p[2]-from[2]);for(let k=.9;k<d-.5;k+=1.1)this.box(I(lerp(from[0],p[0],k/d),lerp(from[1],p[1],k/d)+.02,lerp(from[2],p[2],k/d)),0,0,0,.1,.02,.1,[255,255,255],1,.8)})
    if(!SIMPLE&&path.length)this.wake(200)
    for(const p of this.lids||[])this.openLid(I,p)
    this.crateRects=[];this.ownerSeen=new Set()
    for(const c of this.crates||[])if(this.closeBy(c)){ // 종류별 정리 상자는 하늘색, AI 전용 상자는 노란색 테두리(빠다씨 지시, 2026-12-28)
      const [lo,hi]=crateBounds(c),m=I(0,0,0),w=.032,col=c.ai?[255,214,64]:c.only?[96,208,255]:[255,150,190] // 주인이 있는 상자는 분홍색
      if(c.who)this.ownerTag(c,(lo[0]+hi[0])/2,hi[1]+.25,(lo[2]+hi[2])/2)
      if(this.mode==='top'){
        let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
        for(const x of [lo[0],hi[0]])for(const y of [lo[1],hi[1]])for(const z of [lo[2],hi[2]]){
          const q=this.project(this.view,x,y,z);if(q.w<=0)continue
          left=Math.min(left,q.x);right=Math.max(right,q.x);top=Math.min(top,q.y);bottom=Math.max(bottom,q.y)
        }
        if(left<=right)this.crateRects.push({left,right,top,bottom})
      }
      if(c.only)this.crateItem(c,lo,hi)
      for(const [i,j,k] of [[0,1,2],[1,0,2],[2,0,1]])for(const a of [lo[j],hi[j]])for(const b of [lo[k],hi[k]]){const p=[0,0,0],s=[w,w,w];p[i]=(lo[i]+hi[i])/2;p[j]=a;p[k]=b;s[i]=hi[i]-lo[i]+w;this.box(m,...p,...s,col,1,.9)}
    }
    for(const [k,l] of this.ownerTags||[])if(!this.ownerSeen.has(k)){l.remove();this.ownerTags.delete(k)}
    if(first){const q=this.aimed();if(q)this.frameBox(...q)}
    const s=this.chosen
    if(s){const m=I(s[0]+.5,s[1]+.04,s[2]+.5);for(const [x,z,w,d] of [[0,-.47,1,.07],[0,.47,1,.07],[-.47,0,.07,1],[.47,0,.07,1]])this.box(m,x,0,z,w,.06,d,[255,255,255],1,1)}
  }
  // 열려 있는 상자. 닫힌 상자 위에 어두운 속과 뒤로 젖힌 뚜껑을 덧그립니다. 여닫는 중간 동작은 없습니다(빠다씨 지시, 2026-12-29 14:36: “열린 모션 하나로”).
  openLid(I,[x,y,z]){
    const name=this.blockAt(x,y,z);if(!/chest(#|$)/.test(name||''))return
    const t=name.split('#')[1]||'s',f=t[0],two=t[1],m=I(x+.5,y,z+.5),ns=f==='n'||f==='s',back=f==='s'||f==='e'?-1:1
    const wood=/ender/.test(name)?[40,62,64]:/copper/.test(name)?[190,108,78]:[172,118,46],dark=wood.map(v=>v*.42|0),deep=[26,17,10]
    // 짝이 있는 쪽은 끝까지 이어 붙입니다.
    let lo=-.4375,hi=.4375;if(two==='W'||two==='N')lo=-.5;if(two==='E'||two==='S')hi=.5
    const w=hi-lo,c=(hi+lo)/2,put=(a,py,b,wa,ph,wb,col,l=1,g=0)=>ns?this.box(m,a,py,b,wa,ph,wb,col,l,g):this.box(m,b,py,a,wb,ph,wa,col,l,g)
    put(c,.885,0,w,.03,.875,dark);put(c,.9,0,w-(two?.06:.12),.03,.755,deep,1,.25)
    put(c,1.31,back*.345,w,.84,.19,wood);put(c,1.31,back*.345-back*.1,w-(two?.05:.12),.72,.02,dark)
    put(two==='W'||two==='N'?-.47:two?.47:0,1.72,back*.345-back*.11,two?.06:.125,.2,.05,[216,216,216])
  }
  // 상자 위에 뜨는 주인 이름
  ownerTag(c,x,y,z){
    const k=c.at.join(),q=this.project(this.view,x,y,z);this.ownerTags??=new Map();let l=this.ownerTags.get(k);if(q.w<=0||!this.tags){if(l){l.hidden=true;this.ownerSeen.add(k)}return}
    if(!l){l=document.createElement('div');l.className='tag owner';l.append(document.createElement('span'));this.tags.append(l);this.ownerTags.set(k,l)}
    this.ownerSeen.add(k);if(l.hidden)l.hidden=false;const t=c.who+'님 상자';if(l.firstChild.textContent!==t)l.firstChild.textContent=t
    const p='translate('+Math.round(q.x)+'px,'+Math.round(q.y)+'px) translate(-50%,-100%)';if(l._p!==p){l._p=p;l.style.transform=p;l.style.zIndex=Math.max(1,Math.round(7000-q.w*40))}
  }
  setCrates(list){
    const key=JSON.stringify(list);if(key===this.crateKey)return
    this.crateKey=key;this.crates=list;this.wake(300)
  }
  blockAt(x,y,z,uncut=false){
    const L=this.land;if(!L)return
    const [W,H,D]=L.s;x-=L.o[0];y-=L.o[1];z-=L.o[2]
    if(x>=0&&x<W&&y>=0&&y<H&&z>=0&&z<D&&(uncut||this.cut===null||y<=this.cut))return L.p[L.v[x+z*W+y*W*D]]
  }
  closeBy(c){
    const f=this.focus,[x,y,z]=c.at
    return !!f&&Math.hypot(x-f[0],z-f[2])<(this.mode==='top'?26:14)&&Math.abs(y-f[1])<9&&isChest(this.blockAt(x,y,z))&&(!c.two||isChest(this.blockAt(c.two[0],y,c.two[1])))
  }
  // 액자가 있으면 그 그림을 그대로 씁니다. 없으면 걸쇠 옆에 작은 재료 그림을 붙여 깊이 검사도 함께 받습니다.
  crateItem(c,lo,hi){
    const [x,y,z]=c.at,front=look(this.blockAt(x,y,z)).front||'s',side={s:1,n:2,e:3,w:4}[front]||1
    const f=FACES[side],[dx,,dz]=f.n,framed=(X,Z)=>/^(?:glow_)?frame#.*=/.test(this.blockAt(X+dx,y,Z+dz))
    if(framed(x,z)||c.two&&framed(...c.two))return
    const tile=this.skinOf('item:'+c.only)?.[side];if(!tile)return
    const [layer,k1,k2,rot]=tile,M=this.m.moving,size=c.two ? .46 : .26,offset=c.two ? .51 : .235
    const X=(lo[0]+hi[0])/2+dx*((hi[0]-lo[0])/2+.006)+dz*offset
    const Z=(lo[2]+hi[2])/2+dz*((hi[2]-lo[2])/2+.006)-dx*offset
    M.room(4,6)
    f.t.forEach(([u,v])=>{
      const [s,t]=spin(u,v,rot),a=(u-.5)*size
      M.vertex(X+dz*a,y+.34+(.5-v)*size,Z-dx*a,s,t,layer,1,k1,0,k2,.8)
    })
    M.quad()
  }
  nearby(p){
    const b=this.spot
    return !!b&&!p.gone&&monster(p)&&Math.hypot(p.at[0]-b[0],p.at[1]-b[1],p.at[2]-b[2])<=16
  }
  scanMonsters(now=performance.now()){
    const count=[...this.people.values()].filter(p=>this.nearby(p)).length
    this.scanUntil=count?now+8000:0;this.wake(200)
    return count
  }
  // 이름표는 땅이나 벽을 뚫고 보이지 않게 머리 높이까지 확인합니다.
  visibleMob(m,p){
    const [x,y,z]=p.at,h=y+(p.top||1.8)*.8,q=this.project(m,x,h,z)
    if(q.w<=0||q.x<0||q.x>m.w||q.y<0||q.y>m.h||!this.blockAt(Math.floor(x),Math.floor(h),Math.floor(z)))return false
    const [a,b,c]=m.eye,dx=x-a,dy=h-b,dz=z-c,n=Math.ceil(Math.hypot(dx,dy,dz)*3)
    for(let i=1;i<n;i++){
      const t=i/n,name=this.blockAt(Math.floor(a+dx*t),Math.floor(b+dy*t),Math.floor(c+dz*t))
      if(!name||name==='air')continue
      const block=look(name)
      if(block?.solid||block?.leaf||isChest(name))return false
    }
    return true
  }
  // 머리 위 이름이나 말풍선이 상자와 겹치면 발밑의 빈 곳으로 옮깁니다.
  labelPoint(m,p,q,l){
    if(!this.crateRects?.length)return q
    const text=l.textContent
    if(l.measure?.text!==text)l.measure={text,half:l.offsetWidth/2+3,height:l.offsetHeight+3}
    const {half,height}=l.measure
    const covers=(x,y)=>this.crateRects.some(r=>x+half>r.left&&x-half<r.right&&y>r.top&&y-height<r.bottom)
    if(!covers(q.x,q.y))return q
    const foot=this.project(m,...p.at),y=foot.y+height+3
    return foot.w>0&&y<m.h-this.insets.b&&!covers(foot.x,y)?{x:foot.x,y}:q
  }
  // 실시간으로 연결된 기기 번호를 우선한다. 녹화에는 당시 기록된 번호만 쓴다.
  playerRank(key,p){
    if(this.replayTag)return this.replayTag(key,p)||''
    if(key==='me')return this.botRank||''
    if(p.kind!=='player'&&p.kind!=='bot')return ''
    const id=this.numbers?.get(p.name)
    return this.rank?.(p.name,id)||(id?id+'호':'')
  }
  inPassage(p){
    const c=this.land?.cave
    if(!c||p.kind==='bot'||p.kind==='player')return true
    const [x,y,z]=p.at
    return c.open(x,y+.2,z)||c.open(x,y+1,z)
  }
  names(m,now,lay){
    if(!this.tags)return
    const self=this.people.get('me'),state=self&&self.flags&64?'불붙음':'' // 효과 이름은 적지 않습니다(빠다씨, 2026-12-29 01:06: “이 신속 성급함 침투 재생 이거 없애”). 되돌리지 마세요.
    if(state&&(this.mode==='first')){
      if(!this.fxLabel){this.fxLabel=document.createElement('div');this.fxLabel.style.cssText='position:absolute;left:50%;top:7%;transform:translateX(-50%);color:#dcfbff;background:#122238d9;padding:5px 9px;font-size:13px;text-align:center;max-width:65%';this.tags.append(this.fxLabel)}
      if(this.fxLabel.textContent!==state)this.fxLabel.textContent=state
    }else if(this.fxLabel){this.fxLabel.remove();this.fxLabel=null}
    const used=[],compact=this.mode==='top'&&this.cam.dist>(this.formation?48:125)
    for(const [key,p] of this.people){
      const bubble=this.bubbles.get(key)
      if(bubble&&now>bubble.until)this.bubbles.delete(key)
      const foe=monster(p),show=foe?now<this.scanUntil&&this.nearby(p)&&this.visibleMob(m,p):
        p.kind==='bot'||p.kind==='player'||this.isMob(p)&&CALL[p.name]
      if(!show||!this.inPassage(p)||key==='me'&&(this.mode==='first')){this.labels.get(key)?.remove();this.labels.delete(key);continue}
      let l=this.labels.get(key)
      if(!l){l=document.createElement('div');l.className='tag '+(foe?'foe':p.kind);l.append(document.createElement('p'),document.createElement('span'),document.createElement('small'));this.tags.append(l);this.labels.set(key,l)}
      const name=p.label||this.isMob(p)&&CALL[p.name]||p.name,[,tag,sub]=l.children
      const rank=this.playerRank(key,p),id=rank.match(/([1-6])호/)?.[1],note=[rank,p.flags&64?'불붙음':''].filter(Boolean).join(' · ')
      const say=bubble&&now<=bubble.until?bubble.text:'';if(l.firstChild.textContent!==say)l.firstChild.textContent=say
      const q=this.project(m,p.at[0],p.at[1]+(p.top?p.top+.3:2.12)-(p.flags&1?.2:0),p.at[2]),far=this.land?!this.seen(p.at[0],p.at[2],lay):Math.hypot(p.at[0]-this.focus[0],p.at[2]-this.focus[2])>18
      // 다른 봇이 보낸 위치는 그 주변 지형이 아직 안 왔어도 표시한다.
      const num=id&&!say&&(compact||far||q.w>48)?id:''
      const target=this.onTagPick&&!this.replayTag&&p.kind==='player'?this.numbers?.get(p.name):null
      if(l._target!==target){
        l._target=target
        l.classList.toggle('bot-target',!!target)
        if(target){
          l.setAttribute('role','button');l.tabIndex=0;l.title=target+'호 시점으로 전환'
          l.onclick=e=>{if(e.ctrlKey||this.canvas?.classList.contains('box-aim'))return;e.stopPropagation();this.onTagPick?.(target)}
          l.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();l.click()}}
        }else{l.removeAttribute('role');l.removeAttribute('tabindex');l.title='';l.onclick=l.onkeydown=null}
      }
      const title=num?num+'호':name,detail=num?'':note
      if(tag.textContent!==title)tag.textContent=title
      if(sub.textContent!==detail)sub.textContent=detail
      l.style.display=q.w<=0||far&&!id?'none':''
      if(l.style.display==='none')continue
      const at=this.labelPoint(m,p,q,l)
      if((compact||num)&&!say){
        const width=num?44:Math.max(45,Math.min(220,name.length*9+8))
        const here=y=>used.some(a=>Math.abs(a.x-at.x)<(a.width+width)/2&&Math.abs(a.y-y)<22)
        let y=at.y
        for(let i=1;i<9&&here(y);i++)y=at.y+(i%2?-1:1)*Math.ceil(i/2)*23
        used.push({x:at.x,y,width});at.y=y
      }
      const x=Math.round(at.x),y=Math.round(at.y)
      if(l._px!==x||l._py!==y){l._px=x;l._py=y;l.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-100%)'}
      l.style.zIndex=key==='me'?9000:Math.max(1,Math.round(8000-q.w*40))
    }
  }
  // 손가락과 마우스 -------------------------------------------------------------
  // 3차원 화면을 평행 이동합니다. 봇이나 도면의 좌표는 바꾸지 않습니다.
  pan(dx,dy){
    if(this.group&&!this.whole&&!this.draft)return
    if(!this.focus||!this.view||this.mode!=='top')return
    const {Rt,h,fl}=this.view,k=2*this.cam.dist/(h*fl),a=-dx*k,b=-dy*k/Math.max(.28,Math.sin(this.cam.pitch))
    const p=this.mapAt||this.focus,r=this.around
    const x=p[0]+a*Rt[0]-b*Rt[2],z=p[2]+a*Rt[2]+b*Rt[0]
    this.mapAt=[r?clamp(x,r[0],r[3]):x,p[1],r?clamp(z,r[2],r[5]):z]
    this.focus=this.mapAt.slice();this.wake(400)
  }
  overview(which,at){
    const grouped=this.group;this.group=false;this.formation=null
    if(grouped)this.onLeaveGroup?.()
    if(this.mode!=='top')this.show('top')
    const b=this.draft?.zone.b||this.zone?.b,r=this.around
    if(which==='all'&&r){
      const box=r.slice()
      if(b?.length===6)for(const i of [0,2]){box[i]=Math.min(box[i],b[i]);box[i+3]=Math.max(box[i+3],b[i+3])}
      this.mapAt=[(box[0]+box[3])/2,b?.[1]??this.spot?.[1]??0,(box[2]+box[5])/2]
      Object.assign(this.goal,{pitch:1.46,yaw:0,dist:this.fit(box,1800)})
    }else if(which==='player'&&at){
      this.mapAt=at.slice(0,3);Object.assign(this.goal,{pitch:.89,dist:52})
    }else if(b?.length===6){
      this.mapAt=[(b[0]+b[3])/2,(b[1]+b[4])/2-1,(b[2]+b[5])/2]
      Object.assign(this.goal,{pitch:.8,dist:Math.min(480,this.fit(b)*1.48)})
    }else this.mapAt=null
    this.spin=0;this.wake(1200)
  }
  beginDraft(){
    const z=this.zone
    if(z?.k!=='house'||z.on||!z.g?.ticket||!z.b)return false
    if(this.mode!=='top')this.overview('site')
    this.cancelGesture();this.mapTool='';this.draft={ticket:z.g.ticket,auto:true,steps:0,delta:[0,0,0]}
    this.offsetDraft([0,0,0]);this.paintGhost();return true
  }
  rotateDraft(step){
    const d=this.draft,z=this.zone
    if(!d||d.ticket!==z?.g?.ticket||!Number.isInteger(z.g.turn)||![-1,1].includes(step))return false
    d.steps=((d.steps||0)+step+4)%4
    if(d.auto)this.settleDraft()
    this.offsetDraft(d.delta.slice())
    return true
  }
  offsetDraft(delta){
    const z=this.zone,d=this.draft
    if(!d||d.ticket!==z?.g?.ticket||!delta.every(Number.isFinite))return
    const was=d.delta;d.delta=delta.map(v=>clamp(Math.round(v),-256,256))
    // 높이를 따로 정하지 않으면 옮긴 자리의 바닥에 맞춥니다(빠다씨 지시, 2026-12-29 11:33). Y를 직접 바꾸면 그 높이를 지킵니다.
    if(d.delta[1]!==was[1])d.auto=d.blind=false
    else if(d.auto&&(d.delta[0]!==was[0]||d.delta[2]!==was[2]))this.settleDraft()
    const base=rotateFootprint(z,d.steps),b=base.b.map((v,i)=>v+d.delta[i%3]),o=base.o.map((v,i)=>v+d.delta[i])
    const hit=this.hitsAt(b);d.hit=hit.length // 겹치는 데는 끄는 동안에도 바로 빨갛게 보입니다(빠다씨 지시, 2026-12-29 18:26).
    d.zone={k:'house',b,g:{...z.g,o,wreck:undefined,...(Number.isInteger(z.g.turn)&&{turn:(z.g.turn+(d.steps||0))%4})},r:[[b[0],b[2],b[3]-1,b[5]-1,1,b[1]-1],...hit]}
    if(this.land)this.paintZone()
    this.onDraft?.(d);this.wake(350)
  }
  // 옮긴 자리의 바닥 높이를 delta에 적습니다. 아직 못 받은 땅이면 높이는 그대로 두고 blind로 알립니다.
  settleDraft(){
    const d=this.draft,z=this.zone,b=rotateFootprint(z,d.steps).b.map((v,i)=>v+d.delta[i%3]);let y=this.floorAt(b);d.blind=y===null
    // 길이나 낮은 둔덕에 걸치면 겹치지 않는 높이까지 세 칸 안에서 올립니다. 그래도 겹치면 건물이나 나무라서 땅 높이에 둡니다.
    if(y!==null&&this.hitsAt(b,y).length)for(let k=1;k<4;k++)if(!this.hitsAt(b,y+k).length){y+=k;break}
    if(y!==null)d.delta[1]=clamp(y-z.g.o[1],-256,256)
  }
  snapDraft(){const d=this.draft;if(!d)return;d.auto=true;this.settleDraft();this.offsetDraft(d.delta.slice())}
  // 네모 안 땅의 바닥 높이(발이 놓이는 칸). 나무와 풀은 지나치고, 지붕이나 담이 아니라 흙과 돌 가운데 가장 넓은 높이를 고릅니다.
  floorAt(b){
    const lands=[this.land,this.wideLand,...[...this.extra.values()].flatMap(e=>[e.near.land,e.wide.land])].filter(Boolean),memo=this.tops??=new WeakMap(),tops=[]
    const top=(L,x,z)=>{
      const {o,s:[W,H,D],v,p}=L,a=x-o[0],c=z-o[2];if(a<0||c<0||a>=W||c>=D)return null
      let m=memo.get(L);if(!m)memo.set(L,m={kind:p.map(n=>{const k=n.split('#')[0],q=look(n);return !q||SKIM.test(k)||!(q.solid||/^(low|half|fluid)$/.test(q.shape))?0:SOIL.test(k)?2:1}),seen:new Map()})
      const i=a+c*W;let r=m.seen.get(i);if(r!==undefined)return r
      let j=H-1;while(j>=0&&!m.kind[v[i+j*W*D]])j--
      m.seen.set(i,r=j<0?null:[o[1]+j+1,m.kind[v[i+j*W*D]]===2]);return r
    }
    const step=(b[3]-b[0])*(b[5]-b[2])>1600?2:1;let all=0
    for(let x=b[0]-2;x<b[3]+2;x+=step)for(let z=b[2]-2;z<b[5]+2;z+=step){all++;for(const L of lands){const t=top(L,x,z);if(t){tops.push(t);break}}}
    return tops.length<all*.3?null:commonFloor(tops)
  }
  // 칸마다 땅 위에 있는 것까지 친 맨 위 높이. 나무, 건물, 길도 봅니다. 가까이서 받은 땅을 먼저 봅니다.
  roofAt(){
    const lands=[this.land,this.wideLand,...[...this.extra.values()].flatMap(e=>[e.near.land,e.wide.land])].filter(Boolean),memo=this.roofs??=new WeakMap()
    return (x,z)=>{for(const L of lands){
      const {o,s:[W,H,D],v,p}=L,a=x-o[0],c=z-o[2];if(a<0||c<0||a>=W||c>=D)continue
      let m=memo.get(L);if(!m)memo.set(L,m={hard:p.map(n=>{const q=look(n);return !!q&&(q.solid||/^(low|half|fluid)$/.test(q.shape))}),top:new Map()})
      const i=a+c*W;let r=m.top.get(i);if(r===undefined){let j=H-1;while(j>=0&&!m.hard[v[i+j*W*D]])j--;m.top.set(i,r=j<0?null:o[1]+j+1)}
      if(r!==null)return r
    }return null}
  }
  // 집이 들어설 네모(b)를 바닥 높이 y에 놓았을 때 겹치는 칸들. 봇이 마지막에 다시 확인하므로 여기 것은 미리 알려 주는 표시입니다.
  hitsAt(b,y=b[1]){
    const top=this.roofAt(),out=[],step=(b[3]-b[0])*(b[5]-b[2])>6400?2:1
    for(let x=b[0];x<b[3];x+=step)for(let z=b[2];z<b[5];z+=step){const t=top(x,z);if(t!==null&&t>y)out.push([x,z,x+step-1,z+step-1,2,t-1])}
    return out
  }
  // 지금 자리에서 가장 가까운, 아무것도 없는 평평한 자리로 옮깁니다. 없으면 false입니다(빠다씨 지시, 2026-12-29 18:26).
  findSpot(far=160){
    const d=this.draft;if(!d)return false
    const z=this.zone,b=rotateFootprint(z,d.steps).b,top=this.roofAt(),W=b[3]-b[0]+2,D=b[5]-b[2]+2,x0=b[0]+d.delta[0]-1,z0=b[2]+d.delta[2]-1,near=[]
    const X=x0-far,Z=z0-far,w=2*far+W,h=2*far+D,T=new Int16Array(w*h).fill(-999);for(let c=0;c<h;c++)for(let a=0;a<w;a++){const t=top(X+a,Z+c);if(t!==null)T[a+c*w]=t}
    for(let c=0;c<=2*far;c+=2)for(let a=0;a<=2*far;a+=2){const k=Math.hypot(a-far,c-far);if(k<=far&&Math.abs(d.delta[0]+a-far)<=256&&Math.abs(d.delta[2]+c-far)<=256)near.push([k,a,c])}
    near.sort((p,q)=>p[0]-q[0])
    for(const slack of [0,1,3])for(const [,a,c] of near){
      let lo=9999,hi=-9999,open=true;scan:for(let j=0;j<D;j++)for(let i=0;i<W;i++){const t=T[a+i+(c+j)*w];if(t===-999){open=false;break scan}if(t<lo)lo=t;if(t>hi)hi=t;if(hi-lo>slack)break scan}
      if(!open||hi-lo>slack)continue
      d.delta=[d.delta[0]+a-far,hi-z.g.o[1],d.delta[2]+c-far].map(v=>clamp(v,-256,256));d.auto=true;d.blind=false;this.offsetDraft(d.delta.slice());return true
    }
    return false
  }
  endDraft(){
    if(!this.draft)return
    this.draft=null;this.onDraft=null;this.mapTool='';this.cancelGesture?.()
    if(this.land){this.paintZone();this.paintGhost()}
    this.wake(350)
  }
  groundPoint(x,y,h=this.draft.zone.b[1]){
    const a=this.screenRay(x,y)
    if(!a||a.d[1]>=-.01)return null
    const t=(h-a.eye[1])/a.d[1]
    return t>0?[a.eye[0]+t*a.d[0],a.eye[2]+t*a.d[2]]:null
  }
  // 이 점에서 집어 들 수 있는 미리 보기 집이 있는지. canGrab은 집 상자(plan.mjs)가 정합니다.
  grabbable(x,y){
    const z=this.zone;if(this.draft||this.mapTool||this.mode!=='top'||z?.k!=='house'||z.on||!z.g?.ticket||!z.b||!this.canGrab?.())return false
    return this.onHouse(x,y)
  }
  // 이 점이 미리 보기 집 상자 위인지
  onHouse(x,y){
    const b=(this.draft?.zone||this.zone)?.b,a=b?.length===6&&this.screenRay(x,y);if(!a)return false;let lo=0,hi=1e9
    for(let i=0;i<3;i++){const d=a.d[i],p=b[i]-a.eye[i],q=b[i+3]-a.eye[i];if(Math.abs(d)<1e-6){if(p>0||q<0)return false;continue}lo=Math.max(lo,Math.min(p/d,q/d));hi=Math.min(hi,Math.max(p/d,q/d))}
    return lo<=hi
  }
  // 집 위에 뜨는 “꾹 눌러서 옮기기” 표시와 건축 확정 단추(빠다씨 지시, 2026-12-29 12:02, 12:06). 왼쪽 상자를 안 봐도 집에서 바로 옮기고 짓습니다.
  siteTag(m){
    const z=this.draft?.zone||this.zone,b=z?.b,on=!!this.tags&&this.mode==='top'&&z?.k==='house'&&b?.length===6&&!z.on&&(!!this.draft||!!this.siteSay?.()||!!z.g?.ticket&&!!this.canGrab?.());let l=this.siteLabel
    // 집 위, 가운데, 아래 가운데 다른 창에 안 가리는 데에 띄웁니다. 가리는지는 가끔만 봅니다.
    const at=k=>{const q=this.project(m,(b[0]+b[3])/2,[b[4],(b[1]+b[4])/2,b[1]][k],(b[2]+b[5])/2);return q.w<=0?null:[clamp(q.x,110,Math.max(110,m.w-110)),clamp(q.y-6,84,Math.max(84,m.h-20))]}
    if(on&&!this.held0&&!(performance.now()<this.siteLook)){this.siteLook=performance.now()+350;const r=this.canvas.getBoundingClientRect(),free=k=>{const q=at(k);return q&&[[-95,-30],[95,-30],[0,-55],[0,-8]].every(([x,y])=>{const e=document.elementFromPoint(q[0]+x+r.left,q[1]+y+r.top);return e===this.canvas||l?.contains(e)})};const k=this.siteSpot??0;if(!free(k)||k){const n=[0,1,2].find(free);this.siteSpot=n??0}}
    const q=on&&at(this.siteSpot??0);if(!q){if(l)l.hidden=true;return}
    if(!l){l=this.siteLabel=document.createElement('div');l.className='tag site-tag';l.innerHTML='<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M7 1h2v1h1v1h1v1H9v3h3V5h1v1h1v1h1v2h-1v1h-1v1h-1V9H9v3h2v1h-1v1H9v1H7v-1H6v-1H5v-1h2V9H4v2H3v-1H2V9H1V7h1V6h1V5h1v2h3V4H5V3h1V2h1z"/></svg><span></span><button type="button" class="off" aria-label="미리 보기 취소">취소</button><button type="button">건축 확정</button>';l.children[2].addEventListener('click',()=>this.onCancel?.());l.lastChild.addEventListener('click',()=>this.onConfirm?.());this.tags.append(l)}
    if(l.hidden)l.hidden=false;const say=this.siteSay?.(),t=say||(this.held0?'놓으면 여기에 둬요':this.draft?this.draft.hit?'빨간 데가 겹쳐요':'집을 끌어서 옮기기':'꾹 눌러서 옮기기'),w=l.children[1],k=l.lastChild;const label=z.g?.receipt?'자리 변경':'건축 확정';if(k.textContent!==label)k.textContent=label;if(w.textContent!==t)w.textContent=t;const hide=!!say||!!this.held0;if(k.hidden!==hide)k.hidden=hide;if(l.children[2].hidden!==!!this.held0)l.children[2].hidden=!!this.held0;l.classList.toggle('on',!!this.held0)
    const p='translate('+Math.round(q[0])+'px,'+Math.round(q[1])+'px) translate(-50%,-100%)';if(l._p!==p){l._p=p;l.style.transform=p}
  }
  input(){
    const c=this.canvas,pts=new Map();let moved=0,from,action,start,base,flat,hold=0
    this.cancelGesture=()=>{pts.clear();moved=99;action='';clearTimeout(hold);this.held0=false;c.style.cursor=''}
    // 미리 보기 집을 꾹 누르면 그대로 집어 옮깁니다(빠다씨 지시, 2026-12-29 12:02). 자리 옮기기 단추를 안 눌러도 됩니다.
    const grab=id=>{
      const p=pts.get(id);if(!p||pts.size!==1||!this.grabbable(...from)||!this.beginDraft())return
      pts.set(id,p);from=p.slice();moved=99;action='place';flat=this.draft.zone.b[1];start=this.groundPoint(...from,flat);base=this.draft.delta.slice()
      this.held0=true;c.style.cursor='grabbing';try{if(navigator.userActivation?.hasBeenActive)navigator.vibrate?.(18)}catch{}this.onGrab?.();this.wake(600)
    }
    const loose=e=>e.pointerType==='mouse'?5:10
    c.addEventListener('pointerdown',e=>{
      c.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);this.spin=0;this.wake(400)
      clearTimeout(hold);if(pts.size>1){moved=99;action='multi';this.held0=false;return}
      moved=0;from=[e.clientX,e.clientY]
      // 집을 끌면 집이, 집 밖을 끌면 화면이 움직입니다. 전에는 옮기는 동안 어디를 끌어도 집만 따라와서 둘러볼 수 없었습니다(빠다씨 지시, 2026-12-29 18:26).
      action=this.mode==='top'&&(e.button===1||e.button===2||e.shiftKey||this.mapTool==='pan')?'pan':this.draft&&!this.mapTool&&e.button===0&&this.canGrab?.()!==false&&this.onHouse(...from)?'place':e.button===0?'orbit':'ignore'
      if(action==='orbit'&&this.grabbable(...from))hold=setTimeout(grab,340,e.pointerId)
      if(action==='place'){this.held0=true;c.style.cursor='grabbing';flat=this.draft.zone.b[1];start=this.groundPoint(...from,flat);base=this.draft.delta.slice()} // 끄는 동안 바닥 높이가 바뀌어도 손가락을 그대로 따라갑니다.
    })
    c.addEventListener('pointermove',e=>{
      const p=pts.get(e.pointerId)
      if(!p){if(e.pointerType==='mouse'&&!pts.size){const s=this.draft&&!this.mapTool&&this.canGrab?.()!==false&&this.onHouse(e.clientX,e.clientY)||this.grabbable(e.clientX,e.clientY)?'grab':'';if(c.style.cursor!==s)c.style.cursor=s}return}
      const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY
      moved=Math.max(moved,Math.hypot(p[0]-from[0],p[1]-from[1]));this.wake(400);if(moved>loose(e))clearTimeout(hold)
      if(pts.size===2){
        const other=[...pts.values()].find(q=>q!==p),x=p[0]-other[0],y=p[1]-other[1],d=Math.hypot(x,y)
        this.looked=true;if(d>3)this.zoom(Math.max(3,Math.hypot(x-dx,y-dy))/d)
        if(d>30&&this.mode==='top'){const w=Math.atan2(y,x)-Math.atan2(y-dy,x-dx);this.touched=performance.now();this.goal.yaw+=Math.atan2(Math.sin(w),Math.cos(w))} // 두 손가락을 비틀면 화면이 돕니다.
        this.pan(dx/2,dy/2);return
      }
      if(pts.size!==1||moved<=loose(e))return
      if(action==='pan'){this.looked=true;this.pan(dx,dy)}
      if(action==='place'&&start&&this.draft){
        const at=this.groundPoint(...p,flat)
        if(at)this.offsetDraft([base[0]+at[0]-start[0],this.draft.delta[1],base[2]+at[1]-start[1]])
      }
      if(action==='orbit'&&this.mode!=='first'){this.looked=true;this.touched=performance.now();this.goal.yaw-=dx*.0065;this.goal.pitch=clamp(this.goal.pitch+dy*.005,this.mode==='back'?-.35:.32,1.5)}
    })
    const up=e=>{
      clearTimeout(hold);if(pts.has(e.pointerId)&&this.held0){this.held0=false;c.style.cursor=e.pointerType==='mouse'?'grab':'';this.wake(300)}
      if(!pts.delete(e.pointerId)||e.type!=='pointerup'||moved>loose(e)||pts.size)return
      if(action==='orbit'&&!this.draft)this.pick(e.clientX,e.clientY)
      if(action==='orbit'&&this.draft&&!this.mapTool&&this.canGrab?.()!==false){
        const at=this.groundPoint(e.clientX,e.clientY),b=this.zone.b
        if(at)this.offsetDraft([at[0]-(b[0]+b[3])/2,this.draft.delta[1],at[1]-(b[2]+b[5])/2])
      }
    }
    for(const t of ['pointerup','pointercancel','lostpointercapture'])c.addEventListener(t,up)
    c.addEventListener('wheel',e=>{e.preventDefault();this.looked=true;this.zoom(Math.exp(clamp(e.deltaY,-120,120)*.0016));this.wake(500)},{passive:false})
    c.addEventListener('contextmenu',e=>e.preventDefault())
  }
  zoom(k){
    if(this.group&&!this.whole&&!this.draft){
      this.groupZoom=clamp((this.groupZoom||1)*k,.3,6)
      if(this.formation)this.goal.dist=clamp(this.formation.distance*this.groupZoom,7,4800)
      return
    }
    this.goal.dist=this.mode==='top'?clamp(this.goal.dist*k,7,Math.max(this.zone?.k==='house'||this.mapAt?Math.max(300,this.expanse(),this.mapAt&&this.around?Math.max(this.goal.dist,this.fit(this.around,4800)):0):this.extra.size&&this.cut===null?this.expanse():0,this.wide?.n?90:this.ghost?.n?70:34,(this.whole?.far||0)*1.3,this.zone?.k==='plan'?this.fit([this.zone.b[0],0,this.zone.b[1],this.zone.b[2],0,this.zone.b[3]])*2.2:0)):clamp(this.goal.dist*k,2,14)}
  // 다른 봇의 땅까지 한눈에 들어오는 거리. 봇을 가운데 두고 보므로 먼 쪽을 기준으로 잽니다.
  expanse(){const r=this.around,f=this.focus;if(!r||!f)return 0;const a=Math.max(f[0]-r[0],r[3]-f[0]),c=Math.max(f[2]-r[2],r[5]-f[2]);return this.fit([0,0,0,a*2,0,c*2],1500)*1.05}
  home(){if(this.group)this.groupView();else this.show(this.mode)}
  // 1인칭에서 화면 가운데가 가리키는 블록 (손이 닿는 5칸 안)
  aimed(){
    const m=this.view,L=this.land;if(!m||!L)return null
    const d=m.dir.map(v=>-v),[W,H,D]=L.s,q=m.eye.map((v,i)=>v-L.o[i]),cell=q.map(Math.floor),st=d.map(Math.sign),dt=d.map(v=>Math.abs(1/v)),t=q.map((v,i)=>(st[i]>0?cell[i]+1-v:v-cell[i])*dt[i])
    for(let i=0,T=0;i<24&&T<5;i++){
      const [x,y,z]=cell
      if(i&&x>=0&&y>=0&&z>=0&&x<W&&y<H&&z<D){const b=this.looks[L.v[x+z*W+y*W*D]];if(b&&!b.water)return [x+L.o[0],y+L.o[1],z+L.o[2],b]}
      const k=t[0]<t[1]?(t[0]<t[2]?0:2):(t[1]<t[2]?1:2);cell[k]+=st[k];T=t[k];t[k]+=dt[k]
    }
    return null
  }
  frameBox(x,y,z,b){ // 게임처럼 가리키는 블록에 가는 테두리
    const q=b.shape==='cross'||b.shape==='rows'?[[.12,0,.12,.88,.85,.88]]:b.boxes||(BOX[b.shape]?[BOX[b.shape]]:[[0,0,0,1,1,1]]),lo=[0,1,2].map(i=>Math.min(...q.map(v=>v[i]))),hi=[0,1,2].map(i=>Math.max(...q.map(v=>v[i+3]))),e=.004,w=.009,M=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]),c=[12,12,14]
    for(const [i,j,k] of [[0,1,2],[1,0,2],[2,0,1]])for(const a of [lo[j]-e,hi[j]+e])for(const b2 of [lo[k]-e,hi[k]+e]){const p=[0,0,0],s=[w,w,w];p[i]=(lo[i]+hi[i])/2;p[j]=a;p[k]=b2;s[i]=hi[i]-lo[i]+w;this.box(M,...p,...s,c,1,.02)}
  }
  // 누른 쪽에서 봇이 갈 자리를 고릅니다. 땅은 그 자리, 벽은 그 앞, 물은 물가, 하늘은 그 방향으로 스무 칸 앞입니다.
  screenRay(cx,cy){
    const m=this.view;if(!m)return null
    const r=this.canvas.getBoundingClientRect(),nx=(cx-r.left)/m.w*2-1-m.ox,ny=1-(cy-r.top)/m.h*2-m.oy,ax=nx*m.w/m.h/m.fl,ay=ny/m.fl
    const d=[0,1,2].map(i=>m.Rt[i]*ax+m.Up[i]*ay-m.dir[i]),n=Math.hypot(...d);d.forEach((v,i)=>d[i]=v/n)
    return {d,eye:m.eye}
  }
  // 편집 레이어는 서버에서 받은 집 미리 보기 및 원본 지형과 독립적이다.
  setPenLand(land){
    if(!this.penLayer){
      if(!land)return
      this.penLayer=this.vao();this.penBuffer=new Mesh()
    }
    this.penLayer.n=0
    if(land){
      this.mesh({land,looks:land.p.map(look),coats:land.p.map(n=>this.skinOf(n)),out:this.penBuffer})
      this.upload(this.penLayer,this.penBuffer,this.gl.DYNAMIC_DRAW)
    }
    this.gl.bindVertexArray(null);this.wake(250)
  }
  // 화면상의 광선을 눈에 보이는 지표와 교차시킨다. 방금 그린 도로는 다시 선택하지 않는다.
  penPoint(cx,cy){
    if(!this.view||!this.land)return null
    const {eye,d}=this.screenRay(cx,cy),layers=this.layers
    let best=Infinity,hit=null
    layers.forEach(({land:L,mine},i)=>{
      const [w,,depth]=L.s
      traceLand(eye,d,L.o,L.s,best,([x,y,z],side,way,t)=>{
        const a=x-L.o[0],b=y-L.o[1],c=z-L.o[2]
        if(mine&&this.cut!==null&&b>this.cut)return
        const idx=L.v[a+c*w+b*w*depth]
        if(!idx)return
        const n=L.p[idx]||'',shape=mine?this.looks[idx]:look(n)
        if(!shape||!shape.water&&(mine?this.uses[idx]:usage(n))===OPEN)return
        if(this.covers(this.view,eye,d,t,[x,y,z]))return
        for(let j=0;j<i;j++){
          const q=layers[j].land,u=x-q.o[0],v=z-q.o[2],k=u+v*q.s[0]
          if(u>=0&&v>=0&&u<q.s[0]&&v<q.s[2]&&(q.masked?q.masked[k]>95:q.v[k]))return
        }
        best=t;hit=[x,y,z];return true
      })
    })
    return hit
  }

  pick(cx,cy){
    if(this.penSession)return
    const m=this.view,L=this.land,me=this.spot;if(!m||!L||!me)return this.onpick(null,cx,cy)
    const {d}=this.screenRay(cx,cy)
    let who=null,best=Infinity,spot,wall=false
    for(const p of this.people.values()){
      // 1인칭과 뒤에서 볼 때 봇은 앞을 가릴 뿐이고, 바로 앞에 선 사람도 화면을 거의 다 가리므로 지나칩니다.
      if(p.kind==='bot'?this.mode!=='top':p.kind!=='player'||Math.hypot(p.at[0]-me[0],p.at[2]-me[2])<2.4)continue
      const lo=[p.at[0]-.4,p.at[1],p.at[2]-.4],hi=[p.at[0]+.4,p.at[1]+1.9,p.at[2]+.4];let a=0,b=Infinity
      for(let i=0;i<3;i++){const t1=(lo[i]-m.eye[i])/d[i],t2=(hi[i]-m.eye[i])/d[i];a=Math.max(a,Math.min(t1,t2));b=Math.min(b,Math.max(t1,t2))}
      if(a<=b&&a<best){best=a;who=p}
    }
    let crate=null,flat=false
    const layers=this.layers
    const hidden=(x,z,i)=>layers.slice(0,i).some(({land:L})=>{
      const a=x-L.o[0],b=z-L.o[2],w=L.s[0]
      if(a<0||b<0||a>=w||b>=L.s[2])return false
      const q=a+b*w
      return L.masked?L.masked[q]>95:!!L.v[q]
    })
    // 내 주변, 다른 봇 주변, 광역 지형을 화면과 같은 순서로 겹쳐 가장 먼저 보인 블록을 찾는다.
    layers.forEach(({land:L,mine},i)=>{
      const [w,,depth]=L.s
      traceLand(m.eye,d,L.o,L.s,best,(at,side,way,t)=>{
        const [x,y,z]=at,a=x-L.o[0],b=y-L.o[1],c=z-L.o[2]
        if(mine&&this.cut!==null&&b>this.cut)return
        const idx=L.v[a+c*w+b*w*depth],n=L.p[idx]||''
        if(!idx||hidden(x,z,i))return
        const shape=mine?this.looks[idx]:look(n),use=mine?this.uses[idx]:usage(n)
        if(use===OPEN||shape?.link==='fence'||/^(post|small)$/.test(shape?.shape))return
        if(this.covers(m,m.eye,d,t,at))return
        const box=mine&&isChest(n)&&(this.crates||[]).find(q=>q.at[1]===y&&(q.at[0]===x&&q.at[2]===z||q.two&&q.two[0]===x&&q.two[1]===z))
        if(box&&!hitsBox(m.eye,d,...crateBounds(box),best))return
        best=t;who=null;flat=!mine;wall=mine&&side!==1;crate=null
        if(mine){
          spot=this.beside(at,side,way,shape)
          if(box||/^(?:(?:trapped_|\w*copper_)?chest|barrel)(?:#|$)/.test(n))crate=box?box.at:at.slice()
        }else spot=use===HOT?null:[x,y+1,z]
        return true
      })
    })
    if(this.memory&&this.cut===null&&this.focus&&this.cam){
      for(const {X,Z,o} of this.memory.visible(this,layers)){
        if(!o.top)continue
        traceLand(m.eye,d,[X,-64,Z],[32,384,32],best,([x,y,z],side,way,t)=>{
          if(o.top[(x-X)+(z-Z)*32]!==y||hidden(x,z,layers.length))return
          best=t;who=crate=null;wall=false;flat=true;spot=[x,y+1,z];return true
        })
      }
    }
    if(who?.kind==='bot')return this.onpick({kind:'bot'},cx,cy)
    if(who){
      const [x,y,z]=who.at
      flat=this.use(Math.floor(x),Math.floor(y),Math.floor(z))===SHUT
      spot=flat?[Math.floor(x),Math.floor(y),Math.floor(z)]:this.reach(x,z,y,false,1.3)
    }
    // 벽 바로 앞에 서서 그 벽을 누르면 벽 너머 그쪽으로 돌아갑니다.
    if(!who&&(spot===undefined&&this.mode!=='top'||wall&&spot&&Math.hypot(spot[0]+.5-me[0],spot[2]+.5-me[2])<1.6))spot=this.toward(d,m.eye)||spot||null
    if(crate&&!who)return this.onpick({kind:'box',box:crate,at:spot},cx,cy) // 상자를 누르면 무슨 상자인지 보여 줍니다.
    this.onpick({kind:'go',at:spot||null,flat,name:who?.name,here:!!spot&&spot[0]===Math.floor(me[0])&&spot[2]===Math.floor(me[2])},cx,cy)
  }
  use(x,y,z){const L=this.land,[W,H,D]=L.s;x-=L.o[0];y-=L.o[1];z-=L.o[2];return x<0||y<0||z<0||x>=W||y>=H||z>=D?SHUT:this.uses[L.v[x+z*W+y*W*D]]}
  // 봇이 설 수 있는 칸: 발밑은 단단하고 발과 머리는 비었으며, 둘레 한 칸에 용암이나 불, 선인장, 아직 받지 못한 땅이 없습니다.
  stand(x,y,z){
    if(this.use(x,y-1,z)!==FLOOR||this.use(x,y,z)!==OPEN||this.use(x,y+1,z)!==OPEN)return false
    const {o,s:[W,,D]}=this.land
    for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){
      const i=x+a-o[0],k=z+c-o[2];if(i>=0&&k>=0&&i<W&&k<D&&this.bare[i+k*W])return false
      for(let b=-1;b<=1;b++)if(this.use(x+a,y+b,z+c)===HOT)return false
    }
    return true
  }
  // 누른 블록에서 갈 자리. way는 시선이 그 면을 지난 방향입니다.
  beside([x,y,z],side,way,b){
    const f=[x,y,z];f[side]-=way
    if(side===1&&way<0&&this.stand(...f))return f
    if(b?.water||b?.leaf||side===1&&way<0)return this.reach(x+.5,z+.5,this.spot[1],true) // 물, 나뭇잎, 울타리 위
    let low=f[1];while(low>f[1]-12&&!this.stand(f[0],low,f[2]))low=this.use(f[0],low,f[2])===OPEN?low-1:-1e9
    const step=side!==1&&this.stand(x,y+1,z) // 낮은 턱의 옆면을 누르면 턱 위로 갑니다.
    if(step&&(low<=f[1]-12||y+1-low<=1))return [x,y+1,z]
    return low>f[1]-12?[f[0],low,f[2]]:this.reach(f[0]+.5,f[2]+.5,f[1],false)
  }
  // 하늘이나 지도 밖을 누르면 그 방향으로. 아래를 향한 시선은 봇 높이의 바닥과 만나는 쪽을 봅니다.
  toward(d,eye){
    const m=this.spot,t=(m[1]-eye[1])/d[1],low=t>0&&t<400,x=low?eye[0]+d[0]*t-m[0]:d[0],z=low?eye[2]+d[2]*t-m[2]:d[2],far=Math.hypot(x,z)
    return far?this.reach(m[0]+x/far*20,m[2]+z/far*20,m[1],true):null
  }
  // 그 자리에서 봇 쪽으로 물러나며 설 수 있는 첫 칸을 찾습니다. gap은 그 자리에서 띄울 거리입니다.
  reach(x,z,y,open,gap=0){
    const m=this.spot,dx=x-m[0],dz=z-m[2],far=Math.hypot(dx,dz)
    for(let t=far-gap;t>=.9;t-=.7){const a=Math.floor(m[0]+dx/far*t),c=Math.floor(m[2]+dz/far*t),b=this.foot(a,c,Math.floor(y+.01),open);if(b!==null)return [a,b,c]}
    return null
  }
  // 세로 한 줄에서 설 높이. open이면 땅 겉면을, 아니면 y에 가장 가까운 칸을 여섯 칸 안에서 고릅니다.
  foot(x,z,y,open){
    if(open){const L=this.land;let j=L.o[1]+L.s[1]-1;while(j>=L.o[1]&&this.use(x,j,z)!==FLOOR)j--;return Math.abs(j+1-y)<=6&&this.stand(x,j+1,z)?j+1:null}
    for(let k=0;k<=6;k++)for(const s of k?[k,-k]:[0])if(this.stand(x,y+s,z))return y+s
    return null
  }
  covers(m,eye,d,t,cell){
    const a=this.lens
    if(!a||cell&&!a.surface.has(cell.join(","))||eye[1]+d[1]*t<=a.floor)return false
    const p=this.project(m,eye[0]+d[0]*t,eye[1]+d[1]*t,eye[2]+d[2]*t)
    return p.w>0&&p.w<a.depth&&Math.hypot(p.x-a.x,p.y-a.y)<a.r
  }
}
