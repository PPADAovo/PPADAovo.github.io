// 조작실 전용. 좌표와 지표는 현재 탭 메모리에서만 보관합니다.
import {look} from './blocks.mjs?v=f8f44474be'

const SIDE=32, LIMIT=512, clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const rect=(a,b)=>[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]
export const draft=([x,z,u,v])=>x+' '+z+' 부터 '+u+' '+v+' 까지 평지화해줘'
export function fitMap([x,z,u,v],w,h){
  const pad=clamp(Math.ceil(Math.max(u-x,v-z)*.12),10,48)
  return {x:(x+u+1)/2,z:(z+v+1)/2,k:Math.min(18,w/(u-x+1+2*pad),h/(v-z+1+2*pad))}
}
export function cell(view,x,y,w,h){
  return [Math.floor(view.x+(x-w/2)/view.k),Math.floor(view.z+(y-h/2)/view.k)]
}

// 실제로 받은 열만 기록합니다. 0으로 채워진 미수신 청크는 이전 관측치를 지우지 않습니다.
export function sameScope(owners,scope,lands){
  return lands.filter(l=>{
    if(!l)return false
    if(!owners.has(l))owners.set(l,scope)
    return owners.get(l)===scope
  })
}
export class Atlas{
  tiles=new Map()
  tile(x,z,create=false){
    const a=x>>5,b=z>>5,key=a+','+b
    let t=this.tiles.get(key)
    if(!t&&create){
      if(this.tiles.size>=LIMIT)this.tiles.delete(this.tiles.keys().next().value)
      t={x:a*SIDE,z:b*SIDE,color:new Uint32Array(SIDE*SIDE),y:new Int16Array(SIDE*SIDE)}
      this.tiles.set(key,t)
    }
    return t
  }
  height(x,z){
    const t=this.tile(x,z),i=(x&31)+(z&31)*SIDE
    return t?.color[i]?t.y[i]:null
  }
  add(L){
    const {o,s:[W,H,D],p,v}=L,area=W*D,colors=p.map(n=>{
      const b=look(n)
      if(!b||!(b.solid||b.water||['fluid','half','low'].includes(b.shape)||/leaves/.test(n)))return 0
      const [r,g,k]=b.top||b.c1||[144,144,144]
      return (0xff000000|(k<<16)|(g<<8)|r)>>>0
    })
    const used=new Set()
    for(let z=0;z<D;z++)for(let x=0;x<W;x++){
      const i=x+z*W
      let y=H-1
      while(y>=0&&!colors[v[i+y*area]])y--
      if(y<0)continue
      const a=x+o[0],b=z+o[2],t=this.tile(a,b,true),q=(a&31)+(b&31)*SIDE
      used.add(t)
      const c=colors[v[i+y*area]],h=y+o[1]+1
      if(t.color[q]!==c||t.y[q]!==h){t.color[q]=c;t.y[q]=h;t.image=null}
    }
    for(const t of used){const key=(t.x>>5)+','+(t.z>>5);this.tiles.delete(key);this.tiles.set(key,t)}
  }
  image(t){
    if(t.image)return t.image
    const canvas=document.createElement('canvas');canvas.width=canvas.height=SIDE
    const ctx=canvas.getContext('2d'),img=ctx.createImageData(SIDE,SIDE)
    for(let i=0;i<t.color.length;i++){
      const c=t.color[i];if(!c)continue
      const prev=i>=SIDE&&t.color[i-SIDE]?t.y[i-SIDE]:t.y[i]
      const light=1+clamp((t.y[i]-prev)*.12,-.29,.21)+((i*13%7)-3)*.012
      for(let j=0;j<3;j++)img.data[i*4+j]=((c>>>(j*8))&255)*light
      img.data[4*i+3]=255
    }
    ctx.putImageData(img,0,0);return t.image=canvas
  }
}

// 입체 화면에서 누른 곳의 지표를 찾습니다. 이동 명령의 '봇이 설 수 있는 가까운 곳' 보정은 쓰지 않습니다.
export function ground(atlas,eye,d,base){
  const [x,y,z]=eye,[dx,dy,dz]=d
  for(let i=0;i<2048;i+=.5){
    const a=Math.floor(x+dx*i),b=Math.floor(z+dz*i),h=atlas.height(a,b)
    if(h!==null&&y+dy*i<=h&&y+dy*i>=h-3)return [a,b]
  }
  const t=(base-y)/dy
  return dy<-.05&&t>0&&t<1800?[Math.floor(x+dx*t),Math.floor(z+dz*t)]:null
}

// 원은 가운데와 반지름, 네모는 마주 보는 두 귀퉁이로 고릅니다.
export const MAXR=200
export const reach=(a,b)=>Math.min(MAXR,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])))
export const roundDraft=([x,z],r)=>'X '+x+' Z '+z+' 반경 '+r+'칸 원형으로 평지화해줘'
export function area(shape,a,b){
  if(shape==='round'){const r=reach(a,b);return {k:'plan',y:null,o:[a[0],a[1],r],b:[a[0]-r,a[1]-r,a[0]+r,a[1]+r]}}
  return {k:'plan',y:null,b:rect(a,b)}
}
// 평지화할 땅을 3D 화면 그대로 놓고 고릅니다. 위에서 본 평면 지도로는 무슨 지형인지 알 수 없었습니다(빠다씨 지시, 2026-12-29 03:13: “자유 시점으로 보되 여기서 이제 선택할 수 있게끔”, “원형이랑 네모랑 선택”). 되돌리지 마세요.
export function installSurvey(scene,{source,enabled,prepare,submit,toast}){
  const c=scene.canvas,el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
  const button=(label,fn,style)=>{const b=el('button',label,style);b.type='button';b.onclick=fn;return b}
  const root=el('div',null,'land-pick'),size=el('strong'),info=el('span');root.hidden=true;root.setAttribute('role','group');root.setAttribute('aria-label','평지화할 땅 고르기')
  const shapes={box:button('네모',()=>setShape('box')),round:button('원형',()=>setShape('round'))},tools={draw:button('땅 고르기',()=>setTool('draw')),look:button('시점 돌리기',()=>setTool('look'))}
  const go=button('여기 평지화하기',apply,'go'),row=(...l)=>{const d=el('div');d.append(...l);return d}
  root.append(row(el('b','평지화하기'),size,button('닫기',()=>finish())),info,row(shapes.box,shapes.round,tools.draw,tools.look,go));document.body.append(root)
  const dots=[0,1].map(()=>{const d=el('i',null,'land-dot');d.hidden=true;document.body.append(d);return d})
  const owners=new WeakMap(),pts=new Map()
  let atlas=new Atlas(),key='',last=[],data=null,on=false,shape='box',tool='draw',a=null,b=null,drag=null,undo=null,was='',raf=0,painted='',paintAt=0,hold=null,from=null
  try{if(localStorage.getItem('pb.land-shape')==='round')shape='round'}catch{}
  function reset(){finish();key='';atlas=new Atlas();last=[];data=null}
  function refresh(){
    const s=source();if(!s){if(key)reset();return false}
    if(key!==s.key){if(key)reset();key=s.key}
    data=s;const lands=sameScope(owners,s.scope,s.lands)
    if(lands.length!==last.length||lands.some((l,i)=>l!==last[i])){
      // 먼 땅부터 덧칠하여 겹친 곳은 가까운 봇의 정밀 지형을 우선합니다. 바뀌지 않은 넓은 땅은 다시 읽지 않습니다.
      let start=0;if(last.length===lands.length)while(lands[start]===last[start]&&start<lands.length)start++
      for(const l of lands.slice(start))atlas.add(l);last=lands;painted=''
    }
    return !!atlas.tiles.size
  }
  setInterval(()=>{if(on&&!document.hidden)refresh()},750)
  const mark=(set,k)=>{for(const n in set)set[n].setAttribute('aria-pressed',String(n===k))}
  function setShape(k){
    // 모양을 바꿔도 고른 땅의 가운데는 그대로 둡니다.
    if(k!==shape&&a){if(k==='round'){const [x,z,u,v]=rect(a,b),r=Math.max(1,Math.round(Math.max(u-x,v-z)/2));a=[Math.round((x+u)/2),Math.round((z+v)/2)];b=[a[0]+Math.min(r,MAXR),a[1]]}else{const r=reach(a,b),m=a;a=[m[0]-r,m[1]-r];b=[m[0]+r,m[1]+r]}}
    shape=k;try{localStorage.setItem('pb.land-shape',k)}catch{}mark(shapes,k);tell()
  }
  function setTool(k){tool=k;mark(tools,k);c.classList.toggle('box-aim',on&&k==='draw');tell()}
  function tell(){
    if(!on)return
    if(!a)size.textContent='';else if(shape==='round')size.textContent='반경 '+reach(a,b)+'칸';else{const [x,z,u,v]=rect(a,b);size.textContent=(u-x+1)+' × '+(v-z+1)+'칸'}
    info.textContent=tool==='look'?'끌어서 돌리고, 휠이나 두 손가락으로 확대해서 둘러보세요. 하얀 점은 끌어서 옮길 수 있어요.':!a?(shape==='round'?'원의 가운데를 누르고 바깥으로 끄세요':'땅을 누르고 끌어서 네모를 그리세요')+(phone.matches?' · 두 손가락으로 이동·확대':' · 오른쪽 단추로 이동, 휠로 확대')
      :shape==='round'?'가운데 X '+a[0]+', Z '+a[1]+' · 다시 끌면 새로 그려요':(([x,z,u,v])=>'X '+x+'~'+u+', Z '+z+'~'+v+' · 다시 끌면 새로 그려요')(rect(a,b))
    go.disabled=!a||!!drag
  }
  const phone=matchMedia('(pointer:coarse)')
  const spot=e=>{const r=scene.screenRay(e.clientX,e.clientY);return r&&data?ground(atlas,r.eye,r.d,data.bots[0][1][1]):null}
  const ends=()=>a?[a,shape==='round'?b:b]:[]
  function place(){
    // 두 점은 땅에 붙어 보이게 매 화면 다시 놓습니다.
    const m=scene.view,box=c.getBoundingClientRect()
    dots.forEach((d,i)=>{const p=ends()[i];if(!on||!p||!m){d.hidden=true;return}const y=atlas.height(...p)??data?.bots[0][1][1]??64,q=scene.project(m,p[0]+.5,y,p[1]+.5);d.hidden=!(q.w>0&&q.x>=0&&q.y>=0&&q.x<=box.width&&q.y<=box.height);d._x=q.x+box.left;d._y=q.y+box.top;d.style.transform='translate('+Math.round(d._x)+'px,'+Math.round(d._y)+'px)'})
  }
  function loop(now){
    if(!on)return;raf=requestAnimationFrame(loop);if(!enabled())return finish()
    const k=a?JSON.stringify([shape,a,b]):'';if(k!==painted&&now-paintAt>(drag?90:0)){painted=k;paintAt=now;scene.setPick(a?area(shape,a,b):{k:'none'})}
    place()
  }
  const near=e=>{let best=-1,d=phone.matches?30:18;dots.forEach((n,i)=>{if(n.hidden)return;const q=Math.hypot(n._x-e.clientX,n._y-e.clientY);if(q<d){d=q;best=i}});return best}
  function begin(e){
    const i=near(e);undo=a?[a,b]:null
    if(i>=0){if(shape==='round'&&i===0)drag={id:e.pointerId,move:[...a],b:[...b]};else{if(i===0)[a,b]=[b,a];drag={id:e.pointerId}}}
    else{if(tool!=='draw')return false;const at=spot(e);if(!at){toast('땅이 보이는 데를 눌러 주세요');return true}a=at;b=[...at];drag={id:e.pointerId}}
    tell();return true
  }
  function follow(e){
    const at=spot(e);if(!at)return
    if(drag.move){a=at;b=[drag.b[0]+at[0]-drag.move[0],drag.b[1]+at[1]-drag.move[1]]}
    else if(shape==='round'){const d=Math.hypot(at[0]-a[0],at[1]-a[1]);b=d>MAXR?[Math.round(a[0]+(at[0]-a[0])/d*MAXR),Math.round(a[1]+(at[1]-a[1])/d*MAXR)]:at}
    else b=[clamp(at[0],a[0]-2*MAXR,a[0]+2*MAXR),clamp(at[1],a[1]-2*MAXR,a[1]+2*MAXR)]
    tell()
  }
  const back=()=>{[a,b]=undo||[null,null];drag=null;tell()}
  function open(){
    if(on)return;if(!enabled()||!refresh())return toast('먼저 지형을 불러와 주세요')
    prepare();on=true;a=b=drag=null;painted='-';was=scene.group?'group':scene.mode
    if(scene.group||scene.mode!=='top')scene.show('top')
    const me=data.bots[0][1];scene.mapAt=[me[0],me[1],me[2]];Object.assign(scene.goal,{pitch:.8,dist:Math.max(scene.goal.dist,62)}) // 봇이 움직여도 고르던 땅이 밀리지 않게 화면을 그 자리에 둡니다.
    root.hidden=false;document.body.classList.add('land-picking');setShape(shape);setTool('draw');scene.wake(900);raf=requestAnimationFrame(loop)
  }
  function finish(){
    clearTimeout(hold);hold=null;pts.clear();if(!on)return
    on=false;cancelAnimationFrame(raf);root.hidden=true;for(const d of dots)d.hidden=true;c.classList.remove('box-aim');document.body.classList.remove('land-picking');scene.setPick(null);scene.mapAt=null
    if(was==='group')scene.groupView?.();else if(was&&was!=='top')scene.show(was);scene.wake(600)
  }
  async function apply(){
    if(!a||!refresh()||!on)return
    if(shape==='round'&&reach(a,b)<1)return toast('원을 조금 더 크게 그려 주세요')
    const text=shape==='round'?roundDraft(a,reach(a,b)):draft(rect(a,b));go.disabled=true
    try{if(await submit(text)!==false)finish()}finally{tell()}
  }
  // 고르는 동안의 손짓. 한 손가락(왼쪽 단추)은 땅 고르기이고, 두 손가락과 오른쪽 단추, 휠은 화면을 움직입니다.
  c.addEventListener('pointerdown',e=>{
    if(!on){
      // 3D 화면에서 땅을 꾹 눌러도 바로 고르기가 시작됩니다.
      clearTimeout(hold);hold=null;if(!e.isPrimary||e.button!==0||e.ctrlKey||!enabled()||!source())return
      from=e;hold=setTimeout(()=>{hold=null;if(!enabled()||!refresh())return;const at=spot(from);if(!at)return;scene.cancelGesture();open();a=at;b=[...at];drag={id:from.pointerId};pts.set(from.pointerId,[from.clientX,from.clientY]);tell()},460);return
    }
    if(e.pointerType!=='mouse'||e.button===0){pts.set(e.pointerId,[e.clientX,e.clientY])}
    if(pts.size===2&&drag){back();e.stopImmediatePropagation();return}
    if(pts.size>1){e.stopImmediatePropagation();return}
    if(e.button!==0||e.shiftKey)return
    if(begin(e)){e.stopImmediatePropagation();e.preventDefault();c.setPointerCapture(e.pointerId)}
    else pts.delete(e.pointerId) // 시점 돌리기에서는 화면이 스스로 처리합니다.
  },true)
  c.addEventListener('pointermove',e=>{
    if(hold&&from?.pointerId===e.pointerId&&Math.hypot(e.clientX-from.clientX,e.clientY-from.clientY)>(e.pointerType==='mouse'?6:12)){clearTimeout(hold);hold=null}
    const p=on&&pts.get(e.pointerId);if(!p)return
    e.stopImmediatePropagation();const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY
    if(pts.size===2){const o=[...pts.values()].find(q=>q!==p),x=p[0]-o[0],y=p[1]-o[1],d=Math.hypot(x,y);if(d>3)scene.zoom(Math.max(3,Math.hypot(x-dx,y-dy))/d);scene.pan(dx/2,dy/2);scene.wake(400);return}
    if(drag?.id===e.pointerId)follow(e)
  },true)
  for(const type of ['pointerup','pointercancel','lostpointercapture'])c.addEventListener(type,e=>{
    clearTimeout(hold);hold=null;if(!on||!pts.delete(e.pointerId))return
    e.stopImmediatePropagation();if(drag?.id!==e.pointerId)return
    if(type==='pointercancel')return back()
    drag=null;tell()
  },true)
  addEventListener('blur',()=>{pts.clear();if(drag)back()})
  addEventListener('keydown',e=>{if(on&&e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();if(drag)back();else finish()}},true)
  return {reset,open,close:finish,get on(){return on}}
}
