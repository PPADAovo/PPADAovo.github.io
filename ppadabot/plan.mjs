import {zoneMap,zoneNames,TINT} from './area.mjs?v=cff462e041'
// 봇이 물어본 것을 화면에서 바로 대답하는 상자(빠다씨 지시, 2026-12-26). 계획을 세우고 묻는 것은 계획판의 시작·취소로 답합니다.
export function askBoard({h,btn,send,place,select,reject}){
  const box=h('section',{id:'ask',className:'dark',hidden:true,role:'status','aria-label':'빠다봇의 질문'});place.append(box);let key='',sent=''
  function paint(q,{may=false}={}){
    const id=q?q.at+q.text:'';if(!may||!q||sent===id){if(!box.hidden)box.hidden=true;key='';return}
    if(key===id){if(box.hidden)box.hidden=false;return}key=id;box.hidden=false
    const say=text=>async()=>{sent=id;box.hidden=true;await send(text)}
    box.replaceChildren(h('p',{},q.text,q.alt&&h('span',{className:'alt'},' '+q.alt)),h('div',{className:'plan-acts'},q.petition&&select?btn('봇 선택',()=>select(q.petition),'small go'):btn(q.yes,say('응'),'small go'),q.petition&&reject?btn('거절',()=>reject(q.petition),'small'):btn(q.no,say('아니'),'small')))
  }
  return {paint}
}
// 큰 땅 작업의 계획판. 봇이 보내는 계획표를 위에서 내려다본 구역 지도와 진행 막대로 보여 줍니다.
const num=n=>Number(n||0).toLocaleString('ko-KR')
const span=s=>s<90?'1분쯤':s<3600?Math.max(1,Math.round(s/60))+'분쯤':Math.floor(s/3600+.09)+'시간'+(s<36000&&s%3600>=600&&s%3600<3276?' '+Math.round(s%3600/600)*10+'분':'')+'쯤'
const NAMES={ask:'확인 대기',on:'작업 중',rest:'잠시 쉬는 중',stop:'멈춤',tidy:'흙 정리 중',done:'완료'}
const KEEP='ppada-plan-fold'
const LOOK=['wait','now','done','fail','mate']
export function planBoard({h,btn,send,place}){
  const box=h('section',{id:'plan',className:'dark',hidden:true,'aria-label':'작업 계획'});place.append(box)
  // 상자는 통째로 접을 수 있습니다. 접으면 제목과 퍼센트만 남고, 접어 둔 것은 이 브라우저가 기억합니다(빠다씨 지시, 2026-12-26).
  let key='',open=null,shown=null,shut=false;try{shut=localStorage.getItem(KEEP)==='1'}catch{}
  const fold=v=>{shut=v;try{localStorage.setItem(KEEP,v?'1':'0')}catch{}paint(...shown);box.querySelector('.plan-head')?.focus({preventScroll:true})}
  const tileName=(t,i,l)=>(l?.[i]||i+1)+' 구역 '+['대기','작업 중','완료','못 함','다른 봇이 하는 중'][t[4]]+' '+(t[5]&&!t[2]?'가서 셀 예정':num(t[3])+'/'+num(t[2])+'칸')
  // 구역 이름은 작은 지도에서는 깨알 같아서, 지도를 누르면 화면 가득 커지고 다시 누르면 돌아옵니다.
  let big=false;const zoom=e=>{big=!big;e.currentTarget.classList.toggle('big',big);e.currentTarget.title=big?'누르면 작게 보기':'누르면 크게 보기'}
  // 원은 마인크래프트 원 도안처럼 블록 하나를 점 하나로 찍습니다. 파는 칸과 똑같은 모양입니다(빠다씨 지시, 2026-12-27 16:50: “원 그리는 사이트 있잖아 그거처럼”).
  // 구역의 모양이나 상태가 바뀔 때만 원형 지도를 다시 칠합니다.
  let savedDots=null,dotsKey=''
  function dots(p){
    const key=JSON.stringify([p.zones.r,p.zones.g,p.zones.s])
    if(savedDots&&key===dotsKey)return savedDots
    const {r,g,s}=p.zones,own=zoneMap(r,g),W=2*r+1,k=Math.max(1,Math.min(12,Math.floor(1000/W))),c=h('canvas',{className:'plan-dots'+(big?' big':''),role:'button',tabIndex:0,title:'누르면 크게 보기',on:{click:zoom,keydown:e=>{if(e.key==='Enter'||e.key===' '||big&&e.key==='Escape'){e.preventDefault();zoom(e)}}},'aria-label':'반경 '+r+'칸 원, 구역 '+s.length+'곳 가운데 '+[...s].filter(v=>v==='2').length+'곳 완료'}),q=c.getContext('2d');c.width=c.height=W*k
    const ink=(a,m)=>'rgb('+a.map(v=>Math.round(v*m)).join()+')',tone=[[132,138,150],...TINT.slice(1)]
    for(let z=0;z<W;z++)for(let x=0;x<W;x++){const i=own[x+z*W];if(i<0)continue
      const edge=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const X=x+a,Z=z+b;return X<0||Z<0||X>=W||Z>=W||own[X+Z*W]!==i});q.fillStyle=ink(tone[+s[i]]||tone[0],(edge?.72:1)-((x+z)&1?.07:0));q.fillRect(x*k,z*k,k,k)}
    // 구역 이름을 조각 한가운데에 적습니다. 지금 하는 구역은 크게 적습니다.
    const names=zoneNames(g),sum=names.map(()=>[0,0,0]);for(let z=0;z<W;z++)for(let x=0;x<W;x++){const v=sum[own[x+z*W]];if(v){v[0]+=x;v[1]+=z;v[2]++}}
    q.textAlign='center';q.textBaseline='middle';q.lineJoin='round';if(names.length>1)sum.forEach(([x,z,n],i)=>{if(!n)return;const on=s[i]==='1'||s[i]==='4',f=Math.max(20,Math.min(on?52:44,Math.sqrt(n)*k*(on?.42:.36)));q.font='bold '+f+'px Dung,sans-serif';q.lineWidth=f*.26;q.strokeStyle='rgba(16,18,24,.85)';q.fillStyle=on?'#fff':'rgba(255,255,255,.86)';const X=(x/n+.5)*k,Y=(z/n+.5)*k;q.strokeText(names[i],X,Y);q.fillText(names[i],X,Y)})
    savedDots=c;dotsKey=key;return c
  }
  function map(p){
    if(p.zones)return dots(p)
    const cols=Math.max(...p.tiles.map(t=>t[0]))+1,rows=Math.max(...p.tiles.map(t=>t[1]))+1,grid=h('div',{className:'plan-map',role:'img','aria-label':'구역 '+p.tiles.length+'곳 가운데 '+p.count+'곳 완료'})
    grid.style.gridTemplateColumns='repeat('+cols+',var(--t))';grid.style.gridTemplateRows='repeat('+rows+',var(--t))'
    if(p.round){const [x,z,r]=p.round.map(v=>'calc(var(--t)*'+v.toFixed(3)+')');grid.classList.add('round');grid.style.clipPath='circle('+r+' at '+x+' '+z+')'} // 반경으로 시킨 땅은 네모 계단이 아니라 원으로 보입니다(빠다씨 지시, 2026-12-27: “이건 원이 아니잖아”).
    p.tiles.forEach((t,i)=>{const c=h('span',{className:LOOK[t[4]]+(t[5]?' far':''),title:tileName(t,i,p.names)},h('i',{}));c.style.gridColumn=t[0]+1;c.style.gridRow=t[1]+1;c.firstChild.style.height=(t[4]===2?100:t[2]?Math.min(100,t[3]/t[2]*100):0)+'%';grid.append(c)})
    return grid
  }
  let sureAt=0
  function acts(p,may){
    if(!may)return null
    const say=text=>async e=>{e.currentTarget.disabled=true;await send(text)}
    if(p.state==='ask')return h('div',{className:'plan-acts'},btn('시작',say('응'),'small go'),btn('취소',say('아니'),'small'))
    // 아예 그만두기는 되돌릴 수 없어서 한 번 더 누르게 합니다.
    const quit=btn(Date.now()<sureAt?'정말 삭제':'작업 삭제',async e=>{if(Date.now()<sureAt){sureAt=0;e.currentTarget.disabled=true;await send('작업 아예 그만둬')}else{sureAt=Date.now()+5000;e.currentTarget.textContent='정말 삭제'}},'small stop')
    if(p.state==='stop')return h('div',{className:'plan-acts'},btn('이어서 하기',say('이어서 해'),'small go'),quit)
    if(p.state==='on'||p.state==='rest'||p.state==='tidy')return h('div',{className:'plan-acts'},btn('멈추기',say('멈춰'),'small'),quit)
    return null
  }
  function paint(p,{may=false,small=false}={}){
    shown=[p,{may,small}]
    const hide=!p?.tiles?.length
    if(box.hidden!==hide)box.hidden=hide
    if(hide){key='';savedDots=null;return}
    const wide=open??!small,folded=shut&&p.state!=='ask',k=JSON.stringify(folded?[p.title,p.state,p.pct,p.tail,may]:[p,may,wide]);if(k===key)return;key=k
    const pct=p.state==='done'?100:p.pct,left=Math.max(0,p.total-p.done),row=(a,b)=>[h('dt',{},a),h('dd',{},b)]
    const toggle=h('button',{type:'button',className:'plan-head','aria-expanded':String(!folded),title:folded?'작업 상자 펼치기':'작업 상자 접기',on:{click:()=>fold(!folded)}},h('b',{},p.title),!folded&&h('span',{className:'plan-state is-'+p.state},NAMES[p.state]||''),h('span',{className:'plan-pct'},pct+'%'),p.state!=='ask'&&h('span',{className:'plan-mark','aria-hidden':'true'},folded?'▼':'▲'))
    box.classList.toggle('folded',folded);if(folded)return box.replaceChildren(toggle)
    const bar=h('div',{className:'plan-bar',role:'progressbar','aria-valuemin':0,'aria-valuemax':100,'aria-valuenow':pct,'aria-label':'진행'},h('i',{}));bar.firstChild.style.width=pct+'%'
    const sum=h('p',{className:'plan-sum'},p.state==='ask'?'약 '+num(p.total)+'칸 · '+span(p.eta)+' 걸려요':p.state==='done'||p.state==='tidy'?num(p.done)+'칸 끝':p.tail?'마무리 · '+p.tail:[h('span',{},num(p.done)+' / '+num(p.total)+'칸'),h('span',{},span(p.eta)+' 남음')])
    const detail=h('button',{type:'button',className:'plan-more','aria-expanded':String(wide),on:{click:()=>{open=!wide;paint(...shown)}}},wide?'구역 지도 접기':'구역 지도 보기')
    const seen=new Set(p.zones?[...p.zones.s].map(Number):p.tiles.map(v=>v[4])),legend=h('ul',{className:'plan-key'},['대기','작업 중','완료','못 함','다른 봇'].map((n,i)=>{if(!seen.has(i))return null;const c=h('i',{className:LOOK[i]});if(p.zones&&i)c.style.background='rgb('+TINT[i].join()+')';return h('li',{},c,n)}))
    const more=wide?[map(p),legend,h('dl',{},
      row('구역',p.count+' / '+(p.n||p.tiles.length)),
      left&&p.state!=='ask'?row('남은 양',num(left)+'칸'):null,
      p.box?row('범위','X '+p.box[0]+'~'+p.box[1]+', Z '+p.box[2]+'~'+p.box[3]):null,
      p.box?row('높이','Y '+p.Y+(p.title==='땅 평평하게'?'에 맞춤':' 위로')):null,
      p.pits?row('메운 구덩이',p.pits+'군데'):null,
      p.stored?row('상자에 넣음',num(p.stored)+'개'):null,
      p.crates?.length?row('상자 자리',p.crates.at(-1).join(', ')):null),p.why?h('p',{className:'plan-why'},p.why):null]:[]
    box.replaceChildren(...[toggle,bar,sum,detail,...more.flat(),acts(p,may)].filter(Boolean))
  }
  return {paint}
}
// 집 짓기 상자. 미리 보기, 짓는 중, 기억해 둔 집을 한 자리에서 같은 모양으로 보여 줍니다(빠다씨 지시, 2026-12-27 17:49: “미리보기나 작업중, 기억 UI 개선해”).
// house는 봇의 house.js sheet(), zone은 zone.js가 보내는 k:'house'입니다. 관람실에는 house가 오지 않아 나오지 않습니다.
const HOUSE={see:'미리 보기',on:'짓는 중',stock:'재료 모으기',sent:'확정 요청 중',done:'완료',review:'검토 필요',move:'자리 변경',keep:'기억 중'},FOLD='ppada-house-fold',IDLE=/^(대기 중|쉬는 중|정지 중)$/
export function houseState(house,zone,ask,act=''){
  if(!house)return null
  const z=zone?.k==='house'?zone:null,now=house.now,left=house.left,pct=(a,b)=>b?Math.min(100,Math.floor(a/b*100)):0
  const confirmed=now?.receipt||left?.receipt,finished=house.finished
  if(z&&!z.on&&!(z.g?.receipt&&!z.g?.from)&&!(z.g?.ticket&&[confirmed,finished?.receipt].includes(z.g.ticket))&&!((now?.receipt||left?.receipt)&&z.g?.ticket!==house.ticket)){const b=z.b;return {mode:'see',...(Number.isInteger(z.g?.turn)&&{hand:z.g.hand,crew:z.g.crew,creative:house.creative}),numbered:house.numbered,from:z.g?.from,moving:z.g?.receipt,ticket:z.g?.ticket,unknown:z.g?.unknown,...(house.floor&&{floor:true}),...(house.ticket&&{asked:house.ticket}),title:now?.title||'지을 집',size:b?[b[3]-b[0],b[5]-b[2],b[4]-b[1]]:null,bad:z.r.filter(r=>r[4]===2).length,wreck:z.g?.wreck?.say||'',ask:ask&&/지을까/.test(ask.text)&&(!z.g?.ticket||z.g.ticket===house.ticket)?ask:null}}
  // 멈춘 집도 now로 옵니다. 봇이 쉬고 있으면 기억해 둔 집입니다.
  if(now?.repairing)return {mode:'on',title:'다른 집 빈칸 보수 중',done:0,all:0,repairing:true}
  if(now&&(z?.on||!IDLE.test(act)))return now.stage==='stock'?{mode:'stock',...now,need:now.need||[],ticket:z?.g?.ticket}:{mode:'on',...(now.crew&&{crew:now.crew,active:now.active}),receipt:now.receipt,title:now.title,done:now.done,all:now.all,pct:pct(now.done,now.all),again:now.again}
  if(now)return {mode:'keep',...(house.endHouse&&{end:now.receipt}),title:now.title,done:now.done,all:now.all,pct:pct(now.done,now.all),say:'이어서 해'}
  if(left?.key)return {mode:'keep',...(house.endHouse&&{end:left.receipt}),title:left.title||'짓던 집',done:left.done,all:left.all,pct:pct(left.done,left.all),auto:left.on,say:'도면 '+left.key+' 지어 이어서'}
  if(finished&&Date.now()-finished.at<1800000)return {...finished,mode:finished.issues?'review':'done',pct:pct(finished.done,finished.all)}
  return null
}
export function houseBoard({h,btn,send,place,scene,ownerAt,prepare,toast}){
  const box=h('section',{id:'house',className:'dark',hidden:true,'aria-label':'집 짓기'});place.append(box)
  let key='',shown=null,shut=false,sent='';try{shut=localStorage.getItem(FOLD)==='1'}catch{}
  const say=text=>async e=>{const b=e.currentTarget;b.disabled=true;await send(text);b.disabled=false}
  const locks=new Map(),lockKey=id=>'pb.house.confirm.'+id
  function pending(id){
    if(!id)return 0
    let at=locks.get(id)||0
    try{at=Math.max(at,Number(localStorage.getItem(lockKey(id)))||0)}catch{}
    return at
  }
  let retryTimer
  function submit(s,retry=false){
    const id=s.ticket
    if(!id||!s.numbered||shown?.[0]?.ticket!==id||!shown[1].may)return
    const at=Date.now(),last=pending(id)
    if(last&&(!retry||at-last<8000))return
    locks.set(id,at);try{localStorage.setItem(lockKey(id),String(at))}catch{}
    scene?.endDraft();refresh()
    return send('도면확정 '+id).catch(()=>toast('연결이 끊겼어요. 같은 번호로 다시 보낼 수 있어요.'))
  }
  const dot=(cls,text)=>h('li',{},h('i',{className:cls}),text)
  // waiting: 봇이 옮긴 자리를 다시 보는 동안. build면 겹치는 것이 없을 때 바로 짓습니다(빠다씨 지시, 2026-12-29 11:35: “건축 확정”).
  let waiting=null,timer,collapsedTicket
  const askKey=q=>q?q.at+q.text:''
  function arm(ms){clearTimeout(timer);timer=setTimeout(()=>{if(!waiting)return;const b=waiting.build;finish((b?'자리 확인이 늦어서 건축은 시작하지 않았어요. ':'자리 확인이 늦어지고 있어요. ')+'봇의 응답을 확인해 주세요.')},ms)}
  function finish(text){waiting=null;clearTimeout(timer);if(text)toast(text);key='';if(shown)paint(...shown)}
  async function order(at,build,mode=''){
    const g=scene?.zone?.g;if(!g?.ticket||waiting)return
    const turn=scene.draft?.zone?.g?.turn
    if(at.some((v,i)=>v!=='~'&&Math.abs(v-g.o[i])>256))return toast('한 번에 256칸까지만 이동할 수 있어요.')
    const w=waiting={ticket:g.ticket,at,build,turn,ask:askKey(shown[0]?.ask)};refresh();arm(20000)
    if(!await send('도면이동 '+w.ticket+' '+at.join(' ')+mode+(Number.isInteger(turn)?' 정면 '+'남서북동'[turn]:''))&&waiting===w)finish()
  }
  // 새로 확인한 자리가 맞을 때만 짓습니다. 옛 자리에 대한 물음에는 대답하지 않습니다.
  function check(s,may){
    const w=waiting;if(!w)return
    if(!may||s?.mode!=='see'){waiting=null;clearTimeout(timer);return}
    if(!s.asked||s.asked===w.ticket)w.ask=askKey(s.ask)||w.ask // 새 자리를 보기 전에 와 있던 물음
    if(!s.ticket){if(!w.going){w.going=true;arm(90000)}return} // 봇이 그 자리로 가는 중
    if(s.ticket===w.ticket)return
    if(!w.build||s.from!==w.ticket){waiting=null;clearTimeout(timer);return}
    const o=scene.zone?.g?.ticket===s.ticket?scene.zone.g.o:null
    if(o&&Number.isInteger(w.turn)&&scene.zone.g.turn!==w.turn){waiting=null;clearTimeout(timer);toast('방향이 달라서 시작하지 않았어요. 정면을 다시 확인해 주세요.');return}
    if(s.unknown||s.bad>0||o&&w.at.some((v,i)=>v!=='~'&&v!==o[i])){waiting=null;clearTimeout(timer);toast(s.bad>0?'겹치는 블록이 있어서 건축은 시작하지 않았어요. 자리를 옮겨 주세요.':'아직 안 보이는 칸이 있어서 건축은 시작하지 않았어요.');return}
    if(s.wreck){waiting=null;clearTimeout(timer);toast(s.wreck+'이 걸려요. 부수고 지을지 확인해 주세요.');return} // 부수는 것은 옮긴 자리에서 한 번 더 확인받습니다.
    if(!w.seen){w.seen=true;arm(12000)}
    if(o&&s.ask&&askKey(s.ask)!==w.ask){waiting=null;clearTimeout(timer);queueMicrotask(()=>submit(s))}
  }
  function refresh(){key='';paint(...shown)}
  if(scene){scene.canGrab=()=>!waiting&&!!shown?.[1].may&&shown[0]?.mode==='see'&&!!shown[0].ticket&&shown[0].asked===shown[0].ticket&&shown[0].numbered&&!pending(shown[0].ticket);scene.onGrab=refresh;scene.siteSay=()=>waiting&&shown?.[1].may?waiting.build?'확인하고 바로 지을게요':'자리 확인하는 중':'';scene.onConfirm=()=>{if(shown?.[0]&&shown[1].may)build(shown[0])}}
  function cancel(){scene?.endDraft();refresh()}
  // 미리 보기를 아예 그만둡니다. 옮기는 중이든 봇이 자리를 보러 가는 중이든 언제나 됩니다(빠다씨 지시, 2026-12-29 18:26: “이거 취소 어떻게 해?”).
  function quit(){if(!globalThis.confirm?.('미리 보기를 취소할까요?'))return;waiting=null;clearTimeout(timer);scene?.endDraft();refresh();toast('미리 보기를 껐어요.');return send('미리 보기 꺼')}
  if(scene)scene.onCancel=quit
  function tools(s,may){
    if(!scene||!may||scene.zone?.k!=='house')return []
    const row=(...kids)=>h('div',{className:'site-row'},...kids)
    const button=(name,click,on=false)=>btn(name,click,'small'+(on?' go':''),{'aria-pressed':String(on)})
    const view=k=>{prepare();scene.overview(k);refresh()}
    const locate=()=>{
      const p=ownerAt()
      if(!p)return toast('같은 월드에 있는 봇이 내 캐릭터를 볼 수 있어야 해요.')
      if(scene.draft){
        const b=scene.zone.b
        if(Math.abs(p[0]-(b[0]+b[3])/2)>255||Math.abs(p[2]-(b[2]+b[5])/2)>255||Math.abs(p[1]-b[1])>255)return toast('한 번에 256칸까지만 옮길 수 있어요.')
        scene.offsetDraft([Math.floor(p[0])-Math.floor((b[0]+b[3])/2),scene.draft.delta[1],Math.floor(p[2])-Math.floor((b[2]+b[5])/2)])
        if(scene.draft.blind||!scene.draft.auto)scene.offsetDraft([scene.draft.delta[0],Math.floor(p[1]+.2)-b[1],scene.draft.delta[2]])
      }
      scene.overview('player',p)
    }
    const d=scene.draft,pan=scene.mapTool==='pan',see=s.mode==='see'
    const tool=(name,k)=>button(name,()=>{prepare();if(scene.mode!=='top')scene.overview('site');scene.mapTool=scene.mapTool===k?'':k;refresh()},scene.mapTool===k)
    const map=row(btn('전체 보기',()=>view('all'),'small'),btn('집 중심',()=>view('site'),'small'),btn(d?'내 발밑':'내 위치',locate,'small'))
    if(waiting)return [map,row(tool('지도 이동','pan')),h('p',{className:'plan-say'},waiting.build?'봇이 자리를 확인하고 있어요. 겹치는 것이 없으면 바로 지어요.':'새 자리의 지형을 확인하고 있어요.'),h('p',{className:'site-help'},pan?'끌어서 지도를 옮기세요.':'기다리는 동안 끌어서 둘러봐도 돼요.'),
      h('div',{className:'plan-acts'},waiting.build&&btn('짓지는 않기',()=>{waiting.build=false;refresh();toast('자리만 확인하고 짓지는 않을게요.')},'small'),btn('미리 보기 취소',quit,'small'))]
    const face=(d?.zone||scene.zone).g?.turn
    const rotate=step=>()=>{if(!scene.canGrab())return;prepare();if(!scene.draft&&!scene.beginDraft())return;if(scene.rotateDraft(step))refresh()}
    const turns=see&&s.ticket&&Number.isInteger(face)&&scene.canGrab()?[row(btn('↶ 왼쪽 90°',rotate(-1),'small'),h('strong',{'aria-live':'polite'},'정면 '+'남서북동'[face]+'쪽'),btn('오른쪽 90° ↷',rotate(1),'small'))]:[]
    if(!d)return [...turns,map,row(tool('지도 이동','pan'),see&&s.ticket&&btn(s.unknown?'자리 재확인':'자리 옮기기',()=>{prepare();if(scene.beginDraft())refresh()},'small go')),
      h('p',{className:'site-help'},pan?'끌어서 이동 · 다시 누르면 회전':see&&s.ticket?'집을 꾹 눌러 끌면 옮겨져요 · 집 밖을 끌면 화면이 돌아요':'끌면 화면이 돌아요 · 오른쪽 드래그로 지도 이동')]
    const info=h('output',{className:'site-pos'})
    scene.onDraft=v=>{
      const [x,y,z]=v.zone.b
      info.textContent=(v.zone.b[3]-x)+'×'+(v.zone.b[5]-z)+'칸 · 시작점  X '+x+'   Y '+y+'   Z '+z+(v.blind?' · 땅이 안 보여요':v.auto?' · 바닥에 맞춤':' · 높이 직접 정함')+(v.hit?' · 겹치는 데가 있어요':'');info.classList.toggle('bad',v.hit>0)
    }
    scene.onDraft(d)
    const step=(i,n)=>{const a=d.delta.slice();a[i]+=n;scene.offsetDraft(a)}
    const apply=build=>()=>{
      if(scene.draft!==d||scene.zone?.g?.ticket!==d.ticket)return
      return order(spotOf(s,d),build)
    }
    return [...turns,row(button('집 옮기기',()=>{scene.mapTool='';refresh()},!scene.mapTool),tool('화면 돌리기','turn'),tool('지도 이동','pan')),row(btn('바닥 맞춤',()=>{scene.snapDraft();if(!d.blind&&d.hit)toast('바닥 높이에 맞췄지만 여기에 다른 건물이나 나무가 있어요. 빨간 데를 피하거나 “빈 자리 찾기”를 눌러 주세요.');if(d.blind)toast(s.floor?'아직 안 보이는 땅이에요. 자리를 확인할 때 봇이 바닥에 맞춰요.':'아직 안 보이는 땅이에요. 자리 확인을 먼저 눌러 주세요.')},'small'),btn('빈 자리 찾기',()=>{if(scene.findSpot()){scene.overview('site');refresh()}else toast('보이는 땅에서는 이만한 빈 자리를 못 찾았어요. 지도를 옮겨 다른 데를 골라 주세요.')},'small')),
      info,row(...['X','Y','Z'].map((n,i)=>h('div',{className:'site-step'},...[-1,1].map(sign=>btn(n+(sign<0?'−':'+'),()=>step(i,sign),'small',{title:n+'축 '+sign+'칸'}))))),map,
      h('div',{className:'plan-acts site-acts'},btn('자리 확인',apply(false),'small'),btn('처음 자리로',cancel,'small'),btn('취소',quit,'small',{'aria-label':'미리 보기 취소',title:'미리 보기를 끕니다'}),btn(s.moving?'자리 변경':'건축 확정',apply(true),'small go',{title:'자리를 확인하고 겹치는 것이 없으면 바로 짓습니다'}))]
  }
  // 건축 확정. 집 상자의 단추와 집 위에 뜬 단추가 같이 씁니다.
  function build(s){
    const d=scene?.draft;if(waiting||s.mode!=='see'||pending(s.ticket)||!s.numbered)return
    if(d){if(scene.zone?.g?.ticket===d.ticket)return order(spotOf(s,d),true);return}
    if(s.bad>0)return toast('겹치는 블록이 있어서 아직 못 지어요. 집을 꾹 눌러 옮기거나 “빈 자리 찾기”를 눌러 주세요.')
    if(s.ask&&!s.unknown)return submit(s)
    if(s.ticket&&scene)return order(scene.zone.g.o.slice(),true)
  }
  // 높이를 모르는 땅이면 봇이 가서 바닥에 맞춥니다. 옛 판인 봇은 보이는 높이를 그대로 받습니다.
  function spotOf(s,d){const o=d.zone.g.o.slice();if(d.auto&&d.blind&&s.floor)o[1]='~';return o}
  // 미리 보기의 맨 아래 단추. 물음이 살아 있으면 바로 대답하고, 지났거나 못 본 칸이 있으면 같은 자리를 다시 확인한 뒤 짓습니다.
  function confirmed(s){
    const off=btn('미리 보기 끄기',quit,'small'),live=s.ask&&!s.unknown&&!s.bad
    if(!s.numbered||s.ticket!==s.asked)return [off]
    if(live&&s.ticket)return [btn(s.moving?'자리 변경':s.wreck?'부수고 짓기':'건축 확정',()=>submit(s),'small go'),off]
    if(!s.ticket||!scene)return [off]
    const find=s.bad>0&&btn('빈 자리 찾기',()=>{prepare();if(!scene.beginDraft())return;if(scene.findSpot())scene.overview('site');else toast('보이는 땅에서는 이만한 빈 자리를 못 찾았어요.');refresh()},'small go')
    return [find||btn('자리 재확인',()=>order(scene.zone.g.o.slice(),false),'small go'),off]
  }
  function body(s,may){
    if(s.mode==='sent')return [h('p',{className:'plan-say',role:'status'},'번호 '+s.ticket+' · 봇의 확인을 기다려요.'),s.retry&&may&&btn('같은 번호로 다시 보내기',()=>submit(s,true),'small go')]
    if(s.mode==='done'||s.mode==='review')return [h('p',{className:'plan-sum'},num(s.done)+' / '+num(s.all)+'칸'+(s.issues?' · 확인할 곳 '+num(s.issues)+'개':' · 다 지었어요'))]
    if(s.mode==='see'&&!s.numbered)return [h('p',{className:'plan-say'},'봇을 업데이트한 뒤 확정할 수 있어요.')]
    const controls=tools(s,may)
    if(s.mode==='see'&&(scene?.draft||waiting))return controls
    if(s.mode==='see')return [
      typeof s.hand==='boolean'&&h('p',{className:'plan-sum'},(s.hand?'서바이벌':'크리에이티브')+(s.crew?.length?' · '+s.crew.join(', ')+'호':' · 혼자 짓기')),
      s.hand&&s.creative&&may&&s.ticket&&scene&&btn('크리에이티브로 다시 보기',()=>order(scene.zone.g.o.slice(),false,' 크리에이티브'),'small go'),
      s.size&&h('p',{className:'plan-sum'},'가로 '+s.size[0]+' · 세로 '+s.size[1]+' · 높이 '+s.size[2]+'칸'),
      h('ul',{className:'plan-key'},dot('room','비워 둘 자리'),(s.bad>0||s.wreck)&&dot('fail',s.bad>0?'못 부수는 블록':'부술 블록')),
      ...controls,
      s.unknown?h('p',{className:'plan-why'},'아직 안 보이는 칸이 있어요. 다시 확인해 주세요.'):s.bad>0?h('p',{className:'plan-why'},'상자나 다른 사람 자리처럼 부수면 안 되는 블록이 있어요. 자리를 옮겨 보세요.'):s.ask&&h('p',{className:'plan-say'},sent===s.ask.at+s.ask.text?'봇에게 전했어요.':s.wreck?s.wreck+'이 빨간 곳에 있어요. 부수고 설치할까요?':/서바이벌/.test(s.ask.text)?'재료는 상자에 넣어 줘야 해요. 여기에 지을까요?':'여기에 지을까요?'),
      may&&h('div',{className:'plan-acts'},...confirmed(s))]
    if(s.mode==='stock'){
      const short=s.need.filter(v=>v[1]>v[2]),xyz=a=>'X '+a[0]+' · Y '+a[1]+' · Z '+a[2],boxes=s.boxes||[]
      const where=boxes.length?'재료 상자 '+boxes.length+'개 중 아무 곳에 넣어 주세요.':s.origin?xyz(s.origin)+' 둘레 10칸 안에서 집 밖에 상자를 놓아 주세요.':'집 밖에 상자를 놓아 주세요.'
      return [s.receipt&&h('p',{className:'plan-say'},'확정했어요 · '+s.receipt),
        h('p',{className:'plan-sum'},!s.need.length?'재료를 세고 있어요':short.length?'더 필요한 재료 '+short.length+'가지':'재료가 다 모였어요'),
        short.length>0&&h('ul',{className:'plan-need'},short.map(([n,need,have])=>h('li',{},h('span',{},n),h('b',{},num(need-have)+'개')))),
        h('p',{className:'plan-say'},where),
        boxes.length>0&&h('ul',{className:'plan-need'},boxes.map(p=>h('li',{},xyz(p)))),
        h('p',{className:'site-help'},'다른 상자는 바라보며 “상자 지정해줘”라고 말하세요.'),
        may&&s.receipt&&!s.glass&&short.some(([n])=>n.includes('유리'))&&btn('모래와 석탄으로 유리 굽기',say('도면유리 '+s.receipt),'small'),
        s.glass&&h('p',{className:'site-help'},'모래와 석탄이 있으면 이 집에 쓸 유리를 구워요.'),
        s.helper&&h('p',{className:'site-help'},s.helper),
        may&&h('div',{className:'plan-acts site-acts'},btn('상자에 넣었어요',say(s.receipt?'도면재료 '+s.receipt:'다 넣었어'),'small go'),btn('멈추기',say('멈춰'),'small'),
        s.ticket&&!s.done&&btn('자리 바꾸기',()=>{const p=globalThis.prompt('새 시작점 X Y Z를 띄어 써 주세요.',s.origin?.join(' '));if(p&&/^-?\d+\s+-?\d+\s+-?\d+$/.test(p.trim()))send('도면이동 '+s.ticket+' '+p.trim())},'small'))]
    }
    const bar=h('div',{className:'plan-bar',role:'progressbar','aria-valuemin':0,'aria-valuemax':100,'aria-valuenow':s.pct,'aria-label':'진행'},h('i',{}));bar.firstChild.style.width=s.pct+'%'
    const count=s.all?num(s.done)+' / '+num(s.all)+'칸':''
    if(s.mode==='on')return [bar,...controls,h('p',{className:'plan-sum'},s.repairing?'기존 집은 재료를 기다리고 있어요.':s.again?'빠진 칸을 다시 놓는 중':count||'지을 준비를 하는 중'),may&&h('div',{className:'plan-acts'},btn('멈추기',say('멈춰'),'small'))]
    return [bar,h('p',{className:'plan-sum'},(count?count+'까지 지음':'짓던 자리를 기억해요')),h('p',{className:'plan-say'},s.auto?'하던 일이 끝나면 알아서 이어 지어요.':'자리와 방향을 기억하고 있어요.'),may&&h('div',{className:'plan-acts'},btn('이어서 짓기',say(s.say),'small go'),s.end&&btn('종료하기',()=>{if(globalThis.confirm?.(s.title+' 이어 짓기를 종료할까요? 이 봇의 이어 짓기 기록만 지우고 이미 지은 블록은 그대로 둡니다.'))return send('건축종료 '+s.end)},'small'))]
  }
  function paint(s,{may=false}={}){
    check(s,may)
    clearTimeout(retryTimer)
    const locked=s?.mode==='see'&&pending(s.ticket)
    if(locked){
      const remaining=locked+8000-Date.now()
      s={...s,mode:'sent',retry:remaining<=0}
      if(remaining>0)retryTimer=setTimeout(()=>paint({...s,mode:'see'},{may}),remaining+20)
    }
    if(s?.mode==='sent'&&scene?.draft)scene.endDraft()
    if(scene?.draft&&(!may||s?.ticket!==scene.draft.ticket))scene.endDraft()
    shown=[s,{may}];if(box.hidden!==!s)box.hidden=!s;if(!s){key='';return}
    const folded=s.mode==='sent'?false:s.mode==='see'&&s.ticket?collapsedTicket===s.ticket:shut&&!(s.mode==='see'&&s.ask),k=JSON.stringify([s,may,folded,sent,scene?.zone?.k,scene?.mapTool,!!scene?.draft,waiting&&[waiting.build]]);if(k===key)return;key=k
    box.className='dark is-'+s.mode+(folded?' folded':'')
    const head=h('button',{type:'button',className:'plan-head','aria-expanded':String(!folded),title:folded?'집 상자 펼치기':'집 상자 접기',on:{click:()=>{if(s.mode==='see'&&s.ticket)collapsedTicket=folded?null:s.ticket;else{shut=!folded;try{localStorage.setItem(FOLD,shut?'1':'0')}catch{}}paint(...shown);box.querySelector('.plan-head')?.focus({preventScroll:true})}}},h('b',{},s.title),h('span',{className:'plan-state is-'+s.mode},s.moving&&s.mode==='see'?'자리 변경':HOUSE[s.mode]),s.pct!==undefined&&h('span',{className:'plan-pct'},s.pct+'%'),h('span',{className:'plan-mark','aria-hidden':'true'},folded?'▼':'▲'))
    const crew=s.crew?.length&&s.active?.length?h('p',{className:'site-help'},'참여 확인 '+s.active.join(', ')+'호 · '+s.active.length+'대 / 요청 '+s.crew.length+'대'):null
    box.replaceChildren(head,...(folded?[]:[crew,...body(s,may)].filter(Boolean)))
  }
  return {paint}
}
