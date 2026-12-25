// 사람, 갑옷, 겉날개, 동물, 몬스터를 게임처럼 관절이 있는 모형으로 그립니다. 모형은 한 번만 그래픽 장치에 올리고, 움직일 때는 관절만 돌립니다.
import {box,human,joints,spread} from './geometry.mjs?v=e2ff28a8a0'
import {PEOPLE,BEASTS} from './figure-art.mjs?v=e2ff28a8a0'
const BONES=12,PI=Math.PI
const VS=`#version 300 es
uniform mat4 vp;uniform mat4 bone[${BONES}];
in vec3 p;in vec3 n;in vec2 t;in float j;
centroid out vec2 uv;out vec3 w;out vec3 nn;
void main(){mat4 b=bone[int(j+.5)];vec4 q=b*vec4(p,1.);w=q.xyz;nn=mat3(b)*n;uv=t;gl_Position=vp*q;}`
const FS=`#version 300 es
precision highp float;
uniform sampler2D skin;uniform vec3 fog;uniform vec4 rim;uniform vec3 sun;uniform vec3 me;uniform float lamp;uniform vec2 lit;uniform vec4 over;uniform float hurt;
centroid in vec2 uv;in vec3 w;in vec3 nn;out vec4 o;
void main(){
 vec4 t=texture(skin,uv);if(t.a<.3)discard;
 vec3 n=normalize(nn);
 // 게임의 생물 명암: 위쪽 앞뒤에서 비추는 두 빛과 바탕빛
 float s=min(1.,(max(0.,dot(n,vec3(.1617,.8085,-.5659)))+max(0.,dot(n,vec3(-.1617,.8085,.5659))))*.62+.42);
 float near=lamp*clamp(1.15-distance(w,me+vec3(0.,1.,0.))/13.,0.,1.);
 vec3 light=max(max(sun*lit.x,vec3(1.,.8,.52)*lit.y),vec3(1.,.93,.8)*near*lit.x);
 vec3 c=mix(t.rgb,over.rgb,over.a*.5)*light*s;
 c=mix(c,vec3(.75,.05,.04)*max(light.r,.35),hurt*.45);
 o=vec4(mix(c,fog,smoothstep(rim.z,rim.w,distance(w.xz,rim.xy))),1.);
}`
const SVS=`#version 300 es
uniform mat4 vp;uniform vec4 rim;in vec3 p;in vec3 q;out vec3 k;out vec2 w;void main(){k=q;w=p.xz;gl_Position=vp*vec4(p,1.);}`
const SFS=`#version 300 es
precision highp float;uniform vec4 rim;in vec3 k;in vec2 w;out vec4 o;
void main(){float d=length(k.xy);o=vec4(0.,0.,0.,k.z*smoothstep(1.,.15,d)*(1.-smoothstep(rim.z,rim.w,distance(w,rim.xy))));}`
// 그림판 ----------------------------------------------------------------------
class Sheet{
  constructor(w,h){Object.assign(this,{w,h,d:new Uint8Array(w*h*4),x:0,y:0,line:0,at:{}})}
  put(rows,ink,X,Y,flip=false){rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const c=ink[r[flip?r.length-1-x:x]],o=((Y+y)*this.w+X+x)*4;if(!c||X+x>=this.w)continue;this.d[o]=c[0];this.d[o+1]=c[1];this.d[o+2]=c[2];this.d[o+3]=255}})}
  // 빈자리에 차례로 붙이고 자리를 기억합니다.
  add(name,rows,ink){const w=rows[0].length,h=rows.length;if(this.x+w>this.w){this.x=0;this.y+=this.line;this.line=0}this.put(rows,ink,this.x,this.y);this.at[name]=[this.x,this.y,w,h];this.x+=w;this.line=Math.max(this.line,h)}
}
// 면 그림을 64×64 스킨 자리에 옮깁니다.
function dress(g,slim=false){
  const s=new Sheet(64,64),k=g.ink,a=slim?3:4,put=(n,x,y,f)=>g[n]&&s.put(g[n],k,x,y,f)
  for(const [n,x] of [['head',0],['hat',32]]){put(n+'_top',x+8,0);put(n+'_bottom',x+16,0);put(n+'_side',x,8);put(n+'_front',x+8,8);put(n+'_side',x+16,8,true);put(n+'_back',x+24,8)}
  put('body_top',20,16);put('body_side',16,20);put('body_front',20,20);put('body_side',28,20,true);put('body_back',32,20);put('jacket_front',20,36);put('jacket_back',32,36)
  const inner=g.arm_inner?'arm_inner':'arm_outer',calf=g.leg_inner?'leg_inner':'leg_outer',shin=g.leg_back?'leg_back':'leg_front',rear=g.arm_back?'arm_back':'arm_front'
  put('arm_top',44,16);put('arm_bottom',44+a,16);put('arm_outer',40,20);put('arm_front',44,20);put(inner,44+a,20,true);put(rear,48+a,20)
  put('arm_top',36,48,true);put('arm_bottom',36+a,48,true);put(inner,32,52);put('arm_front',36,52,true);put('arm_outer',36+a,52,true);put(rear,40+a,52,true)
  put('leg_bottom',8,16);put('leg_outer',0,20);put('leg_front',4,20);put(calf,8,20,true);put(shin,12,20)
  put('leg_bottom',24,48);put(calf,16,52);put('leg_front',20,52,true);put('leg_outer',24,52,true);put(shin,28,52,true)
  if(!g.arm_top)for(const [x,y] of [[44,16],[36,48]])for(let j=0;j<4;j++)for(let i=0;i<8;i++){const f=((y+4)*64+x+i%4)*4,o=((y+j)*64+x+i)*4;s.d.copyWithin(o,f,f+4)}
  return s
}
// 갑옷은 명암 그림 한 벌에 재질마다 다른 열 가지 색을 입힙니다. 위 절반은 투구·흉갑·장화, 아래 절반은 각반입니다.
function plates(tone){
  const s=new Sheet(64,64),g=PEOPLE.armor,k=Object.fromEntries(tone.map((c,i)=>[i,c])),put=(n,x,y,f)=>s.put(g[n],k,x,y,f)
  put('helmet_top',8,0);put('helmet_side',0,8);put('helmet_front',8,8);put('helmet_side',16,8,true);put('helmet_back',24,8)
  put('chest_side',16,20);put('chest_front',20,20);put('chest_side',28,20,true);put('chest_back',32,20)
  put('sleeve_top',44,16);put('sleeve_outer',40,20);put('sleeve_front',44,20);put('sleeve_outer',48,20,true);put('sleeve_back',52,20)
  put('boots_bottom',8,16);put('boots_outer',0,20);put('boots_front',4,20);put('boots_outer',8,20,true);put('boots_back',12,20)
  put('belt_side',16,52);put('belt_front',20,52);put('belt_side',28,52,true);put('belt_back',32,52)
  put('legs_outer',0,52);put('legs_front',4,52);put('legs_outer',8,52,true);put('legs_back',12,52)
  return s
}
const suit=()=>({ // 투구, 흉갑, 각반, 장화. 팔과 다리는 왼쪽이 거울 그림입니다.
  helmet:box(2,-4,24,-4,8,8,8,[0,0],{grow:1}),
  chest:[...box(1,-4,12,-2,8,12,4,[16,16],{grow:1.01}),...box(3,4,12,-2,4,12,4,[40,16],{grow:1}),...box(4,-8,12,-2,4,12,4,[40,16],{grow:1,mirror:true})],
  legs:[...box(1,-4,12,-2,8,12,4,[16,48],{grow:.51}),...box(5,-.1,0,-2,4,12,4,[0,48],{grow:.5}),...box(6,-3.9,0,-2,4,12,4,[0,48],{grow:.5,mirror:true})],
  boots:[...box(5,-.1,0,-2,4,12,4,[0,16],{grow:.9}),...box(6,-3.9,0,-2,4,12,4,[0,16],{grow:.9,mirror:true})]
})
// 동물과 몬스터 -----------------------------------------------------------------
// 상자마다 [관절, x, y, z, 폭, 높이, 길이, {f 앞, b 뒤, s 옆, t 위, u 아래}]. 그림 이름 대신 #글자는 색표의 한 색입니다.
const four=(x,front,back,y)=>[[x,y,front],[-x,y,front],[x,y,back],[-x,y,back]]
const legs=(w,h,name='leg')=>at=>at.map(([x,,z],i)=>[2+i,x-w/2,0,z-w/2,w,h,w,{f:name,b:name,s:name,t:name,u:name}])
const KINDS={
  cow:()=>{const L=four(4,-6,7,12);return {art:'cow',pivots:[[0,17,0],[0,20,-9],...L],boxes:[[0,-6,12,-9,12,10,18,{f:'body_front',b:'body_back',s:'body_side',t:'body_top',u:'body_back'}],[0,-2,11,1,4,1,6,{f:'#c',s:'#c',t:'#c',u:'#b',b:'#b'}],[1,-4,16,-15,8,8,6,{f:'head_front',b:'head_top',s:'head_side',t:'head_top',u:'#a'}],[1,4,22,-13,1,3,1,{f:'#8',s:'#7',t:'#9',b:'#7',u:'#7'}],[1,-5,22,-13,1,3,1,{f:'#8',s:'#7',t:'#9',b:'#7',u:'#7'}],...legs(4,12)(L)]}},
  pig:()=>{const L=four(3,-5,7,6);return {art:'pig',pivots:[[0,10,0],[0,12,-6],...L],boxes:[[0,-5,6,-8,10,8,16,{f:'body_back',b:'body_back',s:'body_side',t:'body_top',u:'#3'}],[1,-4,8,-14,8,8,8,{f:'head_front',b:'head_top',s:'head_side',t:'head_top',u:'#3'}],[1,-2,9,-15,4,3,1,{f:'snout',s:'#4',t:'#6',u:'#3',b:'#3'}],...legs(4,6)(L)]}},
  sheep:()=>{const L=four(3,-5,7,12);return {art:'sheep',pivots:[[0,15,0],[0,18,-8],...L],boxes:[[0,-5.5,10.5,-9,11,9.5,18,{f:'wool_front',b:'wool_front',s:'wool_side',t:'wool_top',u:'wool_top'}],[1,-3,16,-14,6,6,8,{f:'head_front',b:'head_top',s:'head_side',t:'head_top',u:'#5'}],...legs(4,12)(L)]}},
  chicken:()=>({art:'chicken',wing:true,pivots:[[0,8,0],[0,9,-4],[1.5,5,1],[-1.5,5,1],[1.5,5,1],[-1.5,5,1],[0,8,0],[3,11,0],[-3,11,0]],boxes:[[0,-3,5,-4,6,6,8,{f:'body_front',b:'body_front',s:'body_side',t:'body_top',u:'body_top'}],[1,-2,9,-6,4,6,3,{f:'head_front',b:'#4',s:'head_side',t:'#5',u:'#3'}],[1,-2,11,-8,4,2,2,{f:'beak',s:'#7',t:'#9',u:'#7',b:'#7'}],[1,-1,9,-7,2,2,2,{f:'wattle',s:'#b',t:'#b',u:'#a',b:'#a'}],
    ...[[2,1],[3,-2]].flatMap(([j,x])=>[[j,x,0,.5,1,5,1,{f:'leg',b:'leg',s:'leg',t:'#7',u:'#6'}],[j,x-1,0,-1.5,3,.4,3,{f:'#7',b:'#7',s:'#7',t:'#8',u:'#6'}]]),[7,3,7,-3,1,4,6,{f:'#3',b:'#3',s:'wing',t:'#4',u:'#2'}],[8,-4,7,-3,1,4,6,{f:'#3',b:'#3',s:'wing',t:'#4',u:'#2'}]]}),
  wolf:()=>{const L=four(1.5,-4,7,8);return {art:'wolf',tail:.7,pivots:[[0,10,0],[0,10.5,-7],...L,[0,12,8]],boxes:[[0,-3,7.5,-1,6,6,9,{f:'body_top',b:'mane_front',s:'body_side',t:'body_top',u:'#5'}],[0,-4,7,-7,8,7,6,{f:'mane_front',b:'mane_front',s:'mane_side',t:'body_top',u:'#5'}],[1,-3,7.5,-11,6,6,4,{f:'head_front',b:'#3',s:'head_side',t:'body_top',u:'#5'}],[1,-1.5,7.5,-15,3,3,4,{f:'snout_front',s:'snout_side',t:'#6',u:'#7',b:'#5'}],[1,1,13.5,-9,2,2,1,{f:'ear',b:'#3',s:'#2',t:'#2',u:'#2'}],[1,-3,13.5,-9,2,2,1,{f:'ear',b:'#3',s:'#2',t:'#2',u:'#2'}],[6,-1,4,7,2,8,2,{f:'tail',b:'tail',s:'tail',t:'#3',u:'#6'}],...legs(2,8)(L)]}},
  cat:()=>{const L=four(1.1,-5,6,6);return {art:'cat',tail:.9,pivots:[[0,8,0],[0,10,-8],...L,[0,11,8]],boxes:[[0,-2,6,-8,4,6,16,{f:'#5',b:'#4',s:'body_side',t:'body_top',u:'#6'}],[1,-2.5,8.5,-12.5,5,4,5,{f:'head_front',b:'head_top',s:'head_side',t:'head_top',u:'#6'}],[1,-1.5,8.5,-13.5,3,2,1,{f:'#7',s:'#6',t:'#6',u:'#6',b:'#6'}],[1,1,12.5,-10.5,1,1,2,{f:'#3',s:'#2',t:'#1',b:'#1',u:'#1'}],[1,-2,12.5,-10.5,1,1,2,{f:'#3',s:'#2',t:'#1',b:'#1',u:'#1'}],[6,-.5,3,7.5,1,8,1,{f:'tail',b:'tail',s:'tail',t:'#3',u:'#0'}],...legs(2,6)(L)]}},
  horse:()=>{const L=four(3,-8,8,11);return {art:'horse',neck:.5,tail:.25,scale:1.05,pivots:[[0,16,0],[0,17,-8],...L,[0,20,11]],boxes:[[0,-5,11,-11,10,10,22,{f:'body_back',b:'body_back',s:'body_side',t:'body_top',u:'#2'}],[1,-2,15,-12,4,12,7,{f:'#4',b:'mane',s:'neck_side',t:'#4',u:'#3'}],[1,-3,26,-12,6,5,7,{f:'head_front',b:'#3',s:'head_side',t:'#4',u:'#3'}],[1,-2,26,-17,4,5,5,{f:'#8',b:'#4',s:'muzzle_side',t:'#4',u:'#3'}],[1,-1,16,-5,2,16,2,{f:'mane',b:'mane',s:'mane',t:'#2',u:'#1'}],[1,1,31,-6,2,3,1,{f:'#5',b:'#3',s:'#4',t:'#3',u:'#3'}],[1,-3,31,-6,2,3,1,{f:'#5',b:'#3',s:'#4',t:'#3',u:'#3'}],[6,-1.5,7,10.5,3,14,4,{f:'tail',b:'tail',s:'tail',t:'#2',u:'#1'}],...legs(4,11)(L)]}},
  spider:()=>({art:'spider',spider:true,pivots:[[0,9,0],[0,9,-3],...[2,1,0,-1].flatMap(z=>[[4,9,z],[-4,9,z]])],boxes:[[0,-3,6,-3,6,6,6,{f:'neck',b:'neck',s:'neck',t:'neck',u:'neck'}],[0,-5,5,3,10,8,12,{f:'abdomen_back',b:'abdomen_back',s:'abdomen_side',t:'abdomen_top',u:'#1'}],[1,-4,5,-11,8,8,8,{f:'head_front',b:'head_top',s:'head_side',t:'head_top',u:'#1'}],...[2,1,0,-1].flatMap((z,i)=>[[2+i*2,3,8,z-1,16,2,2,{f:'leg',b:'leg',s:'#1',t:'leg',u:'leg'}],[3+i*2,-19,8,z-1,16,2,2,{f:'leg',b:'leg',s:'#1',t:'leg',u:'leg'}]])]})
}
// 비슷한 동물은 같은 모형에 색만 바꿔 입힙니다.
const grey=c=>c[0]*.3+c[1]*.55+c[2]*.15,wash=(r,g,b,k=1)=>c=>{const v=grey(c);return [v*r*k+c[0]*(1-k),v*g*k+c[1]*(1-k),v*b*k+c[2]*(1-k)]}
const ALIKE={mooshroom:['cow',c=>Math.max(...c)-Math.min(...c)>38&&c[0]<215?[c[0]*.95+14,c[1]*.36+8,c[2]*.42+8]:c],donkey:['horse',wash(1.02,.97,.92)],mule:['horse',wash(.86,.66,.52)],skeleton_horse:['horse',wash(1.7,1.68,1.5)],zombie_horse:['horse',wash(.6,1.1,.6)],fox:['wolf',c=>grey(c)>190?c:wash(1.6,.92,.45)(c)],ocelot:['cat',c=>grey(c)>175?c:wash(2,1.6,.85)(c)],cave_spider:['spider',wash(.55,.95,1.05)]}
const MEN={zombie:['zombie',null],husk:['zombie',wash(1.55,1.25,.86,.72)],drowned:['zombie',c=>[c[0]*.62,c[1]*1.02,Math.max(c[1]*.92,c[2])]],zombie_villager:['zombie',null],zombie_villager_v2:['zombie',null],skeleton:['skeleton',null],stray:['skeleton',c=>[c[0]*.82,c[1]*.93,c[2]*1.12]],bogged:['skeleton',c=>[c[0]*.78,c[1]*.92,c[2]*.66]],wither_skeleton:['skeleton',wash(.3,.29,.31)]}
const bones=()=>{const out=[];const add=(...a)=>out.push(...box(...a))
  add(2,-4,24,-4,8,8,8,[0,0]);add(1,-4,12,-2,8,12,4,[16,16]);add(3,4.5,12,-1,2,12,2,[40,16]);add(4,-6.5,12,-1,2,12,2,[40,16],{mirror:true});add(5,.9,0,-1,2,12,2,[0,16]);add(6,-2.9,0,-1,2,12,2,[0,16],{mirror:true});return out}
function skeletal(g){const s=dress({ink:g.ink,head_front:g.head_front,head_side:g.head_side,head_back:g.head_back,head_top:g.head_top,body_front:g.body_front,body_side:g.body_side,body_back:g.body_back,arm_outer:['.'],leg_outer:['.'],arm_front:['.'],leg_front:['.'],arm_top:['.']})
  for(const [n,x] of [['arm',40],['leg',0]]){for(let i=0;i<4;i++)s.put(g[n],g.ink,x+i*2,18);for(const i of [2,4])s.put(g[n].slice(0,2),g.ink,x+i,16)}return s}
// 자세 ------------------------------------------------------------------------
// 관절마다 [앞뒤로 숙임, 좌우로 돌림, 옆으로 기울임]과 옮긴 거리. 걷기, 웅크리기, 팔 휘두르기는 게임의 움직임을 따릅니다.
export function stance({step=0,amount=0,age=0,head=0,pitch=0,flags=0,hit=0,hold=false,left=false,reach=false}){
  const r=Array.from({length:8},()=>[0,0,0]),o=Array.from({length:8},()=>[0,0,0]),[,B,H,RA,LA,RL,LL]=r,c=step*.6662
  H[0]=flags&12?-PI/4:-pitch;H[1]=-head
  RA[0]=Math.cos(c+PI)*amount;LA[0]=Math.cos(c)*amount;RL[0]=Math.cos(c)*1.4*amount;LL[0]=Math.cos(c+PI)*1.4*amount
  if(flags&16){RA[0]-=PI/5;LA[0]-=PI/5;RL[0]=LL[0]=-1.4137;RL[1]=PI/10;LL[1]=-PI/10;RL[2]=.0785;LL[2]=-.0785}
  if(hold)RA[0]=RA[0]*.5-PI/10;if(left)LA[0]=LA[0]*.5-PI/10
  if(reach){RA[0]=LA[0]=-PI/2;RA[1]=-.1;LA[1]=.1}
  if(hit>0){
    const b=B[1]=Math.sin(Math.sqrt(hit)*PI*2)*.2,s=Math.sin(b),k=Math.cos(b);o[3]=[5-k*5,0,s*5];o[4]=[k*5-5,0,-s*5];RA[1]+=b;LA[1]+=b;LA[0]+=b
    const f=Math.sin((1-(1-hit)**4)*PI),g=Math.sin(hit*PI)*-(H[0]-.7)*.75;RA[0]-=f*1.2+g;RA[1]+=b*2;RA[2]+=Math.sin(hit*PI)*-.4
  }
  if(flags&1&&!(flags&12)){B[0]=.5;RA[0]+=.4;LA[0]+=.4;o[5][2]=o[6][2]=4;o[5][1]=o[6][1]=.2;o[2][1]=4.2;o[1][1]=3.2;o[3][1]+=3.2;o[4][1]+=3.2}
  if(flags&4){const t=step%26,w=Math.min(1,amount*1.4+.25);LA[0]=PI*w*(.55+.45*Math.cos(t/26*PI*2));RA[0]=LA[0];LA[2]=-w*1.1*Math.max(0,Math.sin(t/26*PI*2));RA[2]=-LA[2];LA[0]=-LA[0];RA[0]=-RA[0];RL[0]=.3*Math.cos(step*.3333);LL[0]=-RL[0]}
  const z=Math.cos(age*.09)*.05+.05,x=Math.sin(age*.067)*.05;RA[2]+=z;LA[2]-=z;RA[0]+=x;LA[0]-=x
  r[7]=[...B];o[7]=[...o[1]]
  return {r:r.map(v=>[-v[0],-v[1],v[2]]),o:o.map(v=>[-v[0],-v[1],v[2]])}
}
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
// 축 p에서 돌고 o만큼 옮긴 관절. back이 거짓이면 축을 원점으로 하는 행렬을 돌려줍니다.
export function joint(W,p,r,o,back=true){
  const [a,b,c]=r,A=Math.cos(a),D=Math.sin(a),C=Math.cos(b),E=Math.sin(b),F=Math.cos(c),G=Math.sin(c)
  const m=[F*C,G*C,-E, F*E*D-G*A,G*E*D+F*A,C*D, F*E*A+G*D,G*E*A-F*D,C*A],x=p[0]+(o?.[0]||0),y=p[1]+(o?.[1]||0),z=p[2]+(o?.[2]||0),[u,v,w]=back?p:[0,0,0]
  return mul(W,new Float32Array([m[0],m[1],m[2],0,m[3],m[4],m[5],0,m[6],m[7],m[8],0,x-m[0]*u-m[3]*v-m[6]*w,y-m[1]*u-m[4]*v-m[7]*w,z-m[2]*u-m[5]*v-m[8]*w,1]))
}
const NONE=[0,0,0]
export class Figures{
  constructor(gl){
    this.gl=gl;const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o}
    const link=(v,f,names)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));names.forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p}
    this.prog=link(VS,FS,['p','n','t','j']);this.u=Object.fromEntries(['vp','bone','skin','fog','rim','sun','me','lamp','lit','over','hurt'].map(n=>[n,gl.getUniformLocation(this.prog,n)]))
    this.dark=link(SVS,SFS,['p','q']);this.darkVP=gl.getUniformLocation(this.dark,'vp');this.darkRim=gl.getUniformLocation(this.dark,'rim');this.darkVAO=gl.createVertexArray();this.darkBuf=gl.createBuffer()
    gl.bindVertexArray(this.darkVAO);gl.bindBuffer(gl.ARRAY_BUFFER,this.darkBuf);gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);gl.bindVertexArray(null)
    this.cast=[];this.spots=[];this.made=new Map();this.looks=new Map()
  }
  once(key,make){if(!this.made.has(key))this.made.set(key,make());return this.made.get(key)}
  texture(w,h,d){const gl=this.gl,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,d);for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);return t}
  // 면 목록을 그래픽 장치에 올립니다. 그림 자리는 w×h 점 단위이고, 이미 0~1이면 1을 줍니다.
  model(quads,pivots,w=1,h=1,shift=[0,0,1,1]){
    const gl=this.gl,f=new Float32Array(quads.length*36),ix=new Uint32Array(quads.length*6);let n=0
    quads.forEach((q,i)=>{
      const [a,b,c,d]=q.p,x=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],y=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let v=[y[1]*x[2]-y[2]*x[1],y[2]*x[0]-y[0]*x[2],y[0]*x[1]-y[1]*x[0]];const l=Math.hypot(...v)||1;v=v.map(k=>k/l)
      // 그림이 이웃 칸으로 번지지 않게 가장자리를 아주 조금 안으로 당깁니다.
      const mx=(q.t[0][0]+q.t[2][0])/2,my=(q.t[0][1]+q.t[2][1])/2
      for(let k=0;k<4;k++){const t=q.t[k];f.set([...q.p[k],...v,((t[0]+(mx-t[0])*.008)/w)*shift[2]+shift[0],((t[1]+(my-t[1])*.008)/h)*shift[3]+shift[1],q.j],n);n+=9}
      ix.set([0,1,2,0,2,3].map(k=>k+i*4),i*6)
    })
    const vao=gl.createVertexArray(),vb=gl.createBuffer(),ib=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,f,gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW)
    ;[[3,0],[3,12],[2,24],[1,32]].forEach(([s,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,gl.FLOAT,false,36,o)});gl.bindVertexArray(null)
    return {vao,vb,ib,n:ix.length,pivots}
  }
  // 받은 스킨을 입힙니다. look: {id, png, slim, w, h, geo, cape, part}
  async wear(look){
    if(!look?.id||!look.png||this.looks.has(look.id))return this.looks.get(look?.id)
    const slot={ready:false};this.looks.set(look.id,slot)
    try{
      const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),img=await createImageBitmap(new Blob([bytes(look.png)],{type:'image/png'}),{premultiplyAlpha:'none',colorSpaceConversion:'none'})
      const cv=document.createElement('canvas');cv.width=img.width;cv.height=img.height;const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0)
      const d=new Uint8Array(g.getImageData(0,0,img.width,img.height).data.buffer);let model
      if(look.geo){const {pivots,quads}=spread(new Uint8Array(await new Response(new Blob([bytes(look.geo)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()));model=this.model(quads,pivots)}
      else model=this.model(human(look.slim),joints(look.slim),64,64,[0,0,1,look.part||1])
      const c=look.cape,cape=c&&this.model(box(7,-5,8,2,10,16,1,[0,0]).map(q=>({...q,p:q.p.map(([x,y,z])=>[-x,y,5-z])})),joints(false),64,32,c)
      Object.assign(slot,{model,cape,tex:this.texture(img.width,img.height,d),slim:!!look.slim,ready:true,arm:look.geo?6:look.slim?5.5:6})
      if(this.looks.size>40)for(const [k,v] of this.looks){if(v!==slot&&v.ready){this.gl.deleteTexture(v.tex);this.looks.delete(k);break}}
    }catch(e){this.looks.delete(look.id);throw e}
    return slot
  }
  // 스킨을 아직 못 받은 사람은 새로 그린 두 벌 가운데 하나를 입습니다.
  guest(n){const slim=n%2===1;return this.once('guest'+slim,()=>{const s=dress(PEOPLE[slim?'skin_b':'skin_a'],slim);return {ready:true,slim,arm:slim?5.5:6,model:this.model(human(slim),joints(slim),64,64),tex:this.texture(64,64,s.d)}})}
  man(name){const k=MEN[name];return k&&this.once('man'+name,()=>{const g=BEASTS[k[0]],thin=k[0]==='skeleton',s=thin?skeletal(g):dress(g);if(k[1])this.tint(s,k[1]);return {ready:true,arm:thin?5.5:6,model:this.model(thin?bones():human(),joints(false),64,64),tex:this.texture(64,64,s.d)}})}
  tint(s,fn){for(let i=0;i<s.d.length;i+=4)if(s.d[i+3]){const c=fn([s.d[i],s.d[i+1],s.d[i+2]]);for(let k=0;k<3;k++)s.d[i+k]=Math.max(0,Math.min(255,Math.round(c[k])))}}
  beast(name){
    const [base,fn]=ALIKE[name]||[name];if(!KINDS[base])return null
    const it=this.once('beast'+base,()=>{
      const k=KINDS[base](),g=BEASTS[k.art],s=new Sheet(128,128);for(const n in g)if(n!=='ink')s.add(n,g[n],g.ink)
      for(const n in g.ink)s.add('#'+n,[n+n,n+n],g.ink)
      const quads=k.boxes.flatMap(([j,x,y,z,w,h,d,F])=>{const at=n=>{const [u,v,a,b]=s.at[n];return {uv:[u,v],uv_size:[a,b]}},side=at(F.s),{uv:[u,v],uv_size:[a,b]}=side;return box(j,x,y,z,w,h,d,{north:at(F.f),south:at(F.b||F.f),east:side,west:{uv:[u+a,v],uv_size:[-a,b]},up:at(F.t),down:at(F.u||F.t)})})
      return {...k,sheet:s,model:this.model(quads,k.pivots,128,128)}
    })
    return this.once('coat'+name,()=>{const s={d:it.sheet.d.slice()};if(fn)this.tint(s,fn);return {...it,tex:this.texture(128,128,s.d)}})
  }
  metal(n){const t=PEOPLE.metal[n];return t&&this.once('metal'+n,()=>this.texture(64,64,plates(t.map(h=>[0,2,4].map(k=>parseInt(h.slice(k,k+2),16)))).d))}
  plate(k){return this.once('plate'+k,()=>this.model(suit()[k],joints(false),64,64))}
  // 그리기 목록 ------------------------------------------------------------------
  put(model,tex,bones,{lit=[1,0],over=null,hurt=0}={}){this.cast.push({model,tex,bones,lit,over,hurt})}
  pose(W,pivots,r=[],o=[]){const m=new Float32Array(16*BONES);for(let i=0;i<BONES;i++)m.set(i<pivots.length?joint(W,pivots[i],r[i]||NONE,o[i]):W,i*16);return m}
  // 사람 한 명. who는 wear/guest/man이 준 것, gear는 [손, 왼손, 투구, 흉갑, 각반, 장화]. 오른손과 왼손의 행렬을 돌려줍니다.
  human(W,who,s,gear,style){
    const {r,o}=stance({...s,hold:!!gear?.[0],left:!!gear?.[1]}),P=who.model.pivots;this.put(who.model,who.tex,this.pose(W,P,r,o),style)
    const plain=joints(false);let suitPose
    const names=[['helmet',gear?.[2]],['chest',gear?.[3]],['legs',gear?.[4]],['boots',gear?.[5]]]
    for(const [k,n] of names){const t=n&&!/elytra|pumpkin|head$|skull/.test(n)&&this.metal(n.split('_')[0]);if(t)this.put(this.plate(k),t,suitPose??=this.pose(W,plain,r,o),style)}
    const wings=/elytra$/.test(gear?.[3]||'')
    if(wings){
      const fly=s.flags&8,low=s.flags&1,t=this.once('wing',()=>{const S=new Sheet(64,64),g=PEOPLE.gear;S.add('w',g.elytra,g.ink);return {tex:this.texture(64,64,S.d),model:this.model([0,1].flatMap(j=>box(j,j?-9:0,3.5,2.3,9,20,1.2,{north:{uv:j?[0,0]:[10,0],uv_size:[j?10:-10,20]},south:{uv:j?[10,0]:[0,0],uv_size:[j?-10:10,20]}})),[[.5,23.5,2.3],[-.5,23.5,2.3]],64,64)}})
      // 접으면 등에 모이고, 날 때는 양옆으로 활짝 폅니다.
      const a=fly?-.3:low?-.55:-.2,z=fly?1.15:low?.12:-.1;this.put(t.model,t.tex,this.pose(W,t.model.pivots,[[a+r[1][0],0,z],[a+r[1][0],0,-z]],[o[1],o[1]]),style)
    }else if(who.cape){const k=Math.min(1.1,.1+s.amount*.55+(s.fall||0));r[7]=[r[1][0]+k+Math.sin(s.age*.09)*.02,0,0];this.put(who.cape,who.tex,this.pose(W,P,r,o),style)}
    const hand=(j,k)=>joint(W,P[j],r[j],[o[j][0]+0,o[j][1],o[j][2]],false).map((v,i,m)=>i>11&&i<15?v+m[i-12]*(k*(who.arm-5)):v)
    return {right:hand(3,1),left:hand(4,-1)}
  }
  shield(q,style){const t=this.once('shield',()=>{const S=new Sheet(64,32),g=PEOPLE.gear;S.add('f',g.shield_front,g.ink);S.add('b',g.shield_back,g.ink);return {tex:this.texture(64,32,S.d),model:this.model([...box(0,-1,-11,-6,1,22,12,{west:{uv:[0,0],uv_size:[12,22]},east:{uv:[12,0],uv_size:[12,22]},up:{uv:[2,1],uv_size:[8,1]},down:{uv:[5,20],uv_size:[2,1]},north:{uv:[1,2],uv_size:[1,12]},south:{uv:[1,2],uv_size:[1,12]}})],[[0,0,0]],64,32)}});this.put(t.model,t.tex,this.pose(q,t.model.pivots),style)}
  // 네발짐승과 거미
  animal(W,it,{step=0,amount=0,age=0,head=0,pitch=0,flags=0},style){
    const r=Array.from({length:BONES},()=>[0,0,0]),c=step*.6662;r[1]=[pitch-(it.neck||0),head,0]
    if(it.spider)for(let i=0;i<8;i++){const k=i%2?-1:1,q=i>>1,z=[.7854,.5812,.5812,.7854][q],y=[-.7854,-.3927,.3927,.7854][q],w=[0,PI,PI/2,PI*1.5][q],a=-Math.abs(Math.cos(c*2+w)*.4)*amount,b=Math.abs(Math.sin(c+w)*.4)*amount;r[2+i]=[0,k*(y+a),k*(-z+b)]}
    else{for(let i=0;i<4;i++)r[2+i]=[Math.cos(c+(i===0||i===3?0:PI))*(it.wing?1.4:1.2)*amount,0,0];if(it.tail)r[6]=[it.tail+amount*.4,Math.sin(age*.12)*.1+Math.cos(c)*.25*amount,0];if(it.wing){const f=flags&256?Math.abs(Math.sin(age*.9))*1.2:0;r[7]=[0,0,f];r[8]=[0,0,-f]}}
    this.put(it.model,it.tex,this.pose(W,it.pivots,r),style)
  }
  // 발밑 그림자: [가운데 x, 바닥 y, z, 반지름, 진하기] 와 겹치는 칸들
  spot(x,z,r,cells){this.spots.push([x,z,r,cells])}
  render(env){
    const gl=this.gl,u=this.u,cast=this.cast
    if(cast.length){
      gl.useProgram(this.prog);gl.disable(gl.CULL_FACE);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.activeTexture(gl.TEXTURE1);gl.uniform1i(u.skin,1)
      gl.uniformMatrix4fv(u.vp,false,env.vp);gl.uniform3fv(u.fog,env.fog);gl.uniform4fv(u.rim,env.rim);gl.uniform3fv(u.sun,env.sun);gl.uniform3fv(u.me,env.me);gl.uniform1f(u.lamp,env.lamp)
      for(const c of cast){gl.bindTexture(gl.TEXTURE_2D,c.tex);gl.uniformMatrix4fv(u.bone,false,c.bones);gl.uniform2fv(u.lit,c.lit);gl.uniform4fv(u.over,c.over||[0,0,0,0]);gl.uniform1f(u.hurt,c.hurt);gl.bindVertexArray(c.model.vao);gl.drawElements(gl.TRIANGLES,c.model.n,gl.UNSIGNED_INT,0)}
    }
    if(this.spots.length){
      const f=[];for(const [x,z,r,cells] of this.spots)for(const [a,b,c,d,y,k] of cells){const v=(X,Z)=>f.push(X,y+.012,Z,(X-x)/r,(Z-z)/r,k);v(a,b);v(a,d);v(c,d);v(a,b);v(c,d);v(c,b)}
      gl.useProgram(this.dark);gl.uniformMatrix4fv(this.darkVP,false,env.vp);gl.uniform4fv(this.darkRim,env.rim);gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)
      gl.bindVertexArray(this.darkVAO);gl.bindBuffer(gl.ARRAY_BUFFER,this.darkBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(f),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,f.length/6);gl.depthMask(true);gl.disable(gl.BLEND)
    }
    gl.bindVertexArray(null);gl.activeTexture(gl.TEXTURE0);this.cast=[];this.spots=[]
  }
}
