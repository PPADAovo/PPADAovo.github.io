// 사람 모형의 뼈대. 스킨에 딸려 오는 모양 자료(geometry)를 조작실이 그릴 만큼만 줄입니다. 봇(looks.js)과 브라우저(figures.mjs)가 함께 씁니다.
// 좌표: 오른팔이 +x, 위가 +y, 얼굴이 -z. 한 눈금이 그림 한 점입니다(게임 파일은 x가 반대).
export const JOINTS=['root','body','head','rarm','larm','rleg','lleg','cape']
export const joints=slim=>PIVOTS.map((p,i)=>slim&&(i===3||i===4)?[p[0],21.5,p[2]]:p)
export const PIVOTS=[[0,0,0],[0,24,0],[0,24,0],[5,22,0],[-5,22,0],[1.9,12,0],[-1.9,12,0],[0,24,2]]
const NAMES={body:1,waist:1,jacket:1,belt:1,chest:1,head:2,hat:2,helmet:2,hood:2,nose:2,rightarm:3,rightsleeve:3,rightitem:3,leftarm:4,leftsleeve:4,leftitem:4,rightleg:5,rightpants:5,rightboot:5,rightsock:5,leftleg:6,leftpants:6,leftboot:6,leftsock:6,cape:7}
// 뼈대의 기준이 되는 이름. 이 뼈의 축에서 팔다리가 돕니다.
const MAIN={body:1,head:2,rightarm:3,leftarm:4,rightleg:5,leftleg:6,cape:7}
// 상자 하나를 여섯 면으로. 꼭짓점은 밖에서 볼 때 왼쪽 위, 오른쪽 위, 오른쪽 아래, 왼쪽 아래 순서이고 그림은 [가로, 세로, 폭, 높이]입니다.
export function box(j,x,y,z,w,h,d,uv,{grow=0,mirror=false,tex=[w,h,d]}={}){
  const x0=x-grow,x1=x+w+grow,y0=y-grow,y1=y+h+grow,z0=z-grow,z1=z+d+grow,[W,H,D]=tex,out=[]
  let R
  if(Array.isArray(uv)){
    const [u,v]=uv;R={north:[u+D,v+D,W,H],south:[u+D*2+W,v+D,W,H],east:[u,v+D,D,H],west:[u+D+W,v+D,D,H],up:[u+D,v,W,D],down:[u+D+W,v,W,D]}
    if(mirror){[R.east,R.west]=[R.west,R.east];for(const k in R){const q=R[k];R[k]=[q[0]+q[2],q[1],-q[2],q[3]]}}
  }else{R={};for(const k in uv||{}){const q=uv[k];if(q?.uv)R[k]=[q.uv[0],q.uv[1],q.uv_size?.[0]??(k==='east'||k==='west'?D:W),q.uv_size?.[1]??(k==='up'||k==='down'?D:H)]}}
  const P={north:[[x1,y1,z0],[x0,y1,z0],[x0,y0,z0],[x1,y0,z0]],south:[[x0,y1,z1],[x1,y1,z1],[x1,y0,z1],[x0,y0,z1]],east:[[x1,y1,z1],[x1,y1,z0],[x1,y0,z0],[x1,y0,z1]],west:[[x0,y1,z0],[x0,y1,z1],[x0,y0,z1],[x0,y0,z0]],up:[[x1,y1,z1],[x0,y1,z1],[x0,y1,z0],[x1,y1,z0]],down:[[x1,y0,z1],[x0,y0,z1],[x0,y0,z0],[x1,y0,z0]]}
  for(const k in P){const r=R[k];if(!r||!r[2]||!r[3])continue;const [u,v,a,b]=r;out.push({j,p:P[k],t:[[u,v],[u+a,v],[u+a,v+b],[u,v+b]]})}
  return out
}
// 가장 흔한 64×64 스킨의 모양. slim은 팔이 세 점 폭입니다.
export function human(slim=false){
  const a=slim?3:4,out=[]
  const two=(j,x,y,z,w,h,d,uv,over,grow=.25)=>out.push(...box(j,x,y,z,w,h,d,uv),...box(j,x,y,z,w,h,d,over,{grow}))
  two(2,-4,24,-4,8,8,8,[0,0],[32,0],.5);two(1,-4,12,-2,8,12,4,[16,16],[16,32])
  const y=slim?11.5:12 // 얇은 팔은 게임에서도 반 점 아래에 붙어 있습니다.
  two(3,4,y,-2,a,12,4,[40,16],[40,32]);two(4,-4-a,y,-2,a,12,4,[32,48],[48,48])
  two(5,-.1,0,-2,4,12,4,[0,16],[0,32]);two(6,-3.9,0,-2,4,12,4,[16,48],[0,48])
  return out
}
const num=v=>Number.isFinite(+v)?Math.max(-4096,Math.min(4096,+v)):0,vec=v=>[num(v?.[0]),num(v?.[1]),num(v?.[2])]
// 회전은 게임 파일의 도 단위(x축이 반대라 x와 y의 부호를 뒤집음), z → y → x 순서로 겹칩니다.
function turn([rx,ry,rz],[px,py,pz]){
  const r=Math.PI/180,a=-rx*r,b=-ry*r,c=rz*r,A=Math.cos(a),B=Math.sin(a),C=Math.cos(b),D=Math.sin(b),E=Math.cos(c),F=Math.sin(c)
  const m=[E*C,E*D*B-F*A,E*D*A+F*B, F*C,F*D*B+E*A,F*D*A-E*B, -D,C*B,C*A]
  return ([x,y,z])=>{x-=px;y-=py;z-=pz;return [m[0]*x+m[1]*y+m[2]*z+px,m[3]*x+m[4]*y+m[5]*z+py,m[6]*x+m[7]*y+m[8]*z+pz]}
}
// 게임 파일의 옛 형식과 새 형식을 같은 모양으로 읽습니다.
export function shapes(json){
  const all=new Map(),list=json?.['minecraft:geometry']
  if(Array.isArray(list))for(const g of list){const d=g?.description;if(d?.identifier)all.set(String(d.identifier),{w:num(d.texture_width)||64,h:num(d.texture_height)||64,bones:g.bones||[]})}
  else for(const key of Object.keys(json||{})){
    if(!key.startsWith('geometry.'))continue
    const [name,from]=key.split(':'),g=json[key];all.set(name,{w:num(g.texturewidth)||64,h:num(g.textureheight)||64,bones:Array.isArray(g.bones)?g.bones:[],from})
  }
  const full=(g,depth=0)=>{
    const up=g.from&&depth<6&&all.get(g.from);if(!up)return g
    const base=full(up,depth+1),own=new Map(g.bones.map(b=>[b.name,b])),bones=base.bones.map(b=>own.has(b.name)?{...b,...own.get(b.name)}:b)
    for(const b of g.bones)if(!base.bones.some(q=>q.name===b.name))bones.push(b)
    return {...g,bones}
  }
  for(const [k,g] of all)if(g.from)all.set(k,full(g))
  return all
}
export const LIMIT=9000 // 면이 이보다 많은 모양은 받지 않습니다.
// 모양 하나를 면 목록으로 굽습니다. 뼈가 아무리 많아도 관절 여덟 개로 모읍니다.
export function bake(shape){
  const by=new Map(),pivots=PIVOTS.map(p=>[...p]),quads=[]
  for(const b of shape.bones.slice(0,400))if(b?.name)by.set(String(b.name).toLowerCase(),b)
  const joint=(b,n=0)=>{const k=String(b.name).toLowerCase();if(MAIN[k])return MAIN[k];const up=b.parent&&by.get(String(b.parent).toLowerCase());if(up&&n<40){const j=joint(up,n+1);if(j)return j}return NAMES[k]||0}
  const chain=(b,n=0)=>{ // 처음 자세에서 뼈가 기울어 있으면 부모부터 차례로 겹칩니다.
    const steps=[],r=b.rotation||b.bind_pose_rotation;if(r&&r.some(v=>+v)){const p=vec(b.pivot);steps.push(turn(vec(r),[-p[0],p[1],p[2]]))}
    const up=b.parent&&by.get(String(b.parent).toLowerCase());return up&&up!==b&&n<40?[...steps,...chain(up,n+1)]:steps
  }
  for(const [k,b] of by){
    const j=joint(b),path=chain(b),put=p=>path.reduce((q,f)=>f(q),p)
    if(MAIN[k]&&b.pivot){const p=vec(b.pivot);pivots[MAIN[k]]=put([-p[0],p[1],p[2]])}
    if(b.neverRender||b.never_render)continue
    for(const c of (b.cubes||[]).slice(0,400)){
      const [x,y,z]=vec(c.origin),[w,h,d]=vec(c.size),grow=num(c.inflate??b.inflate),r=c.rotation&&vec(c.rotation),p=r&&vec(c.pivot||[x+w/2,y+h/2,z+d/2]),own=r&&r.some(v=>v)?turn(r,[-p[0],p[1],p[2]]):q=>q
      for(const q of box(j,-x-w,y,z,w,h,d,Array.isArray(c.uv)?[num(c.uv[0]),num(c.uv[1])]:c.uv,{grow,mirror:!!(c.mirror??b.mirror),tex:[Math.floor(w),Math.floor(h),Math.floor(d)]}))quads.push({j,p:q.p.map(v=>put(own(v))),t:q.t.map(([u,v])=>[u/shape.w,v/shape.h])})
    }
    const m=b.poly_mesh
    if(m?.positions&&m.uvs){
      const P=m.positions,T=m.uvs,flat=m.normalized_uvs,one=i=>{const q=vec(P[i[0]]);return put([-q[0],q[1],q[2]])},tex=i=>{const q=T[i[2]]||[0,0];return flat?[num(q[0]),1-num(q[1])]:[num(q[0])/shape.w,1-num(q[1])/shape.h]}
      let polys=m.polys
      if(polys==='tri_list'||polys==='quad_list'){const n=polys==='tri_list'?3:4;polys=[];for(let i=0;i+n<=P.length&&polys.length<LIMIT;i+=n)polys.push(Array.from({length:n},(_,k)=>[i+k,i+k,i+k]))}
      if(Array.isArray(polys))for(const f of polys.slice(0,LIMIT)){if(!Array.isArray(f)||f.length<3||f.some(i=>!P[i?.[0]]))continue;const v=f.length>3?[0,1,2,3]:[0,1,2,2];quads.push({j,p:v.map(k=>one(f[k])),t:v.map(k=>tex(f[k]))})}
    }
    if(quads.length>LIMIT)return null
  }
  return quads.length?{pivots,quads}:null
}
// 보내기 좋게 짧은 정수로 줄입니다: 관절 축 24칸(1/64점), 그다음 면마다 관절 1칸, 꼭짓점 12칸, 그림 자리 8칸(1/16384).
const short=v=>Math.max(-32768,Math.min(32767,Math.round(v)))
export function squeeze({pivots,quads}){
  const o=new Int16Array(24+quads.length*21);let n=0
  for(const p of pivots)for(const v of p)o[n++]=short(v*64)
  for(const q of quads){o[n++]=q.j;for(const p of q.p)for(const v of p)o[n++]=short(v*64);for(const t of q.t)for(const v of t)o[n++]=short(v*16384)}
  return new Uint8Array(o.buffer)
}
export function spread(bytes){
  const v=new Int16Array(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+(bytes.length&~1)));if(v.length<45||(v.length-24)%21||v.length>24+LIMIT*21)throw Error('모양 자료가 맞지 않습니다')
  const pivots=Array.from({length:8},(_,i)=>[0,1,2].map(k=>v[i*3+k]/64)),quads=[]
  for(let i=24;i<v.length;i+=21)quads.push({j:Math.max(0,Math.min(7,v[i])),p:[0,1,2,3].map(k=>[0,1,2].map(a=>v[i+1+k*3+a]/64)),t:[0,1,2,3].map(k=>[v[i+13+k*2]/16384,v[i+14+k*2]/16384])})
  return {pivots,quads}
}
