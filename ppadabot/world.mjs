// 빠다봇 주변을 입체로 보여 줍니다. 외부 라이브러리 없이 WebGL2만 씁니다.
import {look,sheet,LAYERS,N} from './blocks.mjs?v=90310bac8e'
const FLAT=LAYERS.indexOf('flat'),STRIDE=24
const VS=`#version 300 es
uniform mat4 vp;uniform float time;uniform float wave;
in vec3 p;in vec4 a;in vec4 c1;in vec4 c2;
out vec2 uv;out vec3 w;flat out int layer;out float sky;out vec3 k1;out vec3 k2;out float torch;flat out float glow;
void main(){w=p;uv=a.xy*255./240.;layer=int(a.z*255.+.5);sky=a.w;k1=c1.rgb;k2=c2.rgb;torch=c1.a;glow=c2.a;
 vec3 q=p;q.y+=wave*sin(time*1.7+p.x*.9+p.z*.7)*.035;gl_Position=vp*vec4(q,1.);}`
const FS=`#version 300 es
precision highp float;precision highp int;precision mediump sampler2DArray;
uniform sampler2DArray tex;uniform vec3 fog;uniform vec4 rim;uniform vec3 sun;uniform vec4 hole;uniform vec3 me;uniform float lamp;uniform float alpha;
in vec2 uv;in vec3 w;flat in int layer;in float sky;in vec3 k1;in vec3 k2;in float torch;flat in float glow;
out vec4 o;
void main(){
 vec4 t=texture(tex,vec3(uv,float(layer)));
 if(t.a<.5)discard;
 if(w.y>me.y+1.25&&gl_FragCoord.z<hole.w){
  float d=distance(gl_FragCoord.xy,hole.xy)/hole.z;ivec2 g=ivec2(gl_FragCoord.xy)&1;
  if(d<.8||(d<1.&&(g.x+g.y)%2==0))discard;
 }
 vec3 base=mix(k1,k2,t.g)*(t.r*1.275);
 float near=lamp*clamp(1.15-distance(w,me+vec3(0.,1.,0.))/13.,0.,1.);
 vec3 light=max(max(sun*sky,vec3(1.,.8,.52)*torch),vec3(1.,.93,.8)*near*sky);
 vec3 c=base*max(light,vec3(glow));
 float f=smoothstep(rim.z,rim.w,distance(w.xz,rim.xy));
 o=vec4(mix(c,fog,f),alpha*(1.-f*step(alpha,.99)));
}`
// 하늘: 지평선은 안개색, 위로 갈수록 하늘색. 네모난 해와 달, 별, 구름도 여기서 계산해 그립니다.
const SKYV=`#version 300 es
out vec2 q;void main(){q=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(q,1.,1.);}`
const SKYF=`#version 300 es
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
  if(a>0.&&max(abs(p.x),abs(p.y))<.11)c=mix(vec3(1.,.97,.78),vec3(1.),step(max(abs(p.x),abs(p.y)),.075));
  else if(a>0.&&max(abs(p.x),abs(p.y))<.17)c+=vec3(.16,.13,.05);
  if(a<0.&&max(abs(p.x),abs(p.y))<.075){vec2 m=floor((p+.075)/.01875);c=mix(c,vec3(.86,.88,.93)-.16*step(.62,h(m)),.25+.75*night);}
  if(d.y>.015){float l=(192.-eye.y)/d.y;vec2 w=eye.xz+d.xz*l+vec2(time*.9,0.),i=floor(w/12.);float n=h(floor(i/3.))*.55+h(i)*.45;
   if(n>.6)c=mix(c,mix(vec3(1.),top*.5+.12,night),.78*(1.-smoothstep(260.,900.,l)));}
 }
 o=vec4(c,1.);
}`
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
const lerp=(a,b,t)=>a+(b-a)*t,turn=(a,b,t)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const hue=n=>{let h=7;for(const c of n)h=(h*33+c.charCodeAt(0))>>>0;return h}
const hex=h=>[h>>16,h>>8&255,h&255]
// 면마다: 방향, 네 꼭짓점, 무늬 좌표, 기본 밝기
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
const DIRS=[[0,-1,'n'],[0,1,'s'],[1,0,'e'],[-1,0,'w']]
// 블록의 쓰임. 봇의 길 찾기와 같은 기준입니다: 지나갈 수 있음, 딛고 설 수 있음, 물, 뜨거움, 막힘(잎, 울타리, 문, 포털).
const OPEN=0,FLOOR=1,WET=2,HOT=3,SHUT=4
export function usage(name){
  const n=name.split('#')[0],b=look(name)
  if(/^((flowing_)?lava|(soul_)?(fire|campfire)|magma(_block)?|powder_snow|cactus)$/.test(n))return HOT
  if(b?.water)return WET
  if(!b&&!/^(barrier|unknown)$/.test(n)||/^(cross|rows|plate)$/.test(b?.shape)&&!/bamboo$|azalea$|pitcher_crop$|shelf_mushroom$/.test(n)||
    /torch$|^(ladder|snow_layer|lever|(glow_)?frame|(crimson|warped)_(roots|fungus)|nether_sprouts|leaf_litter)$|(?<!hanging)_sign$|(pressure_plate|button)$/.test(n))return OPEN
  return !b||b.leaf||b.link||/^(post|small)$/.test(b.shape)||/door$|gate$|portal|^web$/.test(n)?SHUT:FLOOR
}
const BOX={low:[0,0,0,1,.94,1],half:[0,0,0,1,.5,1],thin:[0,0,0,1,.1,1],post:[.36,0,.36,.64,1,.64],small:[.25,0,.25,.75,.6,.75],inset:[.06,0,.06,.94,.9,.94]}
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
    b[q+12]=u*240;b[q+13]=v*240;b[q+14]=layer;b[q+15]=clamp(sky,0,1)*255
    b[q+16]=c1[0];b[q+17]=c1[1];b[q+18]=c1[2];b[q+19]=clamp(torch,0,1)*255
    b[q+20]=c2[0];b[q+21]=c2[1];b[q+22]=c2[2];b[q+23]=clamp(glow,0,1)*255
    return this.nv++
  }
  quad(flip){const s=this.nv-4,i=this.i;let n=this.ni;if(flip){i[n++]=s+1;i[n++]=s+2;i[n++]=s+3;i[n++]=s+1;i[n++]=s+3;i[n++]=s}else{i[n++]=s;i[n++]=s+1;i[n++]=s+2;i[n++]=s;i[n++]=s+2;i[n++]=s+3}this.ni=n}
}
export async function unpack(world){
  const raw=Uint8Array.from(atob(world.d),c=>c.charCodeAt(0)),size=world.s[0]*world.s[1]*world.s[2]
  const v=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())
  if(v.length!==size)throw Error('지형 크기가 맞지 않습니다')
  return {o:world.o,s:world.s,p:world.p,v}
}
export class Scene{
  constructor(canvas,{onpick=()=>{},tags}={}){
    Object.assign(this,{canvas,onpick,tags,cam:{yaw:.72,pitch:.8,dist:22},goal:{yaw:.72,pitch:.8,dist:22},mode:'top',off:0,touched:-1e9,held:null,focus:null,insets:{l:0,r:0,t:0,b:0},people:new Map(),path:[],day:6000,dim:'overworld',labels:new Map(),busyUntil:0,cut:null,bubbles:new Map()})
    const gl=this.gl=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'})
    if(!gl)throw Error('이 브라우저는 입체 지도를 그리지 못합니다')
    this.build();this.input()
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true})
    canvas.addEventListener('webglcontextrestored',()=>{this.lost=false;this.build();if(this.land)this.mesh()})
    this.last=performance.now()
    const loop=now=>{this.raf=requestAnimationFrame(loop);if(!this.lost&&!document.hidden)this.frame(now)}
    this.raf=requestAnimationFrame(loop)
  }
  stop(){cancelAnimationFrame(this.raf);for(const l of this.labels.values())l.remove();this.labels.clear()}
  build(){
    const gl=this.gl,sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o}
    const p=this.prog=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS))
    ;['p','a','c1','c2'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p)
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
    this.u=Object.fromEntries(['vp','time','wave','tex','fog','rim','sun','hole','me','lamp','alpha'].map(n=>[n,gl.getUniformLocation(p,n)]))
    const q=this.skyProg=gl.createProgram();gl.attachShader(q,sh(gl.VERTEX_SHADER,SKYV));gl.attachShader(q,sh(gl.FRAGMENT_SHADER,SKYF));gl.linkProgram(q)
    if(!gl.getProgramParameter(q,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(q))
    this.su=Object.fromEntries(['fog','top','rt','up','dir','lens','eye','ang','night','time','open'].map(n=>[n,gl.getUniformLocation(q,n)]));this.blank=gl.createVertexArray()
    gl.bindTexture(gl.TEXTURE_2D_ARRAY,this.tex=gl.createTexture())
    gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RGBA8,N,N,LAYERS.length,0,gl.RGBA,gl.UNSIGNED_BYTE,sheet());gl.generateMipmap(gl.TEXTURE_2D_ARRAY)
    gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.NEAREST_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAX_LEVEL,3)
    const vao=()=>{const o={vao:gl.createVertexArray(),vb:gl.createBuffer(),ib:gl.createBuffer(),n:0};gl.bindVertexArray(o.vao);gl.bindBuffer(gl.ARRAY_BUFFER,o.vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,o.ib)
      gl.vertexAttribPointer(0,3,gl.FLOAT,false,STRIDE,0);for(let i=1;i<4;i++)gl.vertexAttribPointer(i,4,gl.UNSIGNED_BYTE,true,STRIDE,8+i*4);for(let i=0;i<4;i++)gl.enableVertexAttribArray(i);return o}
    this.solid=vao();this.fluid=vao();this.moving=vao();gl.bindVertexArray(null)
    this.m={solid:new Mesh(),fluid:new Mesh(),moving:new Mesh()}
  }
  upload(o,m,usage){const gl=this.gl;gl.bindVertexArray(o.vao);gl.bindBuffer(gl.ARRAY_BUFFER,o.vb);gl.bufferData(gl.ARRAY_BUFFER,m.b.subarray(0,m.nv*STRIDE),usage);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m.i.subarray(0,m.ni),usage);o.n=m.ni}
  // 지형 -----------------------------------------------------------------------
  setLand(land){this.land=land;this.looks=land.p.map(look);this.uses=land.p.map(usage);const n=land.s[0]*land.s[2],v=land.v;this.bare=new Uint8Array(n).fill(1);for(let i=0;i<v.length;i++)if(v[i])this.bare[i%n]=0;this.mesh();this.wake(300)}
  roof(){ // 봇 머리 위가 막혀 있으면 지붕과 천장을 걷어 냅니다.
    const L=this.land,m=this.focus||this.spot
    if(!L||!m||this.mode!=='top')return null
    const [W,H,D]=L.s,x=Math.floor(m[0])-L.o[0],z=Math.floor(m[2])-L.o[2],y=Math.round(m[1])-L.o[1]
    if(x<0||z<0||x>=W||z>=D)return null
    for(let j=y+2;j<H;j++)if(this.looks[L.v[x+z*W+j*W*D]]?.solid)return y+1
    return null
  }
  mesh(){
    const {o,s:[W,H,D],v}=this.land,looks=this.looks,S=this.m.solid,F=this.m.fluid,WD=W*D;S.clear();F.clear()
    const cut=this.cut=this.roof(),top=cut===null?H-1:Math.min(H-1,cut)
    const at=(x,y,z)=>x<0||z<0||x>=W||z>=D||y>top?null:y<0?undefined:looks[v[x+z*W+y*WD]]
    const full=(x,y,z)=>{const b=at(x,y,z);return b===undefined||!!b?.solid}
    const cover=new Int16Array(WD).fill(-1),leafy=new Int16Array(WD).fill(-1),lights=[]
    for(let i=0;i<WD;i++)for(let y=top;y>=0;y--){const b=looks[v[i+y*WD]];if(b?.solid){cover[i]=y;break}if(b?.leaf&&leafy[i]<0)leafy[i]=y}
    for(let y=0;y<=top;y++)for(let i=0;i<WD;i++){const b=looks[v[i+y*WD]];if(b?.light&&lights.length<60)lights.push([i%W+.5,y+.5,Math.floor(i/W)+.5,b.light])}
    const open=cut!==null
    const sky=(x,y,z)=>{if(x<0||z<0||x>=W||z>=D||open)return 1;const i=x+z*W;return y<=cover[i]?.5:y<=leafy[i]?.7:1}
    const torch=(x,y,z)=>{let m=0;for(const l of lights){const d=Math.abs(l[0]-x)+Math.abs(l[1]-y)+Math.abs(l[2]-z);if(d<l[3])m=Math.max(m,1-d/l[3])}return m*m*.4+m*.6}
    const X=o[0],Y=o[1],Z=o[2],shade=[.5,.7,.86,1]
    for(let y=0;y<=top;y++)for(let z=0;z<D;z++)for(let x=0;x<W;x++){
      const b=looks[v[x+z*W+y*WD]]
      if(!b)continue
      if(b.shape==='fluid'){
        const up=at(x,y+1,z)?.water,h=up?1:b.deep&&b.deep<8?.88-b.deep*.11:.88
        for(const f of FACES){
          if(f.s===2)continue
          const nb=at(x+f.n[0],y+f.n[1],z+f.n[2]),edge=x+f.n[0]<0||z+f.n[2]<0||x+f.n[0]>=W||z+f.n[2]>=D
          if(nb?.water&&(up||f.n[1]||(nb.deep||0)<=(b.deep||0))||nb?.solid||f.n[1]&&up||edge)continue
          F.room(4,6);const l=f.l*sky(x+f.n[0],y+f.n[1],z+f.n[2]),t=torch(x+.5,y+1,z+.5)
          f.v.forEach((c,i)=>F.vertex(X+x+c[0],Y+y+c[1]*h,Z+z+c[2],f.t[i][0],f.t[i][1],b.tex[0],l,b.c1,t,b.c2,0));F.quad()
        }
        continue
      }
      if(b.shape==='cross'){
        const l=sky(x,y,z)*.98,t=torch(x+.5,y+.5,z+.5),j=((x+X)*7+(z+Z)*13&3)*.05-.08
        for(const [ax,az,bx,bz] of [[.12,.12,.88,.88],[.88,.12,.12,.88]]){
          S.room(8,12)
          for(const side of [0,1]){const p=side?[[bx,1,bz],[bx,0,bz],[ax,0,az],[ax,1,az]]:[[ax,1,az],[ax,0,az],[bx,0,bz],[bx,1,bz]]
            p.forEach((c,i)=>S.vertex(X+x+c[0]+j,Y+y+c[1]*.95,Z+z+c[2]+j,FACES[1].t[i][0],FACES[1].t[i][1],b.tex[0],l,b.c1,t,b.c2,b.glow||0));S.quad()}
        }
        continue
      }
      if(b.shape==='rows'){ // 작물은 우물 정 자로 선 네 장
        const l=sky(x,y,z)*.98,t=torch(x+.5,y+.5,z+.5),h=Math.min(1,b.tall),low=Y+y-.06
        for(const [ax,az,bx,bz] of [[.25,0,.25,1],[.75,0,.75,1],[0,.25,1,.25],[0,.75,1,.75]]){
          S.room(8,12)
          for(const side of [0,1]){const A=side?[bx,bz]:[ax,az],B=side?[ax,az]:[bx,bz]
            ;[[A,h],[A,0],[B,0],[B,h]].forEach(([p,v],i)=>S.vertex(X+x+p[0],low+v,Z+z+p[1],i<2?0:1,v?0:1,b.tex[0],l,b.c1,t,b.c2,0));S.quad()}
        }
        continue
      }
      if(b.shape==='boxes'||b.shape==='link'){
        let list=b.boxes
        if(b.link){
          const k=LINK[b.link];list=[k.post]
          for(const [dx,dz] of DIRS){
            const nb=at(x+dx,y,z+dz);if(!nb||!(nb.solid||nb.link===b.link||b.link==='fence'&&nb.link==='wall'||nb.clear))continue
            for(const [w,lo,hi] of k.arm)list.push(dx?[dx>0?.5:0,lo,w,dx>0?1:.5,hi,1-w]:[w,lo,dz>0?.5:0,1-w,hi,dz>0?1:.5])
          }
        }
        const own=sky(x,y,z)
        for(const q of list)for(const f of FACES){
          const edge=f.n[0]>0?q[3]===1:f.n[0]<0?q[0]===0:f.n[1]>0?q[4]===1:f.n[1]<0?q[1]===0:f.n[2]>0?q[5]===1:q[2]===0,nb=edge?at(x+f.n[0],y+f.n[1],z+f.n[2]):null
          if(edge&&(nb===undefined||nb?.solid))continue
          S.room(4,6);const l=f.l*(edge?Math.max(own,sky(x+f.n[0],y+f.n[1],z+f.n[2])):own)
          f.v.forEach(c=>{const px=c[0]?q[3]:q[0],py=c[1]?q[4]:q[1],pz=c[2]?q[5]:q[2];S.vertex(X+x+px,Y+y+py,Z+z+pz,f.n[0]?pz:px,f.n[1]?pz:1-py,b.tex[f.s?1:0],l,b.c1,torch(x+px,y+py,z+pz),b.c2,b.glow||0)})
          S.quad()
        }
        continue
      }
      if(b.shape==='plate'){
        S.room(4,6);const l=sky(x,y,z);FACES[0].v.forEach((c,i)=>S.vertex(X+x+c[0],Y+y+.05,Z+z+c[2],FACES[0].t[i][0],FACES[0].t[i][1],b.tex[0],l,b.c1,0,b.c2,0));S.quad();continue
      }
      const box=BOX[b.shape],capped=cut!==null&&y===top&&y+1<H&&b.solid&&looks[v[x+z*W+(y+1)*WD]]?.solid
      for(const f of FACES){
        if(f.s===2&&cut!==null)continue
        const nx=x+f.n[0],ny=y+f.n[1],nz=z+f.n[2],nb=at(nx,ny,nz)
        if(!box){
          if(nb===undefined||nb?.solid)continue
          if((b.leaf||b.clear)&&nb===b)continue
          if(b.leaf&&nb?.leaf)continue
        }else if(b.shape!=='post'&&b.shape!=='small'&&b.shape!=='inset'&&f.n[1]===0&&(nb?.solid||nb===b))continue
        S.room(4,6)
        const end=b.axis?b.axis==='x'?!!f.n[0]:!!f.n[2]:f.s!==1,face=b.front&&f.s===1&&f.n[0]+','+f.n[2]!=={n:'0,-1',s:'0,1',e:'1,0',w:'-1,0'}[b.front]?b.plain:b.tex[b.axis?end?0:1:f.s===2&&!b.top2?1:f.s?f.s===2?0:1:0],top1=b.axis?end:f.s===0||f.s===2&&!!b.top2,vary=box?1:.955+((x+X)*73856093^(y+Y)*19349663^(z+Z)*83492791)%97/97*.045,c1=top1&&b.top?b.top:b.c1,c2=top1&&b.top2?b.top2:b.c2,ao=[3,3,3,3]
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
    if(capped&&f.s===0)S.vertex(X+x+px,Y+y+py,Z+z+pz,.5,.5,FLAT,.3,[52,54,62],0,[52,54,62],0)
          else S.vertex(X+x+px,Y+y+py,Z+z+pz,f.t[i][0],tv,face,light*lit,c1,torch(x+px,y+py,z+pz)*(light/f.l*.5+.5),c2,b.glow||0)
        })
        S.quad(ao[0]+ao[2]<ao[1]+ao[3])
      }
    }
    this.upload(this.solid,S,this.gl.STATIC_DRAW);this.upload(this.fluid,F,this.gl.STATIC_DRAW)
  }
  // 움직이는 것 -----------------------------------------------------------------
  setLive(live,gap){
    const now=performance.now(),seen=new Set(['me'])
    const put=(key,x,y,z,yaw,pitch,flags,info)=>{
      let p=this.people.get(key)
      const pos=[x,y,z]
      if(!p)this.people.set(key,p={at:pos,from:pos,to:pos,yaw,pitch,fy:yaw,fp:pitch,body:yaw,phase:0,pace:0,born:now})
      if(Math.hypot(p.to[0]-x,p.to[1]-y,p.to[2]-z)>9)p.at=pos
      Object.assign(p,{from:[...p.at],to:pos,fy:p.yaw,ty:yaw,fp:p.pitch,tp:pitch,t0:now,span:clamp(gap||now-(p.t0||now),120,1500)*1.08,flags,...info})
    }
    const m=live.me;put('me',m[0],m[1],m[2],m[3],m[4],m[5]||0,{kind:'bot',name:this.botName||'빠다봇',dig:live.dig})
    for(const [id,kind,name,x,y,z,yaw,flags] of live.e||[]){seen.add(String(id));put(String(id),x,y,z,yaw,0,flags||0,{kind,name})}
    for(const [k] of this.people)if(!seen.has(k)){this.people.delete(k);this.labels.get(k)?.remove();this.labels.delete(k)}
    this.path=live.path||[];if(Number.isFinite(live.day))this.day=live.day;if(live.dim)this.dim=live.dim
    this.spot=[m[0],m[1],m[2]]
    if(this.land&&this.roof()!==this.cut)this.mesh()
    this.wake((gap||400)+400)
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
      const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);this.pixels={d:g.getImageData(0,0,64,64).data,slim:!!s.slim};this.wake(300)
    }catch{this.skinKey=''}
  }
  // 상자 하나를 스킨 그림의 (u,v) 자리로 덮습니다. w,h,d는 그림 점 수, grow는 겉옷이 떠 있는 두께입니다.
  cloth(mat,cx,cy,cz,w,h,d,u,v,grow=0){
    const M=this.m.moving,P=this.pixels.d,U=.0586,gw=w+grow*2,gh=h+grow*2,gd=d+grow*2
    const sides=[[0,u+d,v,w,d,(i,j)=>[1-i/w,0,1-j/d]],[5,u+d+w,v,w,d,(i,j)=>[1-i/w,0,1-j/d]],[3,u,v+d,d,h,(i,j)=>[0,1-j/h,1-i/d]],[1,u+d,v+d,w,h,(i,j)=>[1-i/w,1-j/h,0]],[4,u+d+w,v+d,d,h,(i,j)=>[0,1-j/h,i/d]],[2,u+d*2+w,v+d,w,h,(i,j)=>[i/w,1-j/h,0]]]
    for(const [name,su,sv,nw,nh,at] of sides){
      const f=this.faceOf[name],ax=f.n[0]?0:f.n[1]?1:2
      for(let j=0;j<nh;j++)for(let i=0;i<nw;i++){
        const o=((sv+j)*64+su+i)*4;if(P[o+3]<128)continue
        const a=at(i,j),b=at(i+1,j+1),lo=[0,1,2].map(k=>Math.min(a[k],b[k])),hi=[0,1,2].map(k=>Math.max(a[k],b[k])),c=[P[o],P[o+1],P[o+2]]
        M.room(4,6)
        f.v.forEach(q=>{const r=[0,1,2].map(k=>k===ax?q[k]:q[k]?hi[k]:lo[k]),px=(cx+(r[0]-.5)*gw)*U,py=(cy+(r[1]-.5)*gh)*U,pz=(cz+(r[2]-.5)*gd)*U
          M.vertex(mat[0]*px+mat[4]*py+mat[8]*pz+mat[12],mat[1]*px+mat[5]*py+mat[9]*pz+mat[13],mat[2]*px+mat[6]*py+mat[10]*pz+mat[14],.5,.5,FLAT,lerp(f.l,1,.35),c,0,c,0)})
        M.quad()
      }
    }
  }
  get faceOf(){return this._faces??=[FACES.find(f=>f.n[1]>0),FACES.find(f=>f.n[2]<0),FACES.find(f=>f.n[2]>0),FACES.find(f=>f.n[0]>0),FACES.find(f=>f.n[0]<0),FACES.find(f=>f.n[1]<0)]}
  person(p,now){
    const [x,y,z]=p.at,sneak=p.flags&1,Tr=(x,y,z)=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1])
    const Ry=a=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1])},Rx=a=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1])}
    const root=mul(Tr(x,y,z),Ry(p.body)),swing=Math.sin(p.phase)*Math.min(1,p.pace/3.2)*.75,part=(m,px,py,pz,ang,fn)=>fn(mul(mul(m,Tr(px,py,pz)),Rx(ang)))
    const h=hue(p.name||p.kind)
    const U=.0586 // 게임 그림 한 점의 크기. 사람 키 32점이 1.875칸입니다.
    if(p.kind==='animal'||p.kind==='mob4'){
      // [몸 폭, 높이, 길이, 다리 길이, 다리 굵기, 머리 폭, 높이, 길이, 머리 올림]
      const D={cow:[12,10,18,12,4,8,8,6,4],mooshroom:[12,10,18,12,4,8,8,6,4],pig:[10,8,16,6,4,8,8,8,2],sheep:[11,11,17,10,4,6,6,8,5],chicken:[6,6,8,5,1,4,6,3,7],wolf:[6,6,14,8,2,6,6,5,3],fox:[6,6,11,5,2,8,6,6,1],cat:[4,6,14,5,2,5,4,5,3],ocelot:[4,6,14,5,2,5,4,5,3],rabbit:[5,5,8,3,2,5,4,5,4],goat:[9,11,16,8,3,5,7,8,6],horse:[10,10,22,13,4,6,5,13,9],donkey:[10,10,20,11,4,6,5,12,8]}[p.name]||[10,9,16,9,4,8,8,7,3]
      const c=hex({cow:0x4a372b,mooshroom:0xa32c22,pig:0xf0a5a2,sheep:0xeceae4,wolf:0xd2cdc6,cat:0xb08a5c,ocelot:0xd9b45c,horse:0x8a5a32,donkey:0x7a6a5a,goat:0xd8d2c4,rabbit:0xa98a6a,chicken:0xf4f4f0,fox:0xd8742a}[p.name]||[0x9a8f80,0x7f8a78,0x8f7f8f][h%3]),skin=p.name==='sheep'?hex(0xcbb29a):c
      const [w,t,l,leg,th,hw,hh,hl,lift]=D.map(v=>v*U),two=p.name==='chicken',feet=two?hex(0xd9a441):skin.map(v=>v*.82)
      for(const [a,b,k] of two?[[-1,0,1],[1,0,-1]]:[[-1,-1,1],[1,-1,-1],[-1,1,-1],[1,1,1]])part(root,a*(w/2-th/2),leg,b*(l/2-th*.8),swing*k*.8,m=>this.box(m,0,-leg/2,0,th,leg,th,feet))
      this.box(root,0,leg+t/2,0,w,t,l,c)
      if(/cow|mooshroom/.test(p.name)){this.box(root,-w*.2,leg+t*.72,l*.12,w*.62,t*.6,l*.3,hex(0xe6e1d8));this.box(root,w*.26,leg+t*.6,-l*.28,w*.52,t*.5,l*.2,hex(0xe6e1d8))}
      if(two){this.box(root,-w*.55,leg+t*.55,0,.04,t*.7,l*.7,c.map(v=>v*.93));this.box(root,w*.55,leg+t*.55,0,.04,t*.7,l*.7,c.map(v=>v*.93))}
      else if(!/sheep|pig|goat|rabbit/.test(p.name))this.box(root,0,leg+t*.6,l/2+.03,.07,t*.9,.07,c.map(v=>v*.85))
      part(root,0,leg+t+lift*.35,-l/2,0,m=>{
        const y=0,z=-hl/2-.02;this.box(m,0,y,z,hw,hh,hl,p.name==='sheep'?skin:c)
        if(p.name==='sheep')this.box(m,0,y+hh*.2,z+hl*.18,hw*1.18,hh*1.02,hl*.8,c)
        for(const e of [-1,1]){this.box(m,e*hw*.34,y+hh*.12,z-hl/2,hw*.17,hh*.14,.012,[250,250,250]);this.box(m,e*hw*.25,y+hh*.12,z-hl/2-.002,hw*.12,hh*.14,.012,[26,24,28])}
        if(p.name==='pig')this.box(m,0,y-hh*.12,z-hl/2-.03,hw*.5,hh*.36,.06,hex(0xe48a8a))
        if(two){this.box(m,0,y+hh*.02,z-hl/2-.05,hw*.9,hh*.28,.12,hex(0xe0a83a));this.box(m,0,y-hh*.28,z-hl/2-.03,hw*.4,hh*.26,.06,hex(0xc8322a))}
        if(/cow|mooshroom|goat/.test(p.name))for(const e of [-1,1])this.box(m,e*(hw/2+.02),y+hh*.5,z+hl*.1,.06,.17,.06,hex(0xd8d2c4))
        if(/wolf|fox|cat|ocelot|horse|donkey|rabbit/.test(p.name))for(const e of [-1,1])this.box(m,e*hw*.3,y+hh*.62,z+hl*.3,hw*.24,p.name==='rabbit'?hh*1.1:hh*.34,.05,c.map(v=>v*.9))
      })
      return
    }
    if(p.kind==='item'){const m=mul(Tr(x,y+.25+Math.sin(now/400)*.06,z),Ry(now/700));const c=look(p.name)?.c1||[220,220,220];this.box(m,0,0,0,.28,.28,.28,c);return}
    const foe=p.kind==='foe',bot=p.kind==='bot'
    const skin=foe?hex({zombie:0x5f7f4f,husk:0x9a865c,drowned:0x4f8a86,skeleton:0xc9c9c2,stray:0xaebcc0,creeper:0x5aa84f,spider:0x37302e,cave_spider:0x1f3c44,enderman:0x1b1b22,witch:0x8a6f86,pillager:0x8f9a9a,vindicator:0x8f9a9a,phantom:0x4a5690,slime:0x74b85c}[p.name]||0x7d6f6f):hex([0xe8bd97,0xd9a679,0xb98056,0xf0cba8][h%4])
    if(foe&&/spider|slime|silverfish|phantom|magma/.test(p.name)){this.box(root,0,.42,0,.9,.6,1,skin);this.box(root,0,.5,-.6,.5,.42,.4,skin.map(v=>v*1.1));this.box(root,-.12,.55,-.81,.08,.08,.02,[210,60,50]);this.box(root,.12,.55,-.81,.08,.08,.02,[210,60,50]);return}
    const shirt=bot?hex(0x2f78c4):foe?skin.map(v=>v*.78):hex([0x3f8f7c,0x9a4d6a,0x5a62b8,0xb07a35,0x5c8a3f,0x8a5bb0][h%6]),pants=bot?hex(0x33435c):foe?skin.map(v=>v*.62):hex([0x3a3f58,0x54463c,0x2f4a4a][h%3]),lean=sneak?.5:0,low=sneak?-.2:0,thin=/skeleton|stray|bogged/.test(p.name),aw=(thin?2:4)*U
    const leg=(k,ang)=>part(root,k*1.95*U,12*U,sneak?.22:0,ang,m=>{this.box(m,0,-4.5*U,0,aw,9*U,aw,pants);this.box(m,0,-10.5*U,0,aw+.004,3*U,aw+.004,foe?skin.map(v=>v*.7):[54,50,50])})
    if(bot&&this.pixels){
      const aw=this.pixels.slim?3:4,dig=p.dig?1.1+Math.sin(now/90)*.75:-swing*.9,limb=(k,ang)=>part(root,k*2*U,12*U,sneak?.22:0,ang,m=>{this.cloth(m,0,-6,0,4,12,4,k>0?0:16,k>0?16:48);this.cloth(m,0,-6,0,4,12,4,0,k>0?32:48,.25)})
      limb(-1,swing);limb(1,-swing)
      part(root,0,12*U,sneak?.22:0,-lean,m=>{
        this.cloth(m,0,6,0,8,12,4,16,16);this.cloth(m,0,6,0,8,12,4,16,32,.25)
        const arm=(k,ang,fn)=>part(m,k*(4+aw/2)*U,10*U,0,ang,q=>{this.cloth(q,0,-4,0,aw,12,4,k>0?40:32,k>0?16:48);this.cloth(q,0,-4,0,aw,12,4,k>0?40:48,k>0?32:48,.25);fn?.(q)})
        arm(-1,swing*.9);arm(1,dig,q=>part(q,0,-9*U,0,.45,t=>part(t,0,10*U,0,0,k=>this.hold(k,this.held,U))))
      })
      const hm=mul(mul(Tr(x,y+24*U+low,z),Ry(p.yaw)),Rx(p.pitch)),off=sneak?-.1/U:0
      this.cloth(hm,0,4,off,8,8,8,0,0);this.cloth(hm,0,4,off,8,8,8,32,0,.5);return
    }
    leg(-1,swing);leg(1,-swing)
    const chop=p.dig?1.1+Math.sin(now/90)*.75:foe&&/zombie|husk|drowned/.test(p.name)?1.5:-swing*.9
    part(root,0,12*U,sneak?.22:0,-lean,m=>{
      this.box(m,0,6*U,0,8*U,12*U,4*U,shirt)
      if(bot){for(const e of [-1,1])this.box(m,e*2.2*U,8.6*U,0,1.3*U,7*U,4.2*U,hex(0xf2c230));this.box(m,0,2.6*U,0,8.15*U,1.4*U,4.2*U,hex(0xf2c230))}
      const arm=(k,ang,fn)=>part(m,k*(4*U+aw/2),10*U,0,ang,q=>{this.box(q,0,-1*U,0,aw,6*U,4*U,shirt);this.box(q,0,-7*U,0,aw-.004,6*U,4*U-.004,skin);fn?.(q)})
      arm(-1,foe&&/zombie|husk|drowned/.test(p.name)?1.5:swing*.9);arm(1,chop,q=>{if(bot)part(q,0,-9*U,0,.45,t=>part(t,0,10*U,0,0,k=>this.hold(k,this.held,U)))})
    })
    // 머리는 몸과 따로 돌아서 시선이 보입니다.
    const hm=mul(mul(Tr(x,y+24*U+low,z),Ry(p.yaw)),Rx(p.pitch)),off=sneak?-.1:0,F=-4*U+off
    this.box(hm,0,4*U,off,8*U,8*U,8*U,skin)
    for(const e of [-1,1]){
      if(foe){this.box(hm,e*2*U,3.6*U,F,2*U,1.2*U,.012,p.name==='enderman'?[220,120,255]:/zombie|husk|drowned|creeper|skeleton|stray/.test(p.name)?[24,26,24]:[150,40,34]);continue}
      this.box(hm,e*2.5*U,3.5*U,F,U,U,.01,[245,245,248]);this.box(hm,e*1.5*U,3.5*U,F,U,U,.012,bot?hex(0x2f6fb0):[58,46,110])
    }
    if(p.name==='creeper'){this.box(hm,0,1.8*U,F,2*U,2.6*U,.012,[24,26,24]);this.box(hm,-1.5*U,.8*U,F,U,2*U,.012,[24,26,24]);this.box(hm,1.5*U,.8*U,F,U,2*U,.012,[24,26,24])}
    else if(!foe){this.box(hm,0,2.4*U,F-.008,2*U,U,.02,skin.map(v=>v*.86));this.box(hm,0,1.4*U,F,2*U,.6*U,.01,skin.map(v=>v*.66))}
    if(bot){this.box(hm,0,7.6*U,off,8.9*U,2.6*U,8.9*U,hex(0xf2c230));this.box(hm,0,6.5*U,F-.05,8.4*U,.7*U,2*U,hex(0xd9a81e));this.box(hm,0,7.8*U,F-.04,2.2*U,1.8*U,.05,[255,250,220],1,1)}
    else if(!foe){const c=hex([0x3a2a1e,0x6a4a2a,0x1f1f24,0x8a5a2f,0xc9a25a][h%5]);this.box(hm,0,7.3*U,off,8.3*U,1.7*U,8.3*U,c);this.box(hm,0,4.6*U,off+3.6*U,8.3*U,5*U,1.4*U,c);for(const e of [-1,1])this.box(hm,e*4*U,5.4*U,off+.8*U,.5*U,3*U,6*U,c)}
  }
  // 1인칭에서 오른쪽 아래에 보이는 손. 화면 방향을 그대로 따라가고, 캘 때는 휘두릅니다.
  hand(m,me,now){
    const [e,a,b,d]=[m.eye,m.Rt,m.Up,m.dir],U=.0586,sw=me.dig?Math.max(0,Math.sin(now/90)):0,bob=Math.sin(me.phase)*Math.min(1,me.pace/3.2)*.02
    const cam=new Float32Array([a[0],a[1],a[2],0,b[0],b[1],b[2],0,d[0],d[1],d[2],0,e[0],e[1],e[2],1]),T=(x,y,z)=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1])
    const Rx=v=>{const c=Math.cos(v),s=Math.sin(v);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1])},Ry=v=>{const c=Math.cos(v),s=Math.sin(v);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1])}
    const q=mul(mul(mul(cam,T((m.w>m.h?.44:.2)-sw*.1,-.46+bob-sw*.05,-.85-sw*.08)),Ry(.25)),Rx(1.15-sw*.7))
    if(this.held)this.hold(mul(mul(q,T(0,.24,.1)),Rx(.35)),this.held,U*.72)
    if(this.pixels){const w=this.pixels.slim?3:4;this.cloth(q,0,-4,0,w,12,4,40,16);this.cloth(q,0,-4,0,w,12,4,40,32,.25);return}
    this.box(q,0,-.12,0,4*U,.3,4*U,hex(0xc98d62));this.box(q,0,-.42,0,4*U+.004,.32,4*U+.004,hex(0x2f6fb0))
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
  mood(){
    const t=((this.day%24000)+24000)%24000,s=Math.max(0,Math.min(1,.5+1.35*Math.cos((t-6000)/24000*Math.PI*2)+.35)),dusk=Math.max(0,1-Math.abs(s-.5)*2.4)
    const night=1-s
    if(this.dim==='nether')return {fog:[.2,.07,.06],sun:[.78,.62,.56]}
    if(this.dim==='end')return {fog:[.08,.07,.12],sun:[.78,.74,.86]}
    if(this.cut!==null)return {fog:[.055,.06,.075],sun:[.3,.32,.38]}
    const m=(a,b)=>a.map((v,i)=>lerp(v,b[i],s))
    const fog=m([.045,.055,.1],[.74,.85,1]).map((v,i)=>lerp(v,[.86,.55,.4][i],dusk*.55))
    return {fog,night,top:m([.012,.016,.045],[.47,.65,1]),sun:m([.3,.36,.56],[1,1,.98]).map((v,i)=>lerp(v,[1,.82,.68][i],dusk*.5))}
  }
  matrix(){
    const c=this.cam,f=this.focus,w=this.canvas.clientWidth||1,h=this.canvas.clientHeight||1,near=.08,far=160,top=this.mode==='top',fl=1/Math.tan(top?.37:.6),tall=top?1:this.eye??1.62
    const cp=Math.cos(c.pitch),dir=[Math.sin(c.yaw)*cp,Math.sin(c.pitch),Math.cos(c.yaw)*cp],far1=this.mode==='first'?0:top?c.dist:this.clear([f[0],f[1]+tall,f[2]],dir,c.dist),eye=[f[0]+dir[0]*far1,f[1]+tall+dir[1]*far1,f[2]+dir[2]*far1]
    const Rt=[Math.cos(c.yaw),0,-Math.sin(c.yaw)],Up=[-Math.sin(c.yaw)*Math.sin(c.pitch),cp,-Math.cos(c.yaw)*Math.sin(c.pitch)],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
    const V=new Float32Array([Rt[0],Up[0],dir[0],0,Rt[1],Up[1],dir[1],0,Rt[2],Up[2],dir[2],0,-dot(Rt,eye),-dot(Up,eye),-dot(dir,eye),1])
    const i=this.insets,ox=(i.l-i.r)/w,oy=(i.b-i.t)/h // 패널에 가리지 않는 곳의 한가운데에 봇을 둡니다.
    const P=new Float32Array([fl*h/w,0,0,0,0,fl,0,0,-ox,-oy,-(far+near)/(far-near),-1,0,0,-2*far*near/(far-near),0])
    return {vp:mul(P,V),eye,Rt,Up,dir,fl,w,h,ox,oy}
  }
  // 뒤따라가는 시점이 벽 속으로 들어가지 않게 당깁니다.
  clear(p,d,far){
    const L=this.land;if(!L)return far
    const [W,H,D]=L.s
    for(let t=.3;t<far;t+=.15)for(const [ox,oz] of [[.15,.15],[-.15,.15],[.15,-.15],[-.15,-.15]]){
      const x=Math.floor(p[0]+d[0]*t+ox-L.o[0]),y=Math.floor(p[1]+d[1]*t-L.o[1]-.1),z=Math.floor(p[2]+d[2]*t+oz-L.o[2])
      if(x>=0&&y>=0&&z>=0&&x<W&&y<H&&z<D&&this.looks[L.v[x+z*W+y*W*D]]?.solid)return Math.max(.4,t-.3)
    }
    return far
  }
  // 시점 고르기: back 뒤에서, first 봇의 눈, top 위에서
  show(mode){
    const was=this.mode;this.mode=mode;this.off=0;this.touched=-1e9;const me=this.people.get('me')
    if(mode==='top')Object.assign(this.goal,{yaw:.72,pitch:.8,dist:this.near||22})
    else{Object.assign(this.goal,{pitch:.3,dist:this.canvas.clientHeight>this.canvas.clientWidth?6.4:4.8,yaw:me?.body??0});Object.assign(this.cam,{yaw:this.goal.yaw,pitch:.3,dist:this.goal.dist})}
    if(was!==mode&&this.land&&this.roof()!==this.cut)this.mesh()
    this.wake(900)
  }
  project(m,x,y,z){const v=m.vp,cw=v[3]*x+v[7]*y+v[11]*z+v[15];return {x:((v[0]*x+v[4]*y+v[8]*z+v[12])/cw*.5+.5)*m.w,y:(.5-(v[1]*x+v[5]*y+v[9]*z+v[13])/cw*.5)*m.h,d:(v[2]*x+v[6]*y+v[10]*z+v[14])/cw*.5+.5,w:cw}}
  frame(now){
    const dt=Math.min(.1,(now-this.last)/1000)
    if(now>this.busyUntil&&now-this.last<90)return // 움직임이 없으면 초당 10번만 그려 배터리를 아낍니다.
    this.last=now
    const gl=this.gl,cv=this.canvas,dpr=Math.min(2,devicePixelRatio||1),w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr)
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
    if(!w||!h)return
    for(const p of this.people.values()){
      const t=clamp((now-p.t0)/p.span,0,1),old=p.at;p.at=[0,1,2].map(i=>lerp(p.from[i],p.to[i],t));p.yaw=turn(p.fy,p.ty,Math.min(1,t*1.15));p.pitch=lerp(p.fp,p.tp,t)
      const v=Math.hypot(p.at[0]-old[0],p.at[2]-old[2])/Math.max(dt,.001);p.pace=lerp(p.pace,v>12?0:v,Math.min(1,dt*9));p.phase+=p.pace*dt*2.6
      const want=p.pace>.4?Math.atan2(-(p.to[0]-p.from[0]),-(p.to[2]-p.from[2])):p.body,diff=Math.atan2(Math.sin(p.yaw-want),Math.cos(p.yaw-want))
      p.body=turn(p.body,Math.abs(diff)>.7?p.yaw-Math.sign(diff)*.7:want,Math.min(1,dt*10))
    }
    const me=this.people.get('me')
    if(me)this.focus=this.focus&&Math.hypot(...me.at.map((v,i)=>v-this.focus[i]))<14?this.focus.map((v,i)=>lerp(v,me.at[i],1-Math.exp(-dt*7))):[...me.at]
    const c=this.cam,g=this.goal,k=1-Math.exp(-dt*12)
    if(me&&this.mode!=='top'){
      if(now-this.touched>6000)this.off*=Math.exp(-dt*1.6)
      g.yaw=(this.mode==='first'?me.yaw:me.body)+this.off;this.eye=me.flags&1?1.4:1.62
      if(this.mode==='first'){g.pitch=-me.pitch;c.yaw=turn(c.yaw,g.yaw,1-Math.exp(-dt*10))}
      else c.yaw=turn(c.yaw,g.yaw,now-this.touched<400?1:1-Math.exp(-dt*3.2))
      if(me.pace>.1||Math.abs(Math.sin((c.yaw-g.yaw)/2))>.004)this.wake(200)
    }else c.yaw+=(g.yaw-c.yaw)*k
    c.pitch+=(g.pitch-c.pitch)*k;c.dist+=(g.dist-c.dist)*k
    if(this.spin){g.yaw+=dt*this.spin;this.wake(200)}
    const mood=this.mood();gl.viewport(0,0,w,h);gl.clearColor(...mood.fog,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    if(!this.focus)return
    const m=this.view=this.matrix(),M=this.m.moving,f=this.focus;M.clear()
    for(const p of this.people.values())if(p!==me||this.mode!=='first')this.person(p,now)
    if(me&&this.mode==='first')this.hand(m,me,now)
    this.marks(now)
    this.upload(this.moving,M,gl.DYNAMIC_DRAW)
    if(mood.top){
      const q=this.su,open=this.dim==='overworld'&&this.cut===null;gl.useProgram(this.skyProg);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.bindVertexArray(this.blank)
      gl.uniform3fv(q.fog,mood.fog);gl.uniform3fv(q.top,mood.top);gl.uniform3fv(q.rt,m.Rt);gl.uniform3fv(q.up,m.Up);gl.uniform3fv(q.dir,m.dir);gl.uniform4f(q.lens,m.fl,m.w/m.h,m.ox,m.oy);gl.uniform3fv(q.eye,m.eye)
      gl.uniform1f(q.ang,this.day/24000*Math.PI*2);gl.uniform1f(q.night,mood.night);gl.uniform1f(q.time,now/1000%4000);gl.uniform1f(q.open,open?1:0);gl.drawArrays(gl.TRIANGLES,0,3)
    }
    gl.useProgram(this.prog);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,this.tex)
    const R=this.land?Math.min(this.land.s[0],this.land.s[2])/2:20,u=this.u,b=this.project(m,f[0],f[1]+1,f[2]),unit=m.fl*m.h/2/Math.max(1,b.w)
    gl.uniform1i(u.tex,0);gl.uniformMatrix4fv(u.vp,false,m.vp);gl.uniform1f(u.time,now/1000%1000);gl.uniform3fv(u.fog,mood.fog);gl.uniform3fv(u.sun,mood.sun)
    gl.uniform4f(u.rim,f[0],f[2],R-6.5,R-1.5);gl.uniform3fv(u.me,f);gl.uniform1f(u.lamp,this.cut!==null||this.mode!=='top'&&this.under()?1:this.dim==='overworld'?Math.max(0,.62-mood.sun[1]*.7):.5)
    gl.uniform1f(u.wave,0);gl.uniform1f(u.alpha,1);if(this.mode==='top')gl.uniform4f(u.hole,b.x*dpr,(m.h-b.y)*dpr,unit*2*dpr,b.d-.0006);else gl.uniform4f(u.hole,-999,-999,1,0)
    gl.enable(gl.CULL_FACE);gl.bindVertexArray(this.solid.vao);gl.drawElements(gl.TRIANGLES,this.solid.n,gl.UNSIGNED_INT,0)
    gl.uniform4f(u.hole,-999,-999,1,0);gl.uniform1f(u.lamp,this.cut!==null?1:.35);gl.bindVertexArray(this.moving.vao);gl.drawElements(gl.TRIANGLES,this.moving.n,gl.UNSIGNED_INT,0)
    if(this.fluid.n){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1f(u.alpha,.72);gl.uniform1f(u.wave,1);gl.bindVertexArray(this.fluid.vao);gl.drawElements(gl.TRIANGLES,this.fluid.n,gl.UNSIGNED_INT,0);gl.depthMask(true)}
    gl.bindVertexArray(null);this.names(m,now)
  }
  under(){ // 머리 위가 막혔는지
    const L=this.land,f=this.focus;if(!L||!f)return false
    const [W,H,D]=L.s,x=Math.floor(f[0])-L.o[0],z=Math.floor(f[2])-L.o[2];if(x<0||z<0||x>=W||z>=D)return false
    for(let y=Math.max(0,Math.round(f[1])-L.o[1]+2);y<H;y++)if(this.looks[L.v[x+z*W+y*W*D]]?.solid)return true
    return false
  }
  marks(now){ // 갈 길, 도착할 곳, 방금 누른 칸
    const I=(x,y,z)=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]),path=this.path
    path.forEach((p,i)=>{const end=i===path.length-1
      if(end){const s=.42+Math.sin(now/240)*.05,m=I(p[0],p[1]+.06,p[2]);for(const [x,z,w,d] of [[0,-s,s*2+.1,.1],[0,s,s*2+.1,.1],[-s,0,.1,s*2+.1],[s,0,.1,s*2+.1]])this.box(m,x,0,z,w,.05,d,[255,216,74],1,1);const y=.75+Math.sin(now/240)*.1;this.box(m,0,y,0,.16,.42,.16,[255,216,74],1,.9);this.box(m,0,y-.27,0,.3,.13,.3,[255,216,74],1,.9)}
      const from=i?path[i-1]:this.people.get('me')?.at||p,d=Math.hypot(p[0]-from[0],p[2]-from[2]);for(let k=.9;k<d-.5;k+=.9)this.box(I(lerp(from[0],p[0],k/d),lerp(from[1],p[1],k/d)+.05,lerp(from[2],p[2],k/d)),0,0,0,.18,.04,.18,[255,255,255],1,.9)})
    if(path.length)this.wake(200)
    const s=this.chosen
    if(s){const m=I(s[0]+.5,s[1]+.04,s[2]+.5);for(const [x,z,w,d] of [[0,-.47,1,.07],[0,.47,1,.07],[-.47,0,.07,1],[.47,0,.07,1]])this.box(m,x,0,z,w,.06,d,[255,255,255],1,1)}
  }
  names(m,now){
    if(!this.tags)return
    for(const [key,p] of this.people){
      const bubble=this.bubbles.get(key)
      if(bubble&&now>bubble.until)this.bubbles.delete(key)
      if(!['bot','player','foe'].includes(p.kind)||key==='me'&&this.mode==='first'){this.labels.get(key)?.remove();this.labels.delete(key);continue}
      let l=this.labels.get(key)
      if(!l){l=document.createElement('div');l.className='tag '+p.kind;l.append(document.createElement('p'),document.createElement('span'));this.tags.append(l);this.labels.set(key,l)}
      const name=p.label||p.name;if(l.lastChild.textContent!==name)l.lastChild.textContent=name
      const say=bubble&&now<=bubble.until?bubble.text:'';if(l.firstChild.textContent!==say)l.firstChild.textContent=say
      const q=this.project(m,p.at[0],p.at[1]+2.12-(p.flags&1?.2:0),p.at[2]),far=Math.hypot(p.at[0]-this.focus[0],p.at[2]-this.focus[2])>(this.land?this.land.s[0]/2-3:18)
      l.style.display=q.w<0||far?'none':'';l.style.transform=`translate(${Math.round(q.x)}px,${Math.round(q.y)}px) translate(-50%,-100%)`;l.style.zIndex=key==='me'?9000:Math.max(1,Math.round(8000-q.w*40))
    }
  }
  // 손가락과 마우스 -------------------------------------------------------------
  input(){
    const c=this.canvas,pts=new Map();let moved=0,gap=0,from=[0,0]
    const loose=e=>e.pointerType==='mouse'?6:12 // 손가락은 누르는 동안에도 조금 움직입니다.
    c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1){moved=0;from=[e.clientX,e.clientY]}gap=0;this.spin=0;this.wake(400)})
    c.addEventListener('pointermove',e=>{
      const p=pts.get(e.pointerId);if(!p)return
      const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;moved=Math.max(moved,Math.hypot(p[0]-from[0],p[1]-from[1]));this.wake(400)
      if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)this.zoom(gap/d);gap=d;moved=99;return}
      if(moved>loose(e)&&this.mode!=='first'){this.touched=performance.now();if(this.mode==='back')this.off-=dx*.0065;else this.goal.yaw-=dx*.0065;this.goal.pitch=clamp(this.goal.pitch+dy*.005,this.mode==='back'?-.35:.32,1.5)}
    })
    const up=e=>{if(!pts.delete(e.pointerId))return;if(e.type==='pointerup'&&moved<=loose(e)&&!pts.size)this.pick(e.clientX,e.clientY)}
    c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)
    c.addEventListener('wheel',e=>{e.preventDefault();this.zoom(Math.exp(clamp(e.deltaY,-120,120)*.0016));this.wake(500)},{passive:false})
    c.addEventListener('contextmenu',e=>e.preventDefault())
  }
  zoom(k){this.goal.dist=this.mode==='top'?clamp(this.goal.dist*k,7,34):clamp(this.goal.dist*k,2,14)}
  home(){this.show(this.mode)}
  // 누른 쪽에서 봇이 갈 자리를 고릅니다. 땅은 그 자리, 벽은 그 앞, 물은 물가, 하늘은 그 방향으로 스무 칸 앞입니다.
  pick(cx,cy){
    const m=this.view,L=this.land,me=this.spot;if(!m||!L||!me)return this.onpick(null,cx,cy)
    const r=this.canvas.getBoundingClientRect(),nx=(cx-r.left)/m.w*2-1-m.ox,ny=1-(cy-r.top)/m.h*2-m.oy,ax=nx*m.w/m.h/m.fl,ay=ny/m.fl
    const d=[0,1,2].map(i=>m.Rt[i]*ax+m.Up[i]*ay-m.dir[i]),n=Math.hypot(...d);d.forEach((v,i)=>d[i]=v/n)
    let who=null,best=99,spot,wall=false
    for(const p of this.people.values()){
      // 1인칭과 뒤에서 볼 때 봇은 앞을 가릴 뿐이고, 바로 앞에 선 사람도 화면을 거의 다 가리므로 지나칩니다.
      if(p.kind==='bot'?this.mode!=='top':p.kind!=='player'||Math.hypot(p.at[0]-me[0],p.at[2]-me[2])<2.4)continue
      const lo=[p.at[0]-.4,p.at[1],p.at[2]-.4],hi=[p.at[0]+.4,p.at[1]+1.9,p.at[2]+.4];let a=0,b=99
      for(let i=0;i<3;i++){const t1=(lo[i]-m.eye[i])/d[i],t2=(hi[i]-m.eye[i])/d[i];a=Math.max(a,Math.min(t1,t2));b=Math.min(b,Math.max(t1,t2))}
      if(a<=b&&a<best){best=a;who=p}
    }
    // 빛줄기가 처음 닿는 블록과 그 면
    const [W,H,D]=L.s,q=m.eye.map((v,i)=>v-L.o[i]),cell=q.map(Math.floor),st=d.map(Math.sign),dt=d.map(v=>Math.abs(1/v)),t=q.map((v,i)=>(st[i]>0?cell[i]+1-v:v-cell[i])*dt[i]),top=this.cut===null?H-1:this.cut
    for(let i=0,T=0,side=-1;i<220&&T<best;i++){
      const [x,y,z]=cell
      if(y<0)break
      if(side>=0&&x>=0&&z>=0&&x<W&&z<D&&y<=top){ // 눈이 들어 있는 첫 칸은 보지 않고, 울타리와 작은 장식은 살 사이로 뒤를 봅니다.
        const at=[x+L.o[0],y+L.o[1],z+L.o[2]],b=this.looks[L.v[x+z*W+y*W*D]]
        if(this.use(...at)!==OPEN&&b?.link!=='fence'&&!/^(post|small)$/.test(b?.shape)&&!(this.mode==='top'&&this.focus&&at[1]>this.focus[1]+1.2&&this.covers(m,at[0]+.5,at[1]+.5,at[2]+.5))){who=null;wall=side!==1;spot=this.beside(at,side,st[side],b);break}
      }
      const k=t[0]<t[1]?(t[0]<t[2]?0:2):(t[1]<t[2]?1:2);cell[k]+=st[k];T=t[k];t[k]+=dt[k];side=k
    }
    if(who?.kind==='bot')return this.onpick({kind:'bot'},cx,cy)
    if(who)spot=this.reach(who.at[0],who.at[2],who.at[1],false,1.3)
    // 벽 바로 앞에 서서 그 벽을 누르면 벽 너머 그쪽으로 돌아갑니다.
    if(!who&&(spot===undefined||wall&&spot&&Math.hypot(spot[0]+.5-me[0],spot[2]+.5-me[2])<1.6))spot=this.toward(d,m.eye)||spot||null
    this.onpick({kind:'go',at:spot,name:who?.name,here:!!spot&&spot[0]===Math.floor(me[0])&&spot[2]===Math.floor(me[2])},cx,cy)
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
  covers(m,x,y,z){const a=this.project(m,x,y,z),b=this.project(m,this.focus[0],this.focus[1]+1,this.focus[2]);return a.d<b.d&&Math.hypot(a.x-b.x,a.y-b.y)<m.fl*m.h/2/Math.max(1,b.w)*1.7}
}
