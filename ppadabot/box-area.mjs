// 화면에서 그린 사각형으로 고릅니다. 지형이나 풀은 후보에 넣지 않습니다.
const mate={E:[1,0],W:[-1,0],S:[0,1],N:[0,-1]}
const label={c:'상자',s:'셜커 상자',e:'엔더 상자'}
export function boxes(lands,cut=null){
  const found=new Map()
  for(const L of lands){
    if(!L)continue
    const {o,s:[W,H,D],p,v}=L,N=W*D
    const types=p.map(raw=>{
      const [n,t='']=raw.replace(/^minecraft:/,'').split('#')
      const kind=n==='ender_chest'?'e':/^(?:\w+_)?shulker_box$/.test(n)?'s':/^(?:chest|trapped_chest|(?:\w+_)?copper_chest)$/.test(n)?'c':null
      return kind&&{kind,dir:kind==='c'&&mate[t[1]],name:n}
    })
    if(!types.some(Boolean))continue
    for(let i=0,end=Math.min(v.length,N*(cut==null?H:cut+1));i<end;i++){
      const t=types[v[i]];if(!t)continue
      const x=o[0]+i%W,y=o[1]+Math.floor(i/N),z=o[2]+Math.floor(i%N/W)
      const [dx,dz]=t.dir||[0,0],at=[Math.min(x,x+dx),y,Math.min(z,z+dz)]
      const id=at.join()
      if(!found.has(id))found.set(id,{at,id,kind:t.kind,name:t.name,big:!!t.dir,center:[x+.5+dx/2,y+.46,z+.5+dz/2]})
    }
  }
  return [...found.values()]
}
export function inside(list,a,b){
  const pad=Math.hypot(a[0]-b[0],a[1]-b[1])<7?17:0
  const all=list.filter(({u,v})=>u>=Math.min(a[0],b[0])-pad&&u<=Math.max(a[0],b[0])+pad&&v>=Math.min(a[1],b[1])-pad&&v<=Math.max(a[1],b[1])+pad)
  if(pad)return all.sort((m,n)=>Math.hypot(m.u-a[0],m.v-a[1])-Math.hypot(n.u-a[0],n.v-a[1])).slice(0,1)
  return all.sort((m,n)=>m.v-n.v||m.u-n.u)
}
export function message(op,data,list){
  return ['>상자영역',op,encodeURIComponent(data.world),data.dim,...list.filter(c=>c.kind!=='e').map(c=>c.id+','+c.kind)].join(' ')
}
export function installBoxes(scene,{h,btn,source,enabled,prepare,submit,toast,menu}){
  const c=scene.canvas,shade=h('canvas',{id:'box-shade',hidden:true}),ctx=shade.getContext('2d')
  const dialog=h('dialog',{id:'box-review','aria-label':'선택한 상자'}),hint=h('div',{id:'box-hint',hidden:true},'상자를 감싸도록 드래그하세요 ',btn('취소',reset))
  document.body.append(shade,hint,dialog)
  let drag=null,armed=false,ctrl=false,scope=null,saving=false
  function reset(){
    ctrl=false;armed=false;drag=null;scope=null;hint.hidden=shade.hidden=true
    c.classList.remove('box-aim')
    if(dialog.open)dialog.close()
  }
  function arm(){reset();armed=true;hint.hidden=false;c.classList.add('box-aim')}
  function candidates(s){
    // 선택 시작 시에만 현재 로드된 블록을 읽습니다.
    return boxes(s.lands,scene.cut).filter(b=>Math.hypot(...b.at.map((n,i)=>n-s.bots[0][1][i]))<=192)
  }
  function draw(){
    const {a,b,points}=drag
    const selected=inside(points,a,b),set=new Set(selected)
    ctx.clearRect(0,0,shade.width,shade.height)
    ctx.fillStyle='#75d7fa26';ctx.fillRect(...a,b[0]-a[0],b[1]-a[1])
    ctx.lineWidth=2;ctx.strokeStyle='#ffdf54';ctx.strokeRect(...a,b[0]-a[0],b[1]-a[1])
    for(const p of points){
      const r=set.has(p)?7:4
      ctx.strokeStyle='#111b';ctx.strokeRect(p.u-r-1,p.v-r-1,2*r+2,2*r+2)
      ctx.strokeStyle=set.has(p)?'#ffe457':'#c2f6ff';ctx.strokeRect(p.u-r,p.v-r,2*r,2*r)
    }
    return selected
  }
  function review(list){
    if(!list.length){reset();return toast('상자가 없어요. 드래그할 때 표시되는 네모를 포함해 주세요')}
    const rows=h('div',{className:'bx-list'}),count=h('strong'),note=h('small'),actions=h('div',{className:'bx-actions'})
    const choices=list.map(p=>{
      const locked=p.kind==='e',check=h('input',{type:'checkbox',checked:!locked,disabled:locked,on:{change:update}})
      const [x,y,z]=p.at
      const type=locked?'엔더 상자 · 조회만':p.big?'큰 상자':p.name==='trapped_chest'?'덫 상자':label[p.kind]
      rows.append(h('label',{},check,h('span',{},type),h('code',{},'X '+x+'   Y '+y+'   Z '+z)))
      return {check,p}
    })
    const selected=()=>choices.filter(v=>v.check.checked&&!v.check.disabled).map(v=>v.p)
    const all=btn('전체 선택',()=>{const on=!selected().length||choices.some(v=>!v.check.checked&&!v.check.disabled);for(const v of choices)if(!v.check.disabled)v.check.checked=on;update()})
    function update(){
      const n=selected().length
      count.textContent='상자 '+list.length+'개 중 '+n+'개 선택'
      all.textContent=n&&!choices.some(v=>!v.check.checked&&!v.check.disabled)?'선택 해제':'전체 선택'
      note.textContent=n>60?'한 번에 60개까지 선택하세요':!n?'엔더 상자는 내용물이 개인별로 달라 위치만 표시합니다':'높이(Y)와 좌표를 확인하세요. 벽 뒤의 상자도 포함될 수 있습니다.'
      for(const b of actions.children)b.disabled=!n||n>60||saving
    }
    async function run(op){
      if(saving)return
      const data=source(),items=selected()
      if(!data||data.key!==scope||!enabled()||!items.length||items.length>60){reset();return toast('화면이 바뀌었어요. 다시 선택해 주세요')}
      const now=new Map(candidates(data).map(v=>[v.id,v]))
      if(items.some(v=>now.get(v.id)?.name!==v.name||now.get(v.id)?.big!==v.big)){reset();return toast('상자 위치나 종류가 바뀌었어요. 다시 선택해 주세요')}
      saving=true;update()
      try{await submit(message(op,data,items),op,items);reset()}
      catch(e){saving=false;update();note.textContent=e.message||'상자 명령을 보내지 못했습니다';return}
      saving=false;update()
    }
    for(const [op,title] of [['지정','AI 전용 지정'],['해제','AI 전용 해제'],['정리','선택 상자 정리'],['넣기','여기에 짐 넣기']])actions.append(btn(title,()=>run(op),op==='정리'?'go':''))
    dialog.replaceChildren(h('header',{},count,btn('닫기',reset)),h('div',{className:'bx-bar'},all,btn('다시 선택',arm)),rows,note,actions,h('small',{},'정리는 선택한 상자끼리만 합칩니다. 짐 넣기는 봇 가방의 남는 물건만 옮깁니다.'))
    update();dialog.showModal()
  }
  c.addEventListener('pointerdown',e=>{
    if(drag){e.stopImmediatePropagation();reset();return}
    if(!armed&&!e.ctrlKey)return
    ctrl=false;e.stopImmediatePropagation();e.preventDefault()
    if(!e.isPrimary||e.button!==0||!enabled())return reset()
    const data=source(),m=scene.view
    if(!data||!m){reset();return toast('현재 지도가 들어온 뒤 다시 선택해 주세요')}
    prepare();scope=data.key;c.setPointerCapture(e.pointerId)
    const r=c.getBoundingClientRect(),points=[]
    for(const p of candidates(data)){
      const q=scene.project(m,...p.center)
      if(q.w>0&&q.d>=0&&q.d<=1&&q.x>=0&&q.x<=r.width&&q.y>=0&&q.y<=r.height)points.push({...p,u:q.x+r.left,v:q.y+r.top})
    }
    shade.width=innerWidth;shade.height=innerHeight;shade.hidden=false;hint.hidden=true
    const a=[e.clientX,e.clientY];drag={a,b:a,points,id:e.pointerId};draw()
  },true)
  for(const type of ['pointermove','pointerup','pointercancel','lostpointercapture'])c.addEventListener(type,e=>{
    if(!drag||drag.id!==e.pointerId)return
    e.stopImmediatePropagation()
    if(type==='pointermove'){drag.b=[e.clientX,e.clientY];draw();return}
    if(type!=='pointerup')return reset()
    drag.b=[e.clientX,e.clientY];const list=draw()
    drag=null;armed=false;shade.hidden=true;c.classList.remove('box-aim');review(list)
  },true)
  addEventListener('keydown',e=>{
    if(e.key==='Escape'&&(armed||drag||dialog.open)){e.preventDefault();e.stopImmediatePropagation();return reset()}
    if(e.repeat)return
    ctrl=e.key==='Control'&&!e.target.closest?.('input,textarea,[contenteditable]')&&!armed&&!dialog.open&&enabled()&&!!source()
  },true)
  addEventListener('keyup',e=>{if(e.key==='Control'&&ctrl){ctrl=false;if(enabled()&&source())menu()}},true)
  addEventListener('blur',()=>{ctrl=false;if(drag)reset()})
  addEventListener('resize',()=>{if(drag)reset()})
  dialog.oncancel=reset
  return {arm,reset}
}
