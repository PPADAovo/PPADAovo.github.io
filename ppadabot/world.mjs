// 빠다봇 주변을 입체로 보여 줍니다. 외부 라이브러리 없이 WebGL2만 씁니다.
import {look,sheet,LAYERS,N} from './blocks.mjs?v=c683f7d29b'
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
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
const lerp=(a,b,t)=>a+(b-a)*t,turn=(a,b,t)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const hue=n=>{let h=7;for(const c of n)h=(h*33+c.charCodeAt(0))>>>0;return h}
const hex=h=>[h>>16,h>>8&255,h&255]
// 면마다: 방향, 네 꼭짓점, 무늬 좌표, 기본 밝기
const FACES=[
  {n:[0,1,0],v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],t:[[0,0],[0,1],[1,1],[1,0]],l:1,s:0},
  {n:[0,0,1],v:[[0,1,1],[0,0,1],[1,0,1],[1,1,1]],t:[[0,0],[0,1],[1,1],[1,0]],l:.82,s:1},
  {n:[0,0,-1],v:[[1,1,0],[1,0,0],[0,0,0],[0,1,0]],t:[[0,0],[0,1],[1,1],[1,0]],l:.78,s:1},
  {n:[1,0,0],v:[[1,1,1],[1,0,1],[1,0,0],[1,1,0]],t:[[0,0],[0,1],[1,1],[1,0]],l:.66,s:1},
  {n:[-1,0,0],v:[[0,1,0],[0,0,0],[0,0,1],[0,1,1]],t:[[0,0],[0,1],[1,1],[1,0]],l:.7,s:1}
]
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
    Object.assign(this,{canvas,onpick,tags,cam:{yaw:.72,pitch:.8,dist:22},goal:{yaw:.72,pitch:.8,dist:22},focus:null,insets:{l:0,r:0,t:0,b:0},people:new Map(),path:[],day:6000,dim:'overworld',labels:new Map(),busyUntil:0,cut:null,bubbles:new Map()})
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
  setLand(land){this.land=land;this.looks=land.p.map(look);this.mesh();this.wake(300)}
  roof(){ // 봇 머리 위가 막혀 있으면 지붕과 천장을 걷어 냅니다.
    const L=this.land,m=this.focus||this.spot
    if(!L||!m)return null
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
        const up=at(x,y+1,z)?.water,h=up?1:.88
        for(const f of FACES){
          const nb=at(x+f.n[0],y+f.n[1],z+f.n[2]),edge=x+f.n[0]<0||z+f.n[2]<0||x+f.n[0]>=W||z+f.n[2]>=D
          if(nb?.water||nb?.solid||f.n[1]&&up||edge)continue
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
      if(b.shape==='plate'){
        S.room(4,6);const l=sky(x,y,z);FACES[0].v.forEach((c,i)=>S.vertex(X+x+c[0],Y+y+.05,Z+z+c[2],FACES[0].t[i][0],FACES[0].t[i][1],b.tex[0],l,b.c1,0,b.c2,0));S.quad();continue
      }
      const box=BOX[b.shape],capped=cut!==null&&y===top&&y+1<H&&b.solid&&looks[v[x+z*W+(y+1)*WD]]?.solid
      for(const f of FACES){
        const nx=x+f.n[0],ny=y+f.n[1],nz=z+f.n[2],nb=at(nx,ny,nz)
        if(!box){
          if(nb===undefined||nb?.solid)continue
          if((b.leaf||b.clear)&&nb===b)continue
          if(b.leaf&&nb?.leaf)continue
        }else if(b.shape!=='post'&&b.shape!=='small'&&b.shape!=='inset'&&f.n[1]===0&&(nb?.solid||nb===b))continue
        S.room(4,6)
        const top1=f.s===0,vary=box?1:.955+((x+X)*73856093^(y+Y)*19349663^(z+Z)*83492791)%97/97*.045,c1=top1&&b.top?b.top:b.c1,c2=top1&&b.top2?b.top2:b.c2,ao=[3,3,3,3]
        f.v.forEach((c,i)=>{
          let light=f.l*vary,lit=1
          if(!box){ // 모서리 그늘과 부드러운 그림자
            const u=[c[0]*2-1,c[1]*2-1,c[2]*2-1],ax=[0,1,2].filter(k=>f.n[k]===0),p=k=>{const q=[nx,ny,nz];q[k]+=u[k];return q},p1=p(ax[0]),p2=p(ax[1]),p3=[...p1];p3[ax[1]]+=u[ax[1]]
            const s1=full(...p1),s2=full(...p2),s3=full(...p3);ao[i]=s1&&s2?0:3-s1-s2-s3
            let sum=sky(nx,ny,nz),k=1;if(!s1){sum+=sky(...p1);k++}if(!s2){sum+=sky(...p2);k++}if(!s3&&!(s1&&s2)){sum+=sky(...p3);k++}
            lit=sum/k;light*=shade[ao[i]]
          }else lit=sky(x,Math.max(y,ny),z)
          const px=box?lerp(box[0],box[3],c[0]):c[0],py=box?lerp(box[1],box[4],c[1]):c[1],pz=box?lerp(box[2],box[5],c[2]):c[2]
          const tv=box&&!top1?1-lerp(box[1],box[4],1-f.t[i][1]):f.t[i][1]
          if(capped&&top1)S.vertex(X+x+px,Y+y+py,Z+z+pz,.5,.5,FLAT,.3,[52,54,62],0,[52,54,62],0)
          else S.vertex(X+x+px,Y+y+py,Z+z+pz,f.t[i][0],tv,b.tex[f.s],light*lit,c1,torch(x+px,y+py,z+pz)*(light/f.l*.5+.5),c2,b.glow||0)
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
  person(p,now){
    const [x,y,z]=p.at,sneak=p.flags&1,Tr=(x,y,z)=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1])
    const Ry=a=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1])},Rx=a=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1])}
    const root=mul(Tr(x,y,z),Ry(p.body)),swing=Math.sin(p.phase)*Math.min(1,p.pace/3.2)*.75,part=(m,px,py,pz,ang,fn)=>fn(mul(mul(m,Tr(px,py,pz)),Rx(ang)))
    const h=hue(p.name||p.kind)
    if(p.kind==='animal'||p.kind==='mob4'){
      const c=hex({cow:0x5b4335,mooshroom:0xa32c22,pig:0xeaa5a2,sheep:0xe9e7e1,wolf:0xc9c4bd,cat:0xb08a5c,ocelot:0xd9b45c,horse:0x7a5230,donkey:0x7a6a5a,goat:0xd8d2c4,rabbit:0xa98a6a,chicken:0xf0efe9,fox:0xd8742a}[p.name]||[0x9a8f80,0x7f8a78,0x8f7f8f][h%3]),small=/chicken|rabbit|cat|ocelot|fox/.test(p.name)?.55:1
      const s=mul(root,new Float32Array([small,0,0,0,0,small,0,0,0,0,small,0,0,0,0,1]))
      for(const [a,b,k] of [[-.22,-.4,1],[.22,-.4,-1],[-.22,.4,-1],[.22,.4,1]])part(s,a,.55,b,swing*k,m=>this.box(m,0,-.27,0,.2,.55,.2,c.map(v=>v*.8)))
      this.box(s,0,.86,0,.66,.6,1.15,c);part(s,0,1.12,-.62,0,m=>{this.box(m,0,.05,-.14,.42,.42,.4,c.map(v=>Math.min(255,v*1.08)));this.box(m,-.13,.1,-.35,.07,.07,.02,[30,30,34]);this.box(m,.13,.1,-.35,.07,.07,.02,[30,30,34])})
      return
    }
    if(p.kind==='item'){const m=mul(Tr(x,y+.25+Math.sin(now/400)*.06,z),Ry(now/700));const c=look(p.name)?.c1||[220,220,220];this.box(m,0,0,0,.28,.28,.28,c);return}
    const foe=p.kind==='foe',bot=p.kind==='bot'
    const skin=foe?hex({zombie:0x5f7f4f,husk:0x9a865c,drowned:0x4f8a86,skeleton:0xc9c9c2,stray:0xaebcc0,creeper:0x5aa84f,spider:0x37302e,cave_spider:0x1f3c44,enderman:0x1b1b22,witch:0x8a6f86,pillager:0x8f9a9a,vindicator:0x8f9a9a,phantom:0x4a5690,slime:0x74b85c}[p.name]||0x7d6f6f):hex([0xe8bd97,0xd9a679,0xb98056,0xf0cba8][h%4])
    if(foe&&/spider|slime|silverfish|phantom|magma/.test(p.name)){this.box(root,0,.42,0,.9,.6,1,skin);this.box(root,0,.5,-.6,.5,.42,.4,skin.map(v=>v*1.1));this.box(root,-.12,.55,-.81,.08,.08,.02,[210,60,50]);this.box(root,.12,.55,-.81,.08,.08,.02,[210,60,50]);return}
    const shirt=bot?hex(0x2f78c4):foe?skin.map(v=>v*.78):hex([0x3f8f7c,0x9a4d6a,0x5a62b8,0xb07a35,0x5c8a3f,0x8a5bb0][h%6]),pants=bot?hex(0x33435c):foe?skin.map(v=>v*.62):hex([0x3a3f58,0x54463c,0x2f4a4a][h%3]),dy=sneak?-.18:0,lean=sneak?.42:0
    part(root,-.115,.72,0,swing,m=>{this.box(m,0,-.33,0,.21,.66,.22,pants);this.box(m,0,-.67,-.01,.22,.1,.25,[40,36,36])})
    part(root,.115,.72,0,-swing,m=>{this.box(m,0,-.33,0,.21,.66,.22,pants);this.box(m,0,-.67,-.01,.22,.1,.25,[40,36,36])})
    const chop=p.dig?-(.9+Math.sin(now/90)*.75):-swing
    part(root,0,.72,0,-lean,m=>{
      this.box(m,0,.32+dy*.2,0,.45,.66,.24,shirt)
      if(bot){this.box(m,-.12,.32+dy*.2,-.122,.06,.64,.01,hex(0xf2c230));this.box(m,.12,.32+dy*.2,-.122,.06,.64,.01,hex(0xf2c230));this.box(m,0,.14,-.124,.44,.06,.01,hex(0xf2c230))}
      part(m,-.32,.6,0,swing,q=>{this.box(q,0,-.18,0,.17,.34,.21,shirt);this.box(q,0,-.45,0,.16,.22,.2,skin)})
      part(m,.32,.6,0,chop,q=>{this.box(q,0,-.18,0,.17,.34,.21,shirt);this.box(q,0,-.45,0,.16,.22,.2,skin);if(bot){this.box(q,0,-.56,-.3,.06,.06,.72,hex(0x8a6236));this.box(q,0,-.56,-.62,.07,.46,.09,hex(0xb9c4cc))}})
    })
    // 머리는 몸과 따로 돌아서 시선이 보입니다.
    const hm=mul(mul(Tr(x,y+1.42+dy,z),Ry(p.yaw)),Rx(p.pitch)),off=sneak?-.16:0
    this.box(hm,0,.21,off,.44,.42,.44,skin)
    this.box(hm,-.1,.21,off-.222,.08,.08,.01,bot?[40,40,52]:foe?[150,40,34]:[40,40,52]);this.box(hm,.1,.21,off-.222,.08,.08,.01,bot?[40,40,52]:foe?[150,40,34]:[40,40,52])
    if(bot){this.box(hm,0,.41,off,.5,.16,.5,hex(0xf2c230));this.box(hm,0,.345,off-.27,.46,.05,.12,hex(0xd9a81e));this.box(hm,0,.43,off-.26,.12,.1,.04,[255,250,220],1,1)}
    else if(!foe){const c=hex([0x3a2a1e,0x6a4a2a,0x1f1f24,0x8a5a2f,0xc9a25a][h%5]);this.box(hm,0,.4,off+.01,.47,.1,.47,c);this.box(hm,0,.26,off+.2,.47,.32,.08,c)}
  }
  // 그리기 ---------------------------------------------------------------------
  mood(){
    const t=((this.day%24000)+24000)%24000,s=Math.max(0,Math.min(1,.5+1.35*Math.cos((t-6000)/24000*Math.PI*2)+.35)),dusk=Math.max(0,1-Math.abs(s-.5)*2.4)
    if(this.dim==='nether')return {fog:[.2,.07,.06],sun:[.78,.62,.56]}
    if(this.dim==='end')return {fog:[.08,.07,.12],sun:[.78,.74,.86]}
    if(this.cut!==null)return {fog:[.055,.06,.075],sun:[.3,.32,.38]}
    const m=(a,b)=>a.map((v,i)=>lerp(v,b[i],s))
    const fog=m([.05,.065,.13],[.6,.77,.93]).map((v,i)=>lerp(v,[.86,.55,.4][i],dusk*.55))
    return {fog,sun:m([.36,.42,.62],[1,.99,.95]).map((v,i)=>lerp(v,[1,.82,.68][i],dusk*.5))}
  }
  matrix(){
    const c=this.cam,f=this.focus,w=this.canvas.clientWidth||1,h=this.canvas.clientHeight||1,near=.3,far=140,fl=1/Math.tan(.37)
    const cp=Math.cos(c.pitch),dir=[Math.sin(c.yaw)*cp,Math.sin(c.pitch),Math.cos(c.yaw)*cp],eye=[f[0]+dir[0]*c.dist,f[1]+1+dir[1]*c.dist,f[2]+dir[2]*c.dist]
    const Rt=[Math.cos(c.yaw),0,-Math.sin(c.yaw)],Up=[-Math.sin(c.yaw)*Math.sin(c.pitch),cp,-Math.cos(c.yaw)*Math.sin(c.pitch)],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
    const V=new Float32Array([Rt[0],Up[0],dir[0],0,Rt[1],Up[1],dir[1],0,Rt[2],Up[2],dir[2],0,-dot(Rt,eye),-dot(Up,eye),-dot(dir,eye),1])
    const i=this.insets,ox=(i.l-i.r)/w,oy=(i.b-i.t)/h // 패널에 가리지 않는 곳의 한가운데에 봇을 둡니다.
    const P=new Float32Array([fl*h/w,0,0,0,0,fl,0,0,-ox,-oy,-(far+near)/(far-near),-1,0,0,-2*far*near/(far-near),0])
    return {vp:mul(P,V),eye,Rt,Up,dir,fl,w,h,ox,oy}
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
    const c=this.cam,g=this.goal,k=1-Math.exp(-dt*12);c.yaw+=(g.yaw-c.yaw)*k;c.pitch+=(g.pitch-c.pitch)*k;c.dist+=(g.dist-c.dist)*k
    if(this.spin){g.yaw+=dt*this.spin;this.wake(200)}
    const mood=this.mood();gl.viewport(0,0,w,h);gl.clearColor(...mood.fog,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    if(!this.focus)return
    const m=this.view=this.matrix(),M=this.m.moving,f=this.focus;M.clear()
    for(const p of this.people.values())this.person(p,now)
    this.marks(now)
    this.upload(this.moving,M,gl.DYNAMIC_DRAW)
    gl.useProgram(this.prog);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,this.tex)
    const R=this.land?Math.min(this.land.s[0],this.land.s[2])/2:20,u=this.u,b=this.project(m,f[0],f[1]+1,f[2]),unit=m.fl*m.h/2/Math.max(1,b.w)
    gl.uniform1i(u.tex,0);gl.uniformMatrix4fv(u.vp,false,m.vp);gl.uniform1f(u.time,now/1000%1000);gl.uniform3fv(u.fog,mood.fog);gl.uniform3fv(u.sun,mood.sun)
    gl.uniform4f(u.rim,f[0],f[2],R-6.5,R-1.5);gl.uniform3fv(u.me,f);gl.uniform1f(u.lamp,this.cut!==null?1:this.dim==='overworld'?Math.max(0,.62-mood.sun[1]*.7):.5)
    gl.uniform1f(u.wave,0);gl.uniform1f(u.alpha,1);gl.uniform4f(u.hole,b.x*dpr,(m.h-b.y)*dpr,unit*2*dpr,b.d-.0006)
    gl.enable(gl.CULL_FACE);gl.bindVertexArray(this.solid.vao);gl.drawElements(gl.TRIANGLES,this.solid.n,gl.UNSIGNED_INT,0)
    gl.uniform4f(u.hole,-999,-999,1,0);gl.uniform1f(u.lamp,this.cut!==null?1:.35);gl.bindVertexArray(this.moving.vao);gl.drawElements(gl.TRIANGLES,this.moving.n,gl.UNSIGNED_INT,0)
    if(this.fluid.n){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1f(u.alpha,.72);gl.uniform1f(u.wave,1);gl.bindVertexArray(this.fluid.vao);gl.drawElements(gl.TRIANGLES,this.fluid.n,gl.UNSIGNED_INT,0);gl.depthMask(true)}
    gl.bindVertexArray(null);this.names(m,now)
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
      if(!['bot','player','foe'].includes(p.kind))continue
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
    const c=this.canvas,pts=new Map();let moved=0,gap=0,start=0
    c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1){moved=0;start=performance.now()}gap=0;this.spin=0;this.wake(400)})
    c.addEventListener('pointermove',e=>{
      const p=pts.get(e.pointerId);if(!p)return
      const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);this.wake(400)
      if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)this.zoom(gap/d);gap=d;moved=99;return}
      if(moved>6){this.goal.yaw-=dx*.0065;this.goal.pitch=clamp(this.goal.pitch+dy*.005,.32,1.5)}
    })
    const up=e=>{if(!pts.delete(e.pointerId))return;if(e.type==='pointerup'&&moved<=6&&performance.now()-start<600&&!pts.size)this.pick(e.clientX,e.clientY)}
    c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)
    c.addEventListener('wheel',e=>{e.preventDefault();this.zoom(Math.exp(clamp(e.deltaY,-120,120)*.0016));this.wake(500)},{passive:false})
    c.addEventListener('contextmenu',e=>e.preventDefault())
  }
  zoom(k){this.goal.dist=clamp(this.goal.dist*k,7,34)}
  home(){Object.assign(this.goal,{yaw:.72,pitch:.8,dist:this.near||22});this.wake(900)}
  pick(cx,cy){
    const m=this.view,L=this.land;if(!m)return
    const r=this.canvas.getBoundingClientRect(),nx=(cx-r.left)/m.w*2-1-m.ox,ny=1-(cy-r.top)/m.h*2-m.oy,ax=nx*m.w/m.h/m.fl,ay=ny/m.fl
    const d=[0,1,2].map(i=>m.Rt[i]*ax+m.Up[i]*ay-m.dir[i]),n=Math.hypot(...d);d.forEach((v,i)=>d[i]=v/n)
    let hit=null,best=99
    for(const [key,p] of this.people){ // 사람을 먼저 찾습니다.
      if(p.kind!=='player'&&p.kind!=='bot')continue
      const lo=[p.at[0]-.5,p.at[1],p.at[2]-.5],hi=[p.at[0]+.5,p.at[1]+2,p.at[2]+.5];let a=0,b=99
      for(let i=0;i<3;i++){const t1=(lo[i]-m.eye[i])/d[i],t2=(hi[i]-m.eye[i])/d[i];a=Math.max(a,Math.min(t1,t2));b=Math.min(b,Math.max(t1,t2))}
      if(a<=b&&a<best){best=a;hit={kind:p.kind,key,name:p.name}}
    }
    if(L){ // 빛줄기가 처음 닿는 블록
      const [W,H,D]=L.s,q=m.eye.map((v,i)=>v-L.o[i]),cell=q.map(Math.floor),st=d.map(Math.sign),dt=d.map(v=>Math.abs(1/v)),t=q.map((v,i)=>(st[i]>0?cell[i]+1-v:v-cell[i])*dt[i]),top=this.cut===null?H-1:this.cut
      let T=0
      for(let i=0;i<220&&T<90;i++){
        const [x,y,z]=cell
        if(y<0)break
        if(x>=0&&z>=0&&x<W&&z<D&&y<=top){
          const b=this.looks[L.v[x+z*W+y*W*D]],near=b&&this.focus&&T<best&&y+L.o[1]>this.focus[1]+1.2&&this.covers(m,x+L.o[0]+.5,y+L.o[1]+.5,z+L.o[2]+.5)
          if(b&&b.shape!=='cross'&&b.shape!=='plate'&&b.shape!=='thin'&&!near){
            if(T<best){let j=y+1;while(j<=top&&this.looks[L.v[x+z*W+j*W*D]]?.solid)j++;hit={kind:b.water?'water':'block',name:L.p[L.v[x+z*W+y*W*D]],at:[x+L.o[0],y+1+L.o[1],z+L.o[2]],blocked:j!==y+1}}
            break
          }
        }
        const k=t[0]<t[1]?(t[0]<t[2]?0:2):(t[1]<t[2]?1:2);cell[k]+=st[k];T=t[k];t[k]+=dt[k]
      }
    }
    this.onpick(hit,cx,cy)
  }
  covers(m,x,y,z){const a=this.project(m,x,y,z),b=this.project(m,this.focus[0],this.focus[1]+1,this.focus[2]);return a.d<b.d&&Math.hypot(a.x-b.x,a.y-b.y)<m.fl*m.h/2/Math.max(1,b.w)*1.7}
}
