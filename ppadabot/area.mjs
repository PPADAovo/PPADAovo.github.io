// 할 땅 전체를 세상에 고정해 그립니다. 봇 둘레만 잘라 보내면 노란 자리가 봇을 따라다니는 것처럼 보였습니다(빠다씨 지시, 2026-12-27 15:56:
// “그 봇을 따라다니잖아. 지금 평지화할 영역을 표시를 해줘야지. 구역별이면 구역별”, “동그라미 원형이 있고 네모가 있고 다 다른데 이거 고쳐라”).
// 뼈대는 제미나이가 짰고(빠다씨 지시), 줄이 언덕에 묻히는 것, 큰 원의 울타리, 구역이 없는 일을 고쳐 넣었습니다.
// z = {k:'plan', y:목표 높이|null, o:[cx,cz,r]|없음, b:[x0,z0,x1,z1], t:[[b에서 잰 x, z, 너비, 길이, 상태]…]}. 상태는 0 대기, 1 작업 중, 2 완료, 3 못 함, 4 다른 봇이 하는 중.
// 원은 g=[[바깥 반지름, 조각 수]…]와 s(구역마다의 상태 글자)로 받습니다. 마인크래프트 원 도안처럼 블록 한 칸 한 칸을 가운데에서 잰 거리로 넣으므로 봇이 실제로 파는 칸과 똑같습니다(빠다씨 지시, 2026-12-27 16:49: “청크 기준 원형말고 진짜 원을 그리라고 블럭마다”).
// 관람실에서도 필요한 구역 읽기는 그리기 도구 없이 동작합니다.
// 화면과 봇이 같은 칸을 읽도록 가로로 6칸씩 한 글자에 담는다. 좌표는 월드 기준.
export const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
export const limits={level:401,farm:49,existing:97}
export function painted(m,x,z){
  if(!m)return true
  x-=m.x;z-=m.z
  if(x<0||z<0||x>=m.w||z>=m.h)return false
  const i=x+z*m.w
  return !!(alphabet.indexOf(m.bits[Math.floor(i/6)]) & (1<<(i%6)))
}
export const bounds=m=>[m.x,m.z,m.x+m.w-1,m.z+m.h-1]
export function validMask(m,max=401){
  if(!m||typeof m!=='object'||Object.keys(m).length!==6||![m.x,m.z,m.w,m.h,m.count].every(Number.isSafeInteger)||m.w<1||m.h<1||m.w>max||m.h>max||
    bounds(m).some(n=>Math.abs(n)>=30000000)||typeof m.bits!=='string'||m.bits.length!==Math.ceil(m.w*m.h/6)||!/^[\w-]+$/.test(m.bits))return false
  let count=0,edges=0
  for(let j=0;j<m.h;j++)for(let i=0;i<m.w;i++)if(painted(m,m.x+i,m.z+j)){
    count++;edges|=(i===0?1:0)|(j===0?2:0)|(i===m.w-1?4:0)|(j===m.h-1?8:0)
  }
  return count===m.count&&edges===15
}

export const TINT=[[255,226,110],[255,150,20],[90,205,120],[235,80,70],[90,150,240],[70,76,88]],EDGE=[255,196,0]
const MOST=45000,CUT=24,FENCE=.8
const flat=(x0,z0,x1,z1,y,c)=>({p:[[x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0]],c})
const wall=(x0,z0,y0,x1,z1,y1,h,c)=>({p:[[x0,y0,z0],[x1,y1,z1],[x1,y1+h,z1],[x0,y0+h,z0]],c})
// 가운데에서 dx, dz만큼 떨어진 블록의 구역 번호. 원 밖이면 -1입니다. 봇의 project.js grid와 같은 셈입니다.
export function zoneAt(g,dx,dz){
  const d=Math.hypot(dx,dz);let at=0;for(const [r,n] of g){if(d<=r+.5)return at+(n>1?Math.floor(((Math.atan2(dz,dx)+Math.PI*2)%(Math.PI*2))/(Math.PI*2)*n)%n:0);at+=n}return -1
}
// 구역 이름. 가운데는 A0, 왼쪽 위 A, 오른쪽 위 B, 왼쪽 아래 C, 오른쪽 아래 D. 봇의 project.js zoneNames와 같은 셈입니다.
export function zoneNames(g){const c={A:0,B:0,C:0,D:0},out=[];g.forEach(([,n],j)=>{for(let k=0;k<n;k++){if(!j){out.push('A0');continue}const q='DCAB'[Math.floor(k/n*4)];out.push(q+ ++c[q])}});return out}
const maps=new Map()
export function zoneMap(r,g){
  const k=r+':'+JSON.stringify(g);let m=maps.get(k);if(m)return m
  const W=2*r+1;m=new Int16Array(W*W);for(let z=0;z<W;z++)for(let x=0;x<W;x++)m[x+z*W]=zoneAt(g,x-r,z-r);if(maps.size>5)maps.clear();maps.set(k,m);return m
}
// 땅 위에 적는 구역 이름. 블록 한 칸이 글씨 한 점이고, 굵게 쓰되 옅게 비칩니다(빠다씨, 2027-01-02 19:23: “구역을 이런 식으로 표시를 해주라. 글씨를 약간 안 튀게 투명하게 써줘. 두껍게”).
const GLYPH={A:'.##..####.##..####..########..####..##',B:'#####.##..####..#######.##..####..#######.',C:'.####.##..####....##....##....##..##.####.',D:'#####.##..####..####..####..####..#######.','0':'.####.##..####..####..####..####..##.####.','1':'..##...###....##....##....##....##..######','2':'.####.##..##....##...##...##...##...######','3':'.####.##..##....##..###.....####..##.####.','4':'...##...###..####.##.##.######...##....##.','5':'########....#####.....##....####..##.####.','6':'.####.##....#####.##..####..####..##.####.','7':'######....##...##...##...##....##....##...','8':'.####.##..####..##.####.##..####..##.####.','9':'.####.##..####..##.#####....##....##.####.'}
GLYPH.A='.####.##..####..##########..####..####..##'
// 모든 구역에 같은 크기로 작게 씁니다(빠다씨, 2027-01-02 20:27: “너무 크잖아”, “일정하게 작게”. 20:49: 세 글자 구역(A16) 크기로 통일하고 그 70%. 한 점이 0.35칸). 되돌리지 마세요.
const INK=[255,255,255]
// turn은 보는 쪽(0 북, 1 서, 2 남, 3 동). 화면을 돌려도 글씨가 바로 보이게 네 방향으로 놓습니다.
export function label(name,cx,cz,wide,H,turn=0,c=INK){
  const out=[],n=name.length*7-1,s=Math.min(.35,wide*.8/n),[fx,fz]=[[0,-1],[-1,0],[0,1],[1,0]][turn&3],[rx,rz]=[-fz,fx]
  const at=(u,v)=>[cx+rx*u-fx*v,cz+rz*u-fz*v]
  ;[...name].forEach((ch,i)=>{const g=GLYPH[ch];if(!g)return;for(let y=0;y<7;y++)for(let x=0;x<6;){if(g[x+y*6]!=='#'){x++;continue}let e=x;while(e<6&&g[e+y*6]==='#')e++
    const v=(y-3.5)*s;for(let a=x;a<e;a++){const [p,q]=at((i*7+a-n/2)*s,v),[P,Q]=at((i*7+a+1-n/2)*s,v+s),x0=Math.min(p,P),x1=Math.max(p,P),z0=Math.min(q,Q),z1=Math.max(q,Q);out.push(flat(x0,z0,x1,z1,H(Math.floor((x0+x1)/2),Math.floor((z0+z1)/2))+.09,c))}x=e}})
  return out
}
function zoneLabels(z,H,text){
  const [cx,cz]=z.o,g=z.g;if(!(g?.length>1))return;const names=zoneNames(g),each=Math.min(...g.map(([r,n],j)=>{const q=j?g[j-1][0]:0;return j?Math.min(((q+r)/2+.5)*2*Math.PI/n,(r-q)*1.5):r*1.5}))*13/20;let k=0
  g.forEach(([r,n],j)=>{const q=j?g[j-1][0]:0,mid=j?(q+r)/2+.5:0;for(let i=0;i<n;i++,k++){const a=(i+.5)/n*Math.PI*2,w=each*(names[k].length*7-1)/13;text.push(...label(names[k],cx+.5+Math.cos(a)*mid,cz+.5+Math.sin(a)*mid,w,H,z.turn||0,+z.s?.[k]===5?[190,196,206]:INK))}})
}
function roundMesh(z,H,fill,line){
  const [cx,cz,r]=z.o,g=z.g?.length?z.g:[[r,1]]
  cellMesh(2*r+1,cx-r,cz-r,zoneMap(r,g),i=>z.g?.length?+z.s?.[i]||0:1,H,fill,line)
}
function brushMesh(z,H,fill,line){
  const m=z.mask
  if(!validMask(m))return
  const W=Math.max(m.w,m.h),own=new Int16Array(W*W).fill(-1),tiles=z.t||[]
  for(let j=0;j<m.h;j++)for(let i=0;i<m.w;i++){
    if(painted(m,m.x+i,m.z+j))own[i+j*W]=0
  }
  tiles.forEach(([a,b,w,h],index)=>{
    const x=z.b[0]+a-m.x,q=z.b[1]+b-m.z
    for(let j=Math.max(0,q);j<Math.min(m.h,q+h);j++)for(let i=Math.max(0,x);i<Math.min(m.w,x+w);i++){
      if(own[i+j*W]>=0)own[i+j*W]=index+1
    }
  })
  cellMesh(W,m.x,m.z,own,i=>i?tiles[i-1][4]:tiles.length?2:1,H,fill,line)
}
function cellMesh(W,x0,z0,own,st,H,fill,line){
  const Y=new Float64Array(W*W),X=x=>x0+x,Z=c=>z0+c,room=()=>fill.length+line.length<MOST
  for(let k=0;k<W*W;k++)if(own[k]>=0)Y[k]=H(X(k%W),Z(Math.floor(k/W)))
  // 블록 모서리를 따라 바깥에는 낮은 담, 구역 사이에는 줄을 긋습니다. 같은 높이로 곧게 이어지면 한 장으로 묶습니다.
  const at=(x,c)=>x<0||c<0||x>=W||c>=W?-1:x+c*W
  for(const flip of [false,true])for(let v=0;v<=W;v++){
    let run=null;const end=e=>{if(!run)return;const {a,kind,y,on}=run,V=flip?X(v):Z(v),A=flip?Z(a):X(a),B=flip?Z(e):X(e),w=on?.16:.08,c=on?TINT[1]:EDGE;run=null
      if(kind===1)line.push(flip?wall(V,A,y+.03,V,B,y+.03,FENCE,EDGE):wall(A,V,y+.03,B,V,y+.03,FENCE,EDGE));else if(room())line.push(flip?flat(V-w,A,V+w,B,y+(on?.08:.05),c):flat(A,V-w,B,V+w,y+(on?.08:.05),c))}
    for(let u=0;u<=W;u++){
      let kind=0,y=0,on=false;if(u<W){const p=flip?at(v-1,u):at(u,v-1),q=flip?at(v,u):at(u,v),a=p<0?-1:own[p],b=q<0?-1:own[q];if(a!==b){if(a<0||b<0){kind=1;y=a<0?Y[q]:Y[p]}else{kind=2;y=Math.max(Y[p],Y[q]);on=st(a)===1||st(b)===1}}}
      if(run&&(kind!==run.kind||y!==run.y||on!==run.on))end(u);if(kind&&!run)run={a:u,kind,y,on}
    }
  }
  const got=new Uint8Array(W*W);for(let k=0;k<W*W;k++)if(own[k]<0)got[k]=1
  for(let c=0;c<W;c++)for(let x=0;x<W;x++){
    const k=x+c*W;if(got[k])continue;const y=Y[k],s=st(own[k]),ok=q=>!got[q]&&Y[q]===y&&st(own[q])===s;let a=1,b=1;while(x+a<W&&ok(k+a))a++
    grow:for(;c+b<W;b++)for(let n=0;n<a;n++)if(!ok(k+b*W+n))break grow
    for(let n=0;n<b;n++)got.fill(1,k+n*W,k+n*W+a);if(room())fill.push(flat(X(x),Z(c),X(x)+a,Z(c)+b,y+.03,TINT[s]||TINT[0]))
  }
}
export function planMesh(z,heightAt,fallbackY){
  const fill=[],line=[],text=[],none={fill,line,text},ok=Number.isFinite;if(z?.k!=='plan'||!Array.isArray(z.b)||z.b.length<4||!z.b.every(ok))return none
  const base=ok(fallbackY)?fallbackY:ok(z.y)?z.y:0,H=(x,q)=>{const v=heightAt?.(x,q);return ok(v)?v:base},[bx0,bz0,bx1,bz1]=z.b
  // 노란 작업 면 위에 남은 구멍을 빨간 사각형으로 표시한다.
  if(Array.isArray(z.gaps))for(const p of z.gaps.slice(0,160)){
    if(!Array.isArray(p)||p.length!==2||!p.every(Number.isInteger))continue
    const x=bx0+p[0],q=bz0+p[1]
    if(x<bx0||x>bx1||q<bz0||q>bz1||!painted(z.mask,x,q))continue
    line.push(flat(x+.04,q+.04,x+.96,q+.96,Math.max(H(x,q),z.y??base)+.14,[255,38,52]))
  }
  if(z.cursor){
    const [x,q,r,erase]=z.cursor,outline=[]
    roundMesh({o:[x,q,r]},H,[],outline)
    for(const face of outline)line.push({p:face.p.map(([a,y,b])=>[a,y+.18,b]),c:erase?[255,90,90]:[150,244,255]})
    if(z.previewOnly)return none
  }
  if(z.mask){brushMesh(z,H,fill,line);return none}
  if(Array.isArray(z.o)&&z.o.length>2&&z.o.every(ok)){if(z.o[2]>=0&&z.o[2]<=400){roundMesh(z,H,fill,line);zoneLabels(z,H,text)}return none}
  const room=()=>fill.length+line.length<MOST,tiles=(Array.isArray(z.t)?z.t:[]).filter(t=>Array.isArray(t)&&t.length>4&&t.every(ok)).map(([a,b,w,d,s])=>[bx0+a,bz0+b,bx0+a+w-1,bz0+b+d-1,s])
  {
    const side=(flip,v,a,b,o)=>{for(let c=a;c<=b;){const h=k=>flip?H(v+o,k):H(k,v+o),y=h(c);let e=c+1;while(e<=b&&h(e)===y)e++;line.push(flip?wall(v,c,y+.03,v,e,y+.03,FENCE,EDGE):wall(c,v,y+.03,e,v,y+.03,FENCE,EDGE));c=e}}
    side(false,bz0,bx0,bx1,0);side(false,bz1+1,bx0,bx1,-1);side(true,bx0,bz0,bz1,0);side(true,bx1+1,bz0,bz1,-1)
  }
  // 구역 사이 줄. 양쪽 칸 가운데 높은 쪽에 그어서 언덕에 묻히지 않게 합니다.
  const rule=(flip,v,a,b,c,w,up)=>{
    const s=a,e=b
    const h=k=>flip?Math.max(H(v-1,k),H(v,k)):Math.max(H(k,v-1),H(k,v))
    for(let p=s;p<e-1e-4&&room();){const y=h(Math.floor(p));let q=Math.min(e,Math.floor(p)+1);while(q<e-1e-4&&h(Math.floor(q))===y)q=Math.min(e,Math.floor(q)+1);line.push(flip?flat(v-w,p,v+w,q,y+up,c):flat(p,v-w,q,v+w,y+up,c));p=q}
  }
  const done=new Set()
  for(const on of [1,0])for(const [x0,z0,x1,z1,s] of tiles)if((s===1)===!!on)for(const [f,v,a,b] of [[false,z0,x0,x1+1],[false,z1+1,x0,x1+1],[true,x0,z0,z1+1],[true,x1+1,z0,z1+1]]){
    const k=f+','+v+','+a+','+b;if(done.has(k))continue;done.add(k);rule(f,v,a,b,on?TINT[1]:EDGE,on?.16:.08,on?.08:.05) // 옆 구역과 겹치는 줄은 한 번만 긋습니다.
  }
  // 바닥 색. 높이가 같은 칸은 묶어서 한 장으로 칠합니다.
  const all=tiles.length?tiles:[[bx0,bz0,bx1,bz1,1]],Y=new Float64Array(CUT*CUT),got=new Uint8Array(CUT*CUT)
  for(const [X0,Z0,X1,Z1,s] of all)for(let z0=Z0;z0<=Z1;z0+=CUT)for(let x0=X0;x0<=X1;x0+=CUT){
    const w=Math.min(CUT,X1-x0+1),d=Math.min(CUT,Z1-z0+1),c=TINT[s]||TINT[0];got.fill(0)
    for(let j=0;j<d;j++)for(let i=0;i<w;i++){
      const x=x0+i,q=z0+j,k=i+j*w
      Y[k]=H(x,q)
    }
    for(let j=0;j<d;j++)for(let i=0;i<w;i++){
      const k=i+j*w,y=Y[k];if(got[k])continue
      let a=1,b=1;while(i+a<w&&!got[k+a]&&Y[k+a]===y)a++
      grow:for(;j+b<d;b++)for(let n=0;n<a;n++)if(got[k+b*w+n]||Y[k+b*w+n]!==y)break grow
      for(let n=0;n<b;n++)got.fill(1,k+n*w,k+n*w+a)
      if(room())fill.push(flat(x0+i,z0+j,x0+i+a,z0+j+b,y+.03,c))
    }
  }
  return none
}
