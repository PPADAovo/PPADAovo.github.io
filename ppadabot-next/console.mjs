// 새 조작실의 틀: 접고 늘리는 패널, 봇 목록, 작업 칸, 화면 도구, 가방 옆 칸, 휴대폰 시트.
// 봇과 주고받는 일은 하지 않습니다. app.mjs가 받은 상태를 읽어 그리고, 명령은 app.mjs의 함수로만 보냅니다.
import {gearSlot} from '../ppadabot/inventory.mjs'
const $=id=>document.getElementById(id)
const KEY='pb.console',QUICK='pb.quick'
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const text=(el,t)=>{t=String(t??'');if(el.textContent!==t)el.textContent=t}
const IDLE=/^(대기 중|쉬는 중|정지 중|멈춰 있음|산책 중)$/
// 봇이 한 말에서 결과를 가려냅니다. 봇은 성공과 실패를 따로 보내지 않으므로, 분명한 낱말이 있을 때만 표시합니다.
const BAD=/실패|못 (?!들은)|못했|못해|안 돼|막힘|막혀|막혔|멈춤 ·|중지 ·|부족|모자라|없어서|없음|죽었|끊겼|미완료/
const GOOD=/완료|달성|도착했|마쳤|끝났|다 했|만들었어|모았어|거두고|넣었어|구웠어/
export const outcome=t=>BAD.test(t)?'bad':GOOD.test(t)?'good':''
// 화면 도구 그림. 한 글자가 점 하나입니다.
const PIX={
  view:'..#####../.#.....#./#...#...#/#..###..#/#...#...#/.#.....#./..#####..',follow:'###...###/#.......#/#...#...#/...###.../#...#...#/#.......#/###...###',
  team:'.##...##./.##...##./#########/#..#.#..#/...###.../..#####../..#...#..',in:'....#..../....#..../....#..../#########/....#..../....#..../....#....',out:'........./........./........./#########/........./........./.........',
  map:'##..###../#.##..##./#..#...##/#..#...#./#..#...#./.#.##..#./..#..###.',full:'###...###/#.......#/#.......#/........./#.......#/#.......#/###...###',hide:'#.......#/.#####.#./##...#.##/#..#.#..#/##.#...##/.#.#####./#.......#',
  bots:'..#####../..#.#.#../..#####../....#..../.#######./.#.###.#./...#.#...',work:'.#######./.#.....#./.#.###.#./.#.....#./.#.###.#./.#.....#./.#######.',tools:'......###/.....####/....###../...###.../..###..../####...../###......'
}
function pix(name){
  const rows=PIX[name].split('/'),NS='http://www.w3.org/2000/svg',s=document.createElementNS(NS,'svg'),p=document.createElementNS(NS,'path')
  s.setAttribute('viewBox','0 0 '+rows[0].length+' '+rows.length);s.setAttribute('shape-rendering','crispEdges');s.setAttribute('aria-hidden','true');s.setAttribute('class','pix')
  p.setAttribute('fill','currentColor');p.setAttribute('d',rows.flatMap((r,y)=>[...r].map((c,x)=>c==='#'?`M${x} ${y}h1v1h-1z`:'')).join(''));s.append(p);return s
}
export function installConsole(c){
  const {h,btn,scene,toast,phone,bag,groups}=c,room=$('room'),body=document.body
  const ui={left:null,right:false,lw:264,rw:320,split:46,sheet:46,...load(KEY,{})}
  const keep=()=>save(KEY,ui)
  let open='',bare=false // 휴대폰에서 연 시트, 화면 도구를 숨겼는지
  const folded=side=>side==='left'?ui.left??innerWidth<1200:ui.right

  // 자리 -----------------------------------------------------------------------
  let from=null,glide=0,settle=0
  function goal(){ // 3D 화면을 가리는 만큼
    if(bare)return {l:0,r:0,t:0,b:0}
    const top=$('bar').offsetHeight,sheetOpen=!$('sheet').hidden
    if(phone.matches){
      if(body.classList.contains('land-picking'))return {l:0,r:0,t:top,b:0}
      const wide=innerHeight<=480,panel=open&&!body.classList.contains('land-picking')?$({bots:'left',work:'right',tools:'tools'}[open]):null
      if(wide)return {l:0,r:$('dock').offsetWidth+(panel?.offsetWidth||0),t:top,b:$('hud').offsetHeight*.6}
      return {l:0,r:0,t:top,b:$('dock').offsetHeight+Math.max(panel?.offsetHeight||0,$('hud').offsetHeight)}
    }
    return {l:$('left').offsetWidth,r:Math.max($('right').offsetWidth,sheetOpen?$('sheet').offsetWidth:0),t:top,b:$('deck').offsetHeight}
  }
  // 불투명한 패널 뒤는 그리지 않습니다. 패널이 움직이는 동안은 전체를 그려 빈틈이 보이지 않게 합니다.
  function clip(box){
    const gl=scene?.gl;if(!gl)return
    if(!box||bare||room.hidden||phone.matches&&body.classList.contains('land-picking')){gl.disable(gl.SCISSOR_TEST);return}
    const cv=scene.canvas,w=cv.clientWidth,ht=cv.clientHeight,k=scene.budget?.scale(w,ht,devicePixelRatio)??1,wide=phone.matches&&innerHeight<=480
    const b=phone.matches&&!wide?$('dock').offsetHeight+(open&&!body.classList.contains('land-picking')?box.b-$('dock').offsetHeight:0):wide?0:box.b
    gl.enable(gl.SCISSOR_TEST);gl.scissor(Math.floor(box.l*k),Math.floor(b*k),Math.ceil((w-box.l-box.r)*k)+1,Math.ceil((ht-b-(wide?0:box.t))*k)+1)
    scene.wake(250) // 자른 범위로 한 번 더 그립니다
  }
  function fit(shown){
    if(!scene)return
    cancelAnimationFrame(glide);clearTimeout(settle)
    const to=shown?goal():{l:0,r:0,t:0,b:0},was=from||to,start=performance.now(),still=matchMedia('(prefers-reduced-motion:reduce)').matches||Object.keys(to).every(k=>Math.abs(to[k]-was[k])<2)
    clip(null)
    const step=now=>{
      const p=still?1:clamp((now-start)/180,0,1),e=1-(1-p)**3
      from=scene.insets=Object.fromEntries(Object.keys(to).map(k=>[k,was[k]+(to[k]-was[k])*e]));scene.wake(250)
      if(p<1)glide=requestAnimationFrame(step);else settle=setTimeout(()=>shown&&clip(to),60)
    }
    step(start)
  }
  $('view').addEventListener('webglcontextrestored',()=>c.fit())
  function layout(){
    const small=phone.matches,st=room.style
    st.setProperty('--lw',(folded('left')?60:clamp(ui.lw,210,innerWidth*.3))+'px');st.setProperty('--rw',(folded('right')?52:clamp(ui.rw,270,innerWidth*.4))+'px')
    st.setProperty('--split',ui.split+'%');st.setProperty('--sheet',ui.sheet+'%')
    for(const side of ['left','right']){
      const off=!small&&folded(side),b=$(side).querySelector('.fold');$(side).classList.toggle('folded',off)
      text(b,off?(side==='left'?'▸':'◂'):'접기');b.setAttribute('aria-expanded',String(!off));b.setAttribute('aria-label',(side==='left'?'봇 목록 ':'작업 패널 ')+(off?'펼치기':'접기'))
    }
    for(const [k,id] of [['bots','left'],['work','right'],['tools','tools']])$(id).classList.toggle('up',small&&open===k)
    room.classList.toggle('sheeted',small&&!!open);body.classList.toggle('bare',bare)
    for(const b of $('dock').children)if(b.dataset.tab)b.setAttribute('aria-expanded',String(open===b.dataset.tab))
    const menu=$('menu'),host=small?$('tools'):$('bar');if(menu.parentElement!==host)host.append(menu)
    if(small&&!$('tools').contains($('cam-more')))$('tools').append(more)
    c.fit()
  }
  function fold(side,on=!folded(side)){ui[side]=on;keep();layout();if(!on)seen()}
  for(const b of room.querySelectorAll('.fold'))b.onclick=()=>fold(b.dataset.side)
  // 끌어서 크기 바꾸기. 두 번 누르면 처음 크기로 돌아갑니다.
  const FIRST={left:['lw',264],right:['rw',320],split:['split',46]}
  for(const g of room.querySelectorAll('.grip')){
    const side=g.dataset.side,[key,first]=FIRST[side]
    const put=v=>{ui[key]=side==='split'?clamp(v,18,75):clamp(v,side==='left'?210:270,innerWidth*(side==='left'?.3:.4));layout()}
    g.onpointerdown=e=>{if(e.button)return;e.preventDefault();g.setPointerCapture(e.pointerId);g.classList.add('drag');room.classList.add('sizing')}
    g.onpointermove=e=>{if(!g.hasPointerCapture(e.pointerId))return;const r=$('right').getBoundingClientRect(),j=$('jobs').getBoundingClientRect();put(side==='left'?e.clientX:side==='right'?innerWidth-e.clientX:(e.clientY-j.top)/r.height*100)}
    g.onlostpointercapture=()=>{g.classList.remove('drag');room.classList.remove('sizing');keep()}
    g.ondblclick=()=>{put(first);keep()}
    g.onkeydown=e=>{const d={ArrowLeft:side==='right'?1:-1,ArrowRight:side==='right'?-1:1,ArrowUp:-1,ArrowDown:1}[e.key];if(!d||(side==='split')!==/Up|Down/.test(e.key))return;e.preventDefault();put(ui[key]+d*(side==='split'?4:16));keep()}
  }
  // 휴대폰 시트. 손잡이에서만 끌리므로 목록 스크롤이나 3D 화면 돌리기와 겹치지 않습니다.
  function show(tab){
    open=open===tab?'':tab;if(c.page)c.sheet(null);layout();if(open==='work'){seen();$('log').scrollTop=$('log').scrollHeight}
  }
  for(const p of room.querySelectorAll('.pull')){
    let y=0,was=0,moved=false
    p.onpointerdown=e=>{p.setPointerCapture(e.pointerId);y=e.clientY;was=ui.sheet;moved=false;room.classList.add('sizing')}
    p.onpointermove=e=>{if(!p.hasPointerCapture(e.pointerId))return;const d=y-e.clientY;if(Math.abs(d)>5)moved=true;if(moved){ui.sheet=clamp(was+d/innerHeight*100,16,84);room.style.setProperty('--sheet',ui.sheet+'%')}}
    p.onlostpointercapture=()=>{room.classList.remove('sizing');if(!moved||ui.sheet<26){if(ui.sheet<26)ui.sheet=46;open=''}keep();layout()}
  }
  const tabs=[['bots','봇'],['work','작업'],['tools','행동']].map(([k,t])=>h('button',{type:'button','data-tab':k,on:{click:()=>show(k)}},pix(k),h('span',{},t),h('i',{className:'dot',hidden:true})))
  $('dock').append(...tabs,h('button',{type:'button',on:{click:()=>c.openBag(c.state.inventory?.selected)}},c.icon('bag'),h('span',{},'가방')))
  $('who').onclick=()=>show('bots');$('bar-more').onclick=()=>c.sheet(c.page?'':'more')
  $('bar').insertBefore(c.crowd,$('menu'))

  // 안 읽은 소식 ------------------------------------------------------------------
  let unread=0,lastSaid='',badge=h('b',{className:'badge',hidden:true})
  $('right').querySelector('header').append(badge)
  const reading=()=>phone.matches?open==='work':!folded('right')
  function seen(){unread=0;news()}
  function news(){badge.hidden=!unread;text(badge,unread>9?'9+':unread);tabs[1].querySelector('.dot').hidden=!unread}

  // 봇 목록 ---------------------------------------------------------------------
  const low=v=>Number.isFinite(v)&&v<=6
  function status(b){ // 실제로 받은 것만으로 판단합니다.
    const me=b.id===c.bot.id,f=c.feeds.get(b.id),s=me?c.state:f?.state,l=me?c.live:f?.live,on=me?c.online:f?.on===true
    const fresh=on&&(me?!!c.liveAt:!!f?.got)&&Date.now()-(me?c.liveAt:f.got)<6500
    if(c.soon.includes(b))return {k:'off',t:'설치 전'}
    if(!me&&!f)return {k:'off',t:c.mode==='demo'?'없음':'로그인 전'}
    if(!on)return {k:'off',t:me||f.on===false?'연결 끊김':'찾는 중'}
    if((s?.power??(s?.connected||!s?.canEnter?'on':'off'))==='off')return {k:'off',t:'꺼짐',power:true}
    if(!s?.connected)return {k:'warn',t:'렐름 밖',act:s?.state,power:true}
    const asks=s.ask||s.plan?.state==='ask',stuck=s.plan?.state==='stop'||s.plan?.why,act=l?.act||'쉬는 중',busy=l?.prog||!IDLE.test(act)
    return {k:fresh&&low(l.hp)?'bad':asks||stuck?'warn':busy?'work':'idle',t:!fresh?'소식 늦음':low(l.hp)?'체력 낮음':asks?'대답 기다림':stuck?'확인 필요':busy?'작업 중':'대기',act,hp:fresh?l.hp:NaN,food:fresh?l.food:NaN,prog:l?.prog,power:true,world:s.realm,creative:s.house?.creative}
  }
  let sure=0
  const power=btn('끄기',()=>{ // 끄기는 두 번 눌러야 합니다.
    if(!c.isOff()&&Date.now()-sure>3000){sure=Date.now();text(power,'한 번 더 누르면 꺼짐');setTimeout(roster,3100);return}
    sure=0;c.flip()
  },'small',{id:'fleet-power'})
  const manage=h('div',{className:'manage'},power,btn('접속',()=>c.sheet('gate'),'small',{title:'렐름 초대 링크, 친구 맵'}),btn('권한',()=>c.sheet('people'),'small',{title:'사람과 명령 권한'}))
  const rows=new Map()
  const all=[...c.bots,...c.soon]
  for(const b of all){
    const n=h('strong',{},b.name),t=h('em'),a=h('p',{className:'act'}),hp=h('u',{className:'hp'},h('i')),fd=h('u',{className:'fd'},h('i')),hv=h('b'),fv=h('b'),v=h('span',{className:'life'},h('span',{},'체력'),hp,hv,h('span',{},'허기'),fd,fv),m=h('span',{className:'m'},h('i'))
    const pick=h('button',{type:'button',on:{click:()=>choose(b)}},h('i',{className:'lamp'}),n,h('small',{},c.markOf(b.id)+' · '+b.phone),t,a,v,m),li=h('li',{},pick)
    rows.set(b.id,{li,pick,t,a,v,hp,fd,hv,fv,m});$('fleet').append(li)
  }
  $('left').append(c.bothButton)
  function choose(b){
    if(b.id===c.bot.id){if(phone.matches)show('bots');else if(scene?.mapAt)track();return}
    if(c.soon.includes(b))return toast(b.name+'는 아직 '+b.phone+'에 깔리지 않았어요')
    if(c.mode==='demo')return toast('연습용 세계에는 '+c.bot.name+'만 있어요. 실제로 연결하면 네 대를 여기서 바꿔 볼 수 있어요')
    c.swap(b)
  }
  function roster(){
    for(const b of all){
      const r=rows.get(b.id),s=status(b),me=b.id===c.bot.id,life=Number.isFinite(s.hp)&&!s.creative
      if(r.li.dataset.k!==s.k)r.li.dataset.k=s.k
      if(r.li.classList.contains('on')!==me){r.li.classList.toggle('on',me);r.pick.setAttribute('aria-pressed',String(me))}
      if(me&&manage.parentElement!==r.li)r.li.append(manage)
      text(r.t,s.t);text(r.a,s.act?s.act+(s.prog?' '+s.prog[1]+'/'+s.prog[2]:''):'');r.v.hidden=!life;r.m.hidden=!s.prog
      r.pick.title=b.name+' · '+b.phone+' · '+s.t+(s.world?' · '+s.world:'')
      if(life){text(r.hv,Math.ceil(s.hp));text(r.fv,Math.ceil(s.food));r.hp.firstChild.style.width=s.hp*5+'%';r.fd.firstChild.style.width=s.food*5+'%'}
      if(s.prog)r.m.firstChild.style.width=Math.min(100,s.prog[1]/s.prog[2]*100)+'%'
      if(me){
        const w=$('who');if(w.dataset.k!==s.k)w.dataset.k=s.k;text(w.children[1],b.name);text(w.children[2],s.act&&s.k!=='off'?s.act+(s.prog?' '+s.prog[1]+'/'+s.prog[2]:''):s.t)
        manage.hidden=c.mode==='watch';if(Date.now()-sure>3000)text(power,c.isOff()?'켜기':'끄기');power.classList.toggle('go',c.isOff())
      }
    }
  }
  setInterval(()=>{if(!document.hidden&&!room.hidden)roster()},1000)

  // 작업 칸 ---------------------------------------------------------------------
  let queueKey='',resultKey=null,asked=false
  function jobs(){
    const q=c.workSequence(),qk=JSON.stringify(q||null)
    if(qk!==queueKey){
      queueKey=qk;const list=$('queue').querySelector('ol')
      text($('queue').querySelector('h3'),'대기열'+(q?' · '+(q.status||''):''))
      list.replaceChildren(...(q?.labels?.length?q.labels.map((t,i)=>h('li',{className:i<q.index?'past':i===q.index?'on':''},t)):[h('li',{className:'none'},'쌓인 작업이 없어요. 봇이 여러 작업을 차례로 맡으면 여기에 순서가 나와요.')]))
    }
    const got=(c.state.events||[]).map(e=>({...e,k:outcome(e.text)})).filter(e=>e.k).slice(0,3),rk=JSON.stringify(got)
    if(rk!==resultKey){
      resultKey=rk
      $('results').querySelector('ul').replaceChildren(...(got.length?got.map(e=>h('li',{className:e.k},h('b',{},e.k==='good'?'성공':'실패'),h('span',{},e.text),h('time',{dateTime:e.time},new Date(e.time).toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit',hour12:false})))):[h('li',{className:'none'},'아직 끝난 작업이 없어요')]))
    }
    for(const li of $('log').children)if(li.dataset.tone===undefined)li.dataset.tone=li.classList.contains('activity')?outcome(li.lastChild?.textContent||''):''
    const first=c.state.events?.[0]?.time||'';if(first!==lastSaid){if(lastSaid&&first&&!reading())unread++;lastSaid=first;if(reading())unread=0;news()}
    // 봇이 물어보거나 지을 자리를 보여 줄 때는 접어 둔 작업 칸을 엽니다.
    const now=!$('ask').hidden||!$('house').hidden&&$('house').classList.contains('is-see')||c.state.plan?.state==='ask'
    if(now!==asked){asked=now;if(now&&!reading()){if(phone.matches)show('work');else fold('right',false)}}
  }

  // 자주 쓰는 명령 -----------------------------------------------------------------
  const START=['상태','나무 8개 캐와','떨어진 거 주워','농사해','밥 먹어','복귀']
  let quick=load(QUICK,START),editing=false
  if(!Array.isArray(quick))quick=START
  function chips(){
    $('quick').classList.toggle('editing',editing)
    $('quick').replaceChildren(...quick.map((t,i)=>btn(t,()=>{if(editing){quick=quick.filter((v,k)=>k!==i);save(QUICK,quick);chips()}else c.send(t)},'small',{'aria-label':editing?t+' 빼기':t})),
      ...(editing?[btn('입력한 말 담기',()=>{const t=$('msg').value.trim().replace(/^[.>＞!！<＜]\s*/,'');if(!t)return toast('아래 칸에 자주 쓸 명령을 먼저 적어 주세요');if(!quick.includes(t))quick=[...quick,t].slice(-12);save(QUICK,quick);$('msg').value='';chips()},'small go')]:[]),
      btn(editing?'끝':'편집',()=>{editing=!editing;chips()},'small plain'))
  }
  if(c.watchPage)$('quick').hidden=true;else chips()
  // 위쪽 화살표로 전에 친 명령을 다시 꺼냅니다.
  const typed=[];let back=0
  $('say').addEventListener('submit',()=>{const t=$('msg').value.trim();if(t&&typed.at(-1)!==t)typed.push(t);back=0},true)
  $('msg').addEventListener('keydown',e=>{if(e.isComposing||!/^Arrow(Up|Down)$/.test(e.key)||!typed.length)return;e.preventDefault();back=clamp(back+(e.key==='ArrowUp'?1:-1),0,typed.length);$('msg').value=back?typed.at(-back):''})

  // 화면 도구 -------------------------------------------------------------------
  const tool=(k,label,title,run)=>h('button',{type:'button',title,'aria-label':title,'data-tool':k,on:{click:run}},pix(k),h('span',{},label))
  function track(){
    if(!scene)return
    if(scene.mapAt){scene.mapAt=null;scene.wake(900);toast('봇을 따라갑니다')}
    else{const at=scene.spot||scene.focus;if(!at)return toast('아직 봇의 자리를 받지 못했어요');if(scene.mode!=='top'||scene.group)c.seatTo('top');scene.mapAt=[...at].slice(0,3);scene.wake(900);toast('여기에 화면을 고정했어요. 다시 누르면 봇을 따라갑니다')}
    tools()
  }
  const zoom=k=>{if(!scene)return;scene.looked=true;scene.zoom(k);scene.wake(700)}
  const root=document.documentElement
  function full(){(document.fullscreenElement?document.exitFullscreen():root.requestFullscreen({navigationUI:'hide'})).catch(()=>toast('이 브라우저에서는 전체화면을 쓸 수 없어요. UI 숨기기를 써 보세요'))}
  function hide(on=!bare){bare=on;if(on){c.sheet(null);open=''}layout()}
  const tview=tool('view','','시점 바꾸기 (V)',()=>{c.nextView();tools()}),tfollow=tool('follow','추적','봇 따라가기 (R)',track),tteam=tool('team','모두','봇 모두 한 화면에 보기',()=>{c.groupButton.click();tools()})
  const tin=tool('in','확대','확대 (+)',()=>zoom(.78)),tout=tool('out','축소','축소 (−)',()=>zoom(1.28)),tmap=tool('map','지도','지도 켜고 끄기 (M)',()=>{c.mapButton.click();tools()})
  const tfull=tool('full','전체','전체화면 (F)',full),thide=tool('hide','숨김','화면 도구 숨기기 (H)',()=>hide(true))
  $('cam').append(tview,tfollow,tteam,tin,tout,tmap,...(document.fullscreenEnabled?[tfull]:[]),thide)
  const more=h('div',{id:'cam-more'},btn('확대',()=>zoom(.78),'small'),btn('축소',()=>zoom(1.28),'small'),btn('봇 모두 보기',()=>tteam.click(),'small'),btn('지도',()=>tmap.click(),'small'))
  $('show-ui').onclick=()=>hide(false)
  function tools(){
    text(tview.lastChild,c.view);const press=(b,v)=>{v=String(!!v);if(b.getAttribute('aria-pressed')!==v)b.setAttribute('aria-pressed',v)}
    press(tfollow,!!scene&&!scene.mapAt);press(tteam,!!scene?.group);press(tmap,!!c.minimap?.on);press(tfull,!!document.fullscreenElement)
    const off=!c.groupAvailable();if(tteam.hidden!==off)tteam.hidden=more.children[2].hidden=off;const eye=!scene||scene.mode==='first'&&!scene.group;if(tin.disabled!==eye)tin.disabled=tout.disabled=more.children[0].disabled=more.children[1].disabled=eye
  }
  document.addEventListener('fullscreenchange',()=>{tools();c.fit()})
  addEventListener('keydown',e=>{
    if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey||room.hidden||bag.open||e.target.closest?.('input,textarea,dialog'))return
    const k=e.key.toLowerCase()
    if(k==='h'||k==='ㅗ')hide();else if(k==='escape'&&bare)hide(false);else if(k==='escape'&&open&&phone.matches)show(open);else if(k==='r'||k==='ㄱ')track();else if((k==='f'||k==='ㄹ')&&document.fullscreenEnabled)full();else if(k==='m'||k==='ㅡ')tmap.click();else if(k==='+'||k==='=')zoom(.78);else if(k==='-')zoom(1.28)
  })

  // 가방 옆 칸 -------------------------------------------------------------------
  let take='all',picked=null,shown=null,wait=null
  const TAKES=[['all','전부'],['half','절반'],['one','1개']]
  const cell=()=>c.itemAt(c.inspected)&&c.inspected.java?c.inspected:c.carry?.b||(c.itemAt(picked)?picked:null)
  const seg=TAKES.map(([k,t])=>btn(t,()=>{take=k;if(c.carry){c.carry.how=k;c.floatItem()}takes()},'small',{'aria-pressed':'false'}))
  $('take').append(h('span',{},'들 수량'),...seg)
  const takes=()=>seg.forEach((b,i)=>b.setAttribute('aria-pressed',String(TAKES[i][0]===take)))
  takes()
  const num=h('input',{type:'number',min:1,max:64,inputMode:'numeric',value:8,'aria-label':'버릴 개수'}),toss=btn('버리기',()=>{
    const b=cell(),it=c.itemAt(b);if(!it)return toast('버릴 물건을 먼저 고르세요')
    const n=clamp(Math.floor(Number(num.value))||1,1,Math.min(99,it.count));num.value=n;c.bagSay('drop '+b.java+' '+n+' '+it.name)
  },'small')
  $('toss').append(btn('−',()=>num.value=Math.max(1,num.value-1),'small',{'aria-label':'하나 줄이기'}),num,btn('+',()=>num.value=Math.min(64,Number(num.value)+1),'small',{'aria-label':'하나 늘리기'}),toss)
  function bagPaint(){
    if(c.carry)picked=c.carry.b;else if(c.itemAt(c.inspected)&&c.inspected.java&&matchMedia('(pointer:coarse)').matches)picked=c.inspected
    const b=cell(),it=c.itemAt(b),key=(b?.java||'')+(b?.itemKey||'')
    const worn=b?.parentElement===$('gear')
    if(key!==shown){
      shown=key;const place=b&&(worn?['투구','흉갑','각반','장화','보조 손'][b.cellIndex]+' 칸':(b.java>=36&&b.java<45?'핫바 ':'보관 ')+(b.cellIndex+1)+'번 칸'),w=c.wearOf(it)
      $('item-card').replaceChildren(...(it?[h('b',{},c.itemName(it.name)),h('p',{},it.count+'개 · '+place),w&&h('p',{className:w.low?'low':''},'내구도 '+w.long),...c.magicOf(it).map(t=>h('p',{className:'ench'},t)),h('code',{},it.name.replace(/^minecraft:/,''))].filter(Boolean):[h('p',{},matchMedia('(pointer:coarse)').matches?'물건을 끌어서 옮기거나, 한 번 누르고 옮길 칸을 누르세요. 가방 밖에 놓으면 버립니다.':'물건을 끌어서 옮기세요. 오른쪽 단추로 들면 절반, Shift를 누르고 누르면 바로 옮깁니다. 가방 밖에 놓으면 버립니다.')]))
    }
    for(const id of ['drop-one','drop-all'])$(id).disabled=!it
    toss.disabled=!it;const g=$('hold-it');if(it){const fits=!!gearSlot(it.name);text(g,worn?'벗기':fits?'입기':'손에 들기');g.disabled=!(worn||fits||b.java>=36&&b.java<=44)}else g.disabled=true
  }
  function sync(t,k=''){text($('sync'),t);$('sync').dataset.k=k}
  function sent(t){if(/^look /.test(t))return;clearTimeout(wait);sync('봇이 옮기는 중','wait');wait=setTimeout(()=>{wait=null;sync('아직 바뀌지 않았어요. 게임에서 못 옮겼을 수 있어요','bad')},6000)}
  function synced(){clearTimeout(wait);wait=null;sync('게임 속 가방과 같음')}
  function failed(){clearTimeout(wait);wait=null;sync('봇에게 닿지 않았어요. 화면은 마지막으로 받은 가방이에요','bad')}
  bag.addEventListener('close',()=>{picked=null;shown=null;bagPaint()})
  bag.addEventListener('close',()=>{take='all';takes()})
  $('opens').append(
    h('button',{type:'button',title:'가방 열기 (E)',on:{click:()=>c.openBag()}},c.icon('bag'),h('span',{},'가방')),
    h('button',{type:'button',on:{click:()=>{c.openBag();if(bag.open)groups.gear[0].focus()}}},c.icon('chest'),h('span',{},'장비')),
    h('button',{type:'button',on:{click:()=>{c.openBag();if(bag.open)c.showRecipes()}}},c.icon('book'),h('span',{},'제작')))
  bagPaint();synced()

  // 바깥에서 부르는 것 ---------------------------------------------------------------
  $('log').onclick=null // 휴대폰에서도 기록은 시트 안에서 그대로 읽습니다.
  phone.addEventListener('change',()=>{open='';layout()});addEventListener('resize',layout)
  new ResizeObserver(()=>c.fit()).observe($('deck'))
  let picking=false // 땅을 고르는 동안에는 시트를 비켜 둡니다.
  new MutationObserver(()=>{const on=body.classList.contains('land-picking');if(on===picking)return;picking=on;if(on)open='';layout()}).observe(body,{attributes:true,attributeFilter:['class']})
  function update(motion){if(room.hidden)return;roster();tools();if(!motion){jobs();$('inventory').classList.toggle('late',!c.liveAt)}}
  layout()
  return {fit,update,bag:bagPaint,cell,sent,synced,failed,
    get take(){return take},
    floor(){return phone.matches&&innerHeight>480?innerHeight-goal().b:innerHeight-12}}
}
