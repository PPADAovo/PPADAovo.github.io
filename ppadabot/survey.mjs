// 조작실 전용. 좌표와 지표는 현재 탭 메모리에서만 보관합니다.
import {look} from './blocks.mjs?v=8b17f514f5'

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

export function installSurvey(scene,{source,enabled,prepare,insert,toast}){
  const c=scene.canvas,el=(tag,text,cls)=>{
    const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n
  }
  const root=el('dialog',null,'survey'),map=el('canvas'),ctx=map.getContext('2d')
  root.setAttribute('aria-label','영역 편집');map.setAttribute('aria-label','북쪽이 위인 주변 지도. 드래그해서 영역을 바꾸세요')
  const top=el('header'),bottom=el('footer'),size=el('strong'),info=el('span'),fields=el('div',null,'survey-fields')
  const button=(label,fn,style)=>{const b=el('button',label,style);b.type='button';b.onclick=fn;return b}
  const inputs=['시작 X','시작 Z','끝 X','끝 Z'].map(label=>{
    const f=el('label',label),n=el('input');n.type='number';n.step=1;n.min=-30000000;n.max=30000000;n.required=true
    f.append(n);fields.append(f)
    n.onchange=()=>{
      if(inputs.some(i=>!i.checkValidity()))return
      const [x,z,u,v]=inputs.map(i=>i.valueAsNumber)
      a=[x,z];b=[u,v];fit()
    }
    return n
  })
  const apply=button('평지화 명령 넣기',()=>{
    for(const i of inputs)if(!i.reportValidity())return
    if(!refresh()||!root.open)return
    const box=rect(a,b)
    if(insert(draft(box)))finish()
    else warn('기존 입력이 있어요. 명령창을 비운 뒤 다시 시도하세요')
  },'go')
  const actions=el('div',null,'survey-actions')
  const allButton=button('주변 전체',()=>fit(true)),boxButton=button('선택 맞춤',()=>fit())
  actions.append(allButton,boxButton,apply)
  let framing='all'
  function frameMode(mode){
    framing=mode
    for(const [button,name] of [[allButton,'all'],[boxButton,'box']]){
      button.setAttribute('aria-pressed',String(name===mode))
      button.style.color=name===mode?'#ffeb67':''
    }
  }
  top.append(el('b','영역 편집'),size,button('닫기',()=>finish()))
  bottom.append(info,fields,actions);root.append(top,map,bottom);document.body.append(root)
  const owners=new WeakMap()
  let atlas=new Atlas(),key='',last=[],data,view,a,b,pointer=null,hold=null,origin,warning='',warnTimer,drag=false
  const warn=text=>{warning=text;draw();clearTimeout(warnTimer);warnTimer=setTimeout(()=>{warning='';draw()},3200)}
  function reset(){
    finish();key='';atlas=new Atlas();last=[];data=null
  }
  function refresh(){
    const s=source()
    if(!s){if(key)reset();return false}
    if(key!==s.key){if(key)reset();key=s.key}
    data=s
    const lands=sameScope(owners,s.scope,s.lands)
    if(lands.length!==last.length||lands.some((l,i)=>l!==last[i])){
      // 먼 땅부터 덧칠하여 겹친 곳은 가까운 봇의 정밀 지형을 우선합니다.
      // 정밀 지형만 갱신된 경우 변하지 않은 넓은 지도는 다시 읽지 않습니다.
      let start=0
      if(last.length===lands.length)while(lands[start]===last[start]&&start<lands.length)start++
      for(const l of lands.slice(start))atlas.add(l)
      last=lands
    }
    if(root.open)draw()
    return !!atlas.tiles.size
  }
  setInterval(()=>{if(!document.hidden)refresh()},750)
  function fit(all=false){
    if(!root.open)return
    const box=rect(a,b)
    frameMode(all?'all':'box')
    if(all){
      for(const t of atlas.tiles.values()){
        box[0]=Math.min(box[0],t.x);box[1]=Math.min(box[1],t.z)
        box[2]=Math.max(box[2],t.x+31);box[3]=Math.max(box[3],t.z+31)
      }
    }
    view=fitMap(box,map.clientWidth,map.clientHeight);draw()
  }
  function draw(){
    if(!root.open||!view||!data)return
    const w=map.clientWidth,h=map.clientHeight,dpr=Math.min(devicePixelRatio||1,2)
    if(!w||!h)return
    if(map.width!==Math.round(w*dpr)||map.height!==Math.round(h*dpr)){map.width=Math.round(w*dpr);map.height=Math.round(h*dpr)}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);ctx.imageSmoothingEnabled=false
    const k=view.k,X=x=>Math.round(w/2+(x-view.x)*k),Z=z=>Math.round(h/2+(z-view.z)*k)
    for(const t of atlas.tiles.values()){
      const x=X(t.x),z=Z(t.z),r=X(t.x+SIDE),s=Z(t.z+SIDE)
      if(r>0&&s>0&&x<w&&z<h)ctx.drawImage(atlas.image(t),x,z,r-x,s-z)
    }
    if(k>=8){
      ctx.fillStyle='#08141e24'
      for(let x=X(0)%k;x<w;x+=k)ctx.fillRect(Math.round(x),0,1,h)
      for(let z=Z(0)%k;z<h;z+=k)ctx.fillRect(0,Math.round(z),w,1)
    }
    const [x,z,u,v]=rect(a,b),width=u-x+1,depth=v-z+1
    const frame=([l,m,r,s])=>[X(l),Z(m),X(r+1)-X(l),Z(s+1)-Z(m)]
    const plan=data.zone
    if(plan?.k==='plan'&&plan.b){
      ctx.strokeStyle='#fff6bb';ctx.setLineDash([5,5]);ctx.lineWidth=2
      if(plan.o){const [cx,cz,r]=plan.o;ctx.beginPath();ctx.arc(X(cx+.5),Z(cz+.5),(r+.5)*k,0,Math.PI*2);ctx.stroke()}
      else ctx.strokeRect(...frame(plan.b))
      ctx.setLineDash([])
    }
    const box=frame([x,z,u,v]);ctx.fillStyle='#ffd53936';ctx.fillRect(...box)
    ctx.lineWidth=4;ctx.strokeStyle='#362906';ctx.strokeRect(...box);ctx.lineWidth=2;ctx.strokeStyle='#ffe550';ctx.strokeRect(...box)
    ctx.font='16px Dung, sans-serif';ctx.textAlign='center'
    for(const [id,m] of data.bots){
      const i=X(m[0]),j=Z(m[2]);ctx.fillStyle='#132434';ctx.fillRect(i-15,j-22,30,19)
      ctx.fillStyle='#86edff';ctx.fillText(id+'호',i,j-8);ctx.fillRect(i-3,j-3,6,6)
    }
    for(const [i,j] of [a,b]){ctx.fillStyle='#221e17';ctx.fillRect(X(i+.5)-5,Z(j+.5)-5,10,10);ctx.fillStyle='#ffeb67';ctx.fillRect(X(i+.5)-3,Z(j+.5)-3,6,6)}
    ctx.fillStyle='#0a1821d9';ctx.fillRect(8,8,56,25);ctx.fillStyle='white';ctx.fillText('↑ 북쪽',36,26)
    size.textContent=width.toLocaleString('ko-KR')+' × '+depth.toLocaleString('ko-KR')+'칸'
    const span=Math.round(w/k)+' × '+Math.round(h/k)
    info.textContent=warning||(drag?'놓으면 범위 확정':'화면 '+span+'칸')+' · 빗금은 미탐색 · '+data.bots.length+'대 연결'
    info.classList.toggle('alert',!!warning)
    apply.disabled=drag
  }
  function sync(){
    ;[...a,...b].forEach((v,i)=>inputs[i].value=v)
  }
  function finish(){
    clearTimeout(hold);hold=null;pointer=null;drag=false;warning=''
    if(root.open)root.close()
  }
  function start(e){
    const ray=scene.screenRay(e.clientX,e.clientY)
    if(!ray||!refresh()||pointer!==e.pointerId)return
    prepare()
    const at=ground(atlas,ray.eye,ray.d,data.bots[0][1][1])
    if(!at){finish();toast('지형을 꾹 눌러 영역을 지정하세요');return}
    a=at;b=at;drag=true;sync();frameMode('drag');root.show()
    const r=map.getBoundingClientRect()
    // 처음 누른 블록은 포인터 밑에 그대로 두고, 양쪽에 보이는 땅을 최대한 담습니다.
    const px=e.clientX-r.left,py=e.clientY-r.top
    let k=12
    for(const t of atlas.tiles.values()){
      const dx=t.x-a[0]-.5,dz=t.z-a[1]-.5
      if(dx<0)k=Math.min(k,px/-dx)
      if(dx+SIDE>0)k=Math.min(k,(r.width-px)/(dx+SIDE))
      if(dz<0)k=Math.min(k,py/-dz)
      if(dz+SIDE>0)k=Math.min(k,(r.height-py)/(dz+SIDE))
    }
    k=Math.max(Math.min(r.width,r.height)/250,k)
    view={x:a[0]+.5-(e.clientX-r.left-r.width/2)/k,z:a[1]+.5-(e.clientY-r.top-r.height/2)/k,k}
    draw()
  }
  function point(e){
    // 표시줄 배치나 화면 크기가 달라져도 손을 가만히 두면 처음 누른 한 칸만 선택합니다.
    if(e.currentTarget===c)return [a[0]+Math.round((e.clientX-origin[0])/view.k),a[1]+Math.round((e.clientY-origin[1])/view.k)]
    const r=map.getBoundingClientRect()
    return cell(view,e.clientX-r.left,e.clientY-r.top,r.width,r.height)
  }
  function move(e){
    if(e.pointerId!==pointer)return
    if(!root.open){
      if(Math.hypot(e.clientX-origin[0],e.clientY-origin[1])>(e.pointerType==='mouse'?6:12))finish()
      return
    }
    e.stopImmediatePropagation();b=point(e);sync();draw()
  }
  function end(e){
    if(e.pointerId!==pointer)return
    clearTimeout(hold);hold=null;pointer=null
    if(!root.open)return
    e.stopImmediatePropagation();e.preventDefault()
    if(e.type!=='pointerup'){finish();return}
    b=point(e);drag=false;sync()
    if(e.currentTarget===c){root.close();root.showModal();fit(true)}
    else fit(framing==='all')
  }
  c.addEventListener('pointerdown',e=>{
    if(pointer!==null){if(!root.open)finish();return}
    if(!e.isPrimary||e.button!==0||!enabled()||!source())return
    pointer=e.pointerId;origin=[e.clientX,e.clientY]
    hold=setTimeout(()=>{if(enabled()&&pointer===e.pointerId)start(e)},460)
  },true)
  map.onpointerdown=e=>{
    if(pointer!==null||e.button!==0||!e.isPrimary)return
    map.setPointerCapture(e.pointerId);pointer=e.pointerId;drag=true
    const p=point(e),near=q=>Math.hypot(p[0]-q[0],p[1]-q[1])*view.k<14
    if(near(a)&&(!near(b)||Math.hypot(p[0]-a[0],p[1]-a[1])<Math.hypot(p[0]-b[0],p[1]-b[1])))a=b
    else if(!near(b))a=p
    b=p;sync();draw()
  }
  for(const n of [c,map]){
    n.addEventListener('pointermove',move,true)
    for(const type of ['pointerup','pointercancel','lostpointercapture'])n.addEventListener(type,end,true)
  }
  map.oncontextmenu=e=>e.preventDefault()
  map.onwheel=e=>{e.preventDefault();if(drag)return;frameMode('zoom');view.k=clamp(view.k*Math.exp(-e.deltaY*.0015),.15,48);draw()}
  root.oncancel=finish
  let lastSize=''
  new ResizeObserver(()=>{
    if(!root.open||drag)return
    const size=map.clientWidth+','+map.clientHeight
    if(size===lastSize)return
    lastSize=size
    if(framing==='zoom')draw()
    else fit(framing==='all')
  }).observe(map)
  addEventListener('blur',()=>{if(pointer!==null)finish()})
  addEventListener('keydown',e=>{if(root.open){e.stopImmediatePropagation();if(e.key==='Escape'){e.preventDefault();finish()}}},true)
  function open(){
    if(!enabled()||!refresh())return toast('먼저 지형을 불러와 주세요')
    prepare()
    const [x,,z]=data.bots[0][1]
    a=[Math.floor(x),Math.floor(z)];b=[...a]
    sync();root.showModal();fit(true)
  }
  return {reset,open}
}
