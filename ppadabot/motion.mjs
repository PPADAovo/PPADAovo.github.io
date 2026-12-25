// 움직임 이어 그리기. 봇의 소식은 띄엄띄엄, 들쭉날쭉 도착합니다. 도착한 대로 그리면 가다 서다 하므로,
// 봇이 자리를 잰 시각대로 줄을 세워 두고 소식 한 번 오는 만큼만 늦춰서 고르게 틀어 줍니다.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const LOOK=155 // 떨림을 펴려고 앞을 내다보는 시간. 아직 안 받은 자리까지 내다보지 않게 그만큼 뒤에서 멈춥니다.
export class Clock{
  constructor(){this.reset()}
  reset(){this.marks=[];this.play=null;this.newest=-Infinity;this.delay=0;this.base=0}
  // t는 봇이 소식을 만든 시각, now는 이 화면에 도착한 시각입니다. 두 기기의 시계가 달라도 됩니다.
  heard(t,now){
    const last=this.marks.at(-1);if(last&&(t<last.t-1500||t-last.t>12000||now-last.now>12000))this.reset()
    if(t<=this.newest)return
    this.marks.push({t,now,o:now-t});if(this.marks.length>40)this.marks.shift()
    this.newest=t;const m=this.marks,base=this.base=Math.min(...m.map(q=>q.o)),high=l=>l.sort((a,b)=>a-b)[Math.floor((l.length-1)*.92)]
    const late=high(m.map(q=>q.o-base)),gap=m.length>1?high(m.slice(1).map((q,i)=>q.t-m[i].t)):500
    const want=clamp(gap+late+LOOK+50,360,2700);this.delay=this.delay?Math.max(want,this.delay+(want-this.delay)*.08):want
  }
  // 재생할 시각. 늦거나 이르면 빠르기를 조금만 바꿔 맞추고, 받은 데까지만 갑니다.
  step(now,dt){
    if(!this.marks.length)return null
    const goal=now-this.base-this.delay
    if(this.play===null||Math.abs(goal-this.play)>4000)this.play=goal
    else this.play+=dt*1000*(1+clamp((goal-this.play)/900,-.35,.35))
    return this.play=Math.min(this.play,this.newest-LOOK)
  }
  get waiting(){return this.play!==null&&this.play<this.newest-LOOK-1}
}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
// 한 사람(동물)의 자취: [x, y, z, 몸 방향, 고개 숙임, 머리 방향]
export class Track{
  constructor(){this.s=[]}
  add(t,v){
    const s=this.s;let i=s.length;while(i&&s[i-1].t>t)i--
    if(i&&t-s[i-1].t<15||i<s.length&&s[i].t-t<15)return false
    const near=s[i-1]||s[i];v=[...v];if(near)for(const k of [3,5])v[k]=near.v[k]+wrap(v[k]-near.v[k])
    s.splice(i,0,{t,v});if(i+1<s.length)for(let j=i+1;j<s.length;j++)for(const k of [3,5])s[j].v[k]=s[j-1].v[k]+wrap(s[j].v[k]-s[j-1].v[k])
    return true
  }
  trim(t){while(this.s.length>3&&this.s[2].t<t)this.s.shift()}
  get end(){return this.s.at(-1)}
  at(t){
    const s=this.s;if(!s.length)return null
    if(t<=s[0].t)return s[0].v;if(t>=s.at(-1).t)return s.at(-1).v
    let i=s.length-2;while(s[i].t>t)i--
    const a=s[i],b=s[i+1],h=b.t-a.t,u=(t-a.t)/h,far=Math.hypot(b.v[0]-a.v[0],b.v[1]-a.v[1],b.v[2]-a.v[2])
    if(far>7&&far/h*1000>45)return a.v // 순간이동은 잇지 않습니다.
    // 앞뒤 자리까지 보고 굽은 길을 곱게 잇되, 지나친 자리로 튀어 나가지 않게 기울기를 누릅니다.
    // 한 번 정한 기울기는 그대로 둡니다. 뒤늦게 온 자리 때문에 그리던 길이 휘면 툭 튀어 보입니다.
    const p=s[i-1],n=s[i+2],q=u*u,c=q*u,h00=2*c-3*q+1,h10=c-2*q+u,h01=3*q-2*c,h11=c-q
    const mix=(x,y)=>x*y<=0?0:Math.sign(x)*Math.min(Math.abs((x+y)/2),3*Math.abs(x),3*Math.abs(y)),d=a.v.map((v,k)=>(b.v[k]-v)/h)
    a.m??=d.map((v,k)=>p?mix((a.v[k]-p.v[k])/(a.t-p.t),v):v)
    b.m??=d.map((v,k)=>n?mix(v,(n.v[k]-b.v[k])/(n.t-b.t)):v)
    return a.v.map((v,k)=>h00*v+h10*h*a.m[k]+h01*b.v[k]+h11*h*b.m[k])
  }
  // 서버는 한 번에 한 걸음씩 뚝뚝 알려 줍니다. 앞뒤 0.15초를 함께 보아 걸음 사이의 떨림을 폅니다. 뛰는 높이는 덜 뭉개지게 짧게 봅니다.
  smooth(t){
    const c=this.at(t);if(!c)return null
    const o=c.map((v,k)=>v*(k===1?0:4)),low=[c[1]*2,2];let n=4
    for(const d of [50,100,150])for(const s of [-1,1]){
      const v=this.at(t+s*d);if(Math.hypot(v[0]-c[0],v[1]-c[1],v[2]-c[2])>7)return c
      const w=4-d/50;n+=w;for(let k=0;k<6;k++)if(k!==1)o[k]+=v[k]*w
      if(d===50){low[0]+=v[1];low[1]++}
    }
    const out=o.map(v=>v/n);out[1]=low[0]/low[1];return out
  }
}
// 봇이 함께 보낸 지난 자취(trail.js)를 풉니다: [[번호, [[시각, 자리…], …]], …]
export function untrail(tr){
  const out=[];if(!tr?.k)return out
  for(const k of tr.k){
    let t=tr.t+k[1],v=k.slice(2,8);const l=[[t,v]]
    for(let i=8;i+7<=k.length;i+=7){t+=k[i];v=v.map((x,j)=>x+k[i+1+j]);l.push([t,v])}
    out.push([String(k[0]),l.map(([t,v])=>[t,[v[0]/1000,v[1]/1000,v[2]/1000,v[3]/200,v[4]/200,v[5]/200]])])
  }
  return out
}
