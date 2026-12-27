// 할 땅 전체를 세상에 고정해 그립니다. 봇 둘레만 잘라 보내면 노란 자리가 봇을 따라다니는 것처럼 보였습니다(빠다씨 지시, 2026-12-27 15:56:
// “그 봇을 따라다니잖아. 지금 평지화할 영역을 표시를 해줘야지. 구역별이면 구역별”, “동그라미 원형이 있고 네모가 있고 다 다른데 이거 고쳐라”).
// 뼈대는 제미나이가 짰고(빠다씨 지시), 줄이 언덕에 묻히는 것, 큰 원의 울타리, 구역이 없는 일을 고쳐 넣었습니다.
// z = {k:'plan', y:목표 높이|null, o:[cx,cz,r]|없음, b:[x0,z0,x1,z1], t:[[b에서 잰 x, z, 너비, 길이, 상태]…]}. 상태는 0 대기, 1 작업 중, 2 완료, 3 못 함.
export const TINT=[[255,226,110],[255,150,20],[90,205,120],[235,80,70]],EDGE=[255,196,0]
const MOST=30000,CUT=24,FENCE=.8
const flat=(x0,z0,x1,z1,y,c)=>({p:[[x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0]],c})
const wall=(x0,z0,y0,x1,z1,y1,h,c)=>({p:[[x0,y0,z0],[x1,y1,z1],[x1,y1+h,z1],[x0,y0+h,z0]],c})
// 한 칸을 원으로 자른 조각
function slice(out,x,z,y,c,cx,cz,r){
  const at=[[x,z],[x,z+1],[x+1,z+1],[x+1,z]],r2=r*r,pts=[],add=q=>{const l=pts.at(-1);if(!l||Math.hypot(q[0]-l[0],q[1]-l[1])>1e-5)pts.push(q)}
  for(let i=0;i<4;i++){
    const a=at[i],b=at[(i+1)&3],dx=b[0]-a[0],dz=b[1]-a[1],fx=a[0]-cx,fz=a[1]-cz,B=fx*dx+fz*dz,C=fx*fx+fz*fz-r2,D=B*B-C
    if(C<=1e-6)add(a);if(D>0){const s=Math.sqrt(D);for(const t of [-B-s,-B+s])if(t>1e-6&&t<1-1e-6)add([a[0]+dx*t,a[1]+dz*t])}
  }
  if(pts.length>2&&Math.hypot(pts[0][0]-pts.at(-1)[0],pts[0][1]-pts.at(-1)[1])<=1e-5)pts.pop()
  for(let i=1;i+1<pts.length;i+=2)out.push({p:[pts[0],pts[i],pts[i+1],pts[i+2]||pts[i+1]].map(q=>[q[0],y,q[1]]),c})
}
export function planMesh(z,heightAt,fallbackY){
  const fill=[],line=[],none={fill,line},ok=Number.isFinite;if(z?.k!=='plan'||!Array.isArray(z.b)||z.b.length<4||!z.b.every(ok))return none
  const base=ok(fallbackY)?fallbackY:ok(z.y)?z.y:0,H=(x,q)=>{const v=heightAt?.(x,q);return ok(v)?v:base},[bx0,bz0,bx1,bz1]=z.b
  const O=Array.isArray(z.o)&&z.o.length>2&&z.o.every(ok)?z.o:null,cx=O?O[0]+.5:0,cz=O?O[1]+.5:0,R=O?O[2]+.5:0,R2=R*R,room=()=>fill.length+line.length<MOST
  const tiles=(Array.isArray(z.t)?z.t:[]).filter(t=>Array.isArray(t)&&t.length>4&&t.every(ok)).map(([a,b,w,d,s])=>[bx0+a,bz0+b,bx0+a+w-1,bz0+b+d-1,s])
  // 바깥 울타리. 한 칸 남짓마다 땅 높이를 따라갑니다.
  if(O){
    const n=Math.max(32,Math.min(1100,Math.ceil(Math.PI*2*R/1.2))),at=i=>{const a=i/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a);return [cx+R*c,cz+R*s,H(Math.floor(cx+(R-.1)*c),Math.floor(cz+(R-.1)*s))+.03]}
    for(let i=0,p=at(0);i<n;i++){const q=at((i+1)%n),step=Math.abs(q[2]-p[2])>1.2;line.push(wall(p[0],p[1],p[2],q[0],q[1],step?p[2]:q[2],FENCE,EDGE));p=q}
  }else{
    const side=(flip,v,a,b,o)=>{for(let c=a;c<=b;){const h=k=>flip?H(v+o,k):H(k,v+o),y=h(c);let e=c+1;while(e<=b&&h(e)===y)e++;line.push(flip?wall(v,c,y+.03,v,e,y+.03,FENCE,EDGE):wall(c,v,y+.03,e,v,y+.03,FENCE,EDGE));c=e}}
    side(false,bz0,bx0,bx1,0);side(false,bz1+1,bx0,bx1,-1);side(true,bx0,bz0,bz1,0);side(true,bx1+1,bz0,bz1,-1)
  }
  // 구역 사이 줄. 양쪽 칸 가운데 높은 쪽에 그어서 언덕에 묻히지 않게 합니다.
  const rule=(flip,v,a,b,c,w,up)=>{
    let s=a,e=b;if(O){const d=v-(flip?cx:cz);if(Math.abs(d)>=R)return;const h=Math.sqrt(R2-d*d),m=flip?cz:cx;s=Math.max(s,m-h);e=Math.min(e,m+h)}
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
    if(O&&(Math.max(x0,Math.min(cx,x0+CUT))-cx)**2+(Math.max(z0,Math.min(cz,z0+CUT))-cz)**2>=R2)continue
    const w=Math.min(CUT,X1-x0+1),d=Math.min(CUT,Z1-z0+1),c=TINT[s]||TINT[0];got.fill(0)
    for(let j=0;j<d;j++)for(let i=0;i<w;i++){
      const x=x0+i,q=z0+j,k=i+j*w
      if(O){
        const nx=Math.max(x,Math.min(cx,x+1))-cx,nz=Math.max(q,Math.min(cz,q+1))-cz;if(nx*nx+nz*nz>=R2){got[k]=1;continue}
        const fx=Math.max(Math.abs(x-cx),Math.abs(x+1-cx)),fz=Math.max(Math.abs(q-cz),Math.abs(q+1-cz));if(fx*fx+fz*fz>R2){got[k]=1;if(room())slice(fill,x,q,H(x,q)+.03,c,cx,cz,R);continue}
      }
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
