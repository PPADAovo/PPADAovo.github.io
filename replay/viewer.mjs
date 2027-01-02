import {Scene,unpack,statusText} from '../ppadabot/world.mjs?v=23f34771bb'
import {controller} from './control.mjs?v=rooms7'
import {installTools} from './tools.mjs?v=93adfc0439'
import {ask as send,relay,matchRoom,allowed,liveMode,inviteCode,knock} from './transport.mjs?v=member2'
import {account} from './account.mjs?v=member2'
const $=id=>document.getElementById(id),pad=n=>String(n).padStart(2,'0')
const day=t=>{const d=new Date(t);return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')}
const clock=t=>new Date(t).toTimeString().slice(0,8)
const midnight=t=>new Date(day(t)+'T00:00:00').getTime()
const stamp=t=>day(t)+'  '+clock(t)
const ids=[1,2,3,4,5,6],DAY=86400000
let bot=1,scene,session=0,current=0,center=0,info=null,playing=false,timer,editing=false,loading=false
const controlLink=allowed&&location.hash.startsWith('#control=')
const person=controlLink?account(send):null,ask=person?person.ask:send
const controls=controlLink?controller(ask):{show(){}}
$('roster').hidden=true
$('info').setAttribute('aria-pressed','false')
$('armor').setAttribute('aria-pressed','false')
$('armor').textContent='갑옷 끔'
if(!controlLink){
 $('control').remove()
 $('extraSettings').remove()
 $('events').hidden=true
 $('talk').setAttribute('aria-pressed','false')
 $('talk').textContent='채팅·행동'
 $('filters').querySelector('[data-kind="all"]').remove()
 $('info').hidden=true
}
const tools=controlLink?installTools({ask,controls,read:()=>({scene,live:lastLive,bot,session:info?.session})}):null
function access(ctx){
  controls.show(ctx)
  person?.show(ctx)
  tools?.show(ctx)
}
let following=liveMode,refreshing=false,epoch=0
function mode(on){
 following=on
 document.body.classList.toggle('following',on)
 $('follow').setAttribute('aria-pressed',String(on))
 $('past').setAttribute('aria-pressed',String(!on))
 $('speed').value='1'
}
$('follow').onclick=()=>{mode(true);select(bot)}
$('past').onclick=()=>{mode(false);select(bot)}
mode(following)
addEventListener('hashchange',()=>location.reload())
if(!allowed){
 document.body.classList.add('locked')
 $('entry').hidden=false
 $('unlock').onsubmit=async e=>{
   e.preventDefault()
   const text=$('invite').value.trim(),hash=text.includes('#')?text.slice(text.indexOf('#')):'',code=inviteCode(text),go=$('unlock').querySelector('button'),say=s=>{$('invalid').textContent=s}
   if(matchRoom(hash))return location.replace(location.pathname+hash)
   if(!code)return say('렐름 초대 링크(realms.gg/…)나 받은 전용 링크를 그대로 붙여 넣어 주세요.')
   if(go.disabled)return
   go.disabled=true;say('봇이 렐름 링크를 확인하고 있어요. 30초쯤 걸릴 수 있어요.')
   try{location.replace(location.pathname+await knock(code))}catch(e){say(e.message)}finally{go.disabled=false}
 }
}
let page,index,terrain,request,preload,noticeTimer,run=0
const speed=()=>Number($('speed').value)
let frozen=0,startWall=0,startGame=0,until=0,tab='all',notes=[],actionWindows=[],lastLive=null
const position=now=>!playing||!startWall?(frozen||current):Math.max(current,Math.min(until,startGame+Math.max(0,now-startWall)*speed()))
const stateText=flags=>['웅크림','달리기','수영','비행','탑승','취침','불붙음','','공중'].filter((v,i)=>v&&flags&(1<<i)).join(' · ')||'서 있음'
const hp=v=>Number.isFinite(v)?'♥ '+Math.round(v*10)/10:''
const words={iron:'철',stone:'돌',diamond:'다이아',wooden:'나무',golden:'금',netherite:'네더라이트',leather:'가죽',chainmail:'사슬',copper:'구리',helmet:'투구',chestplate:'흉갑',leggings:'각반',boots:'장화',sword:'검',shovel:'삽',axe:'도끼',pickaxe:'곡괭이',hoe:'괭이',shield:'방패',elytra:'겉날개',trident:'삼지창',grass_block:'잔디 블록',grass:'잔디',dirt:'흙',cobblestone:'조약돌',sand:'모래',torch:'횃불',tnt:'TNT',bow:'활',crossbow:'쇠뇌',water:'물',lava:'용암',bucket:'양동이',apple:'사과',bread:'빵',carrot:'당근',baked_potato:'구운 감자',zombie:'좀비',skeleton:'스켈레톤',creeper:'크리퍼',enderman:'엔더맨',spider:'거미',oak:'참나무',planks:'판자',log:'원목',block:'블록'}
Object.assign(words,{white:'흰색',black:'검은색',gray:'회색',light:'연한',blue:'파란색',red:'빨간색',green:'초록색',concrete:'콘크리트',wool:'양털',gravel:'자갈',granite:'화강암',diorite:'섬록암',andesite:'안산암',spruce:'가문비나무',acacia:'아카시아',birch:'자작나무',stone_bricks:'석재 벽돌',smooth:'매끈한',slab:'반 블록',gunpowder:'화약',bow:'활',arrow:'화살',shield:'방패',sandstone:'사암',clay:'점토',deepslate:'심층암',wheat:'밀',fire:'불',glass:'유리',snow:'눈'})
const item=n=>n?(words[n]||n.split('_').map(w=>words[w]||w).join(' ')):''
const node=(tag,msg,cls='')=>{const a=document.createElement(tag);a.textContent=msg;a.className=cls;return a}
function drawInfo(l){
 const r=l.rec,box=$('roster'),rows=[]
 const person=(title,h,flags,gear,act,food,effects)=>{
   const el=node('article','')
   el.append(node('strong',title))
   if(act)el.append(node('div',act,'job'))
   const stats=[hp(h),Number.isFinite(food)?'허기 '+food:null,Number.isFinite(flags)?stateText(flags):''].filter(Boolean)
   if(stats.length)el.append(node('div',stats.join(' · '),'stats'))
   const buffs=statusText(effects)
   if(buffs)el.append(node('small','효과  '+buffs,'buffs'))
   if(gear?.length){
     el.append(node('small','손  '+(item(gear[0])||'맨손')+(gear[5]?'  /  '+item(gear[5]):'')))
     const armor=gear.slice(1,5).filter(Boolean).map(item)
     if(armor.length)el.append(node('small','방어구  '+armor.join(' · ')))
   }
   rows.push(el)
 }
 person((r?.name||'빠다봇')+' · '+bot+'호',r?.hp,l.me[5],r?.equipped,r?.act|| (l.dig?'채굴 중':l.path?.length?'이동 중':r?'대기 중':'이전 녹화 · 상세 상태 없음'),r?.food,l.me[6])
 for(const [id,k,n,x,y,z,,flags,,,,g,effects] of l.e||[]){
   if(k!=='player')continue
   const a=g?g.split(','):[],rank=scene?.numbers?.get(n)||r?.ranks?.[id]
   person(n+(rank?' · '+rank+'호':'')+' · '+Math.round(Math.hypot(l.me[0]-x,l.me[1]-y,l.me[2]-z))+'칸',r?.health?.[id],flags,g?[a[0],...a.slice(2,6),a[1]]:r?[]:null,null,null,effects)
 }
 const y=box.scrollTop;box.replaceChildren(...rows);box.scrollTop=y
}
const events={swing:'팔 휘두름',hurt:'피격',attack:'공격',dead:'사망',place:'설치',dig:'채굴',add:'블록 생성',remove:'블록 제거',boom:'폭발',fuse:'TNT 점화',lava:'용암 흐름'}
function timeline(data){
 const unique=new Map(),all=[]
 function gather(t,at,r,l){
   if(!r)return
   const add=(dt,kind,name,msg,pos)=>{
     const key=[at+dt,kind,name,msg,pos].join('|')
     if(!unique.has(key))unique.set(key,{time:t+dt,kind,name,msg,pos})
   }
   for(const [dt,k,n,msg] of r.lines||[])add(dt,'chat',n,msg)
   for(const [dt,k,id,p,n,w] of r.actions||[]){
     const who=id==='me'?bot+'호':r.ranks?.[id]?r.ranks[id]+'호':l?.e?.find(x=>String(x[0])===id)?.[2]||''
     const target=['place','dig','attack','add','remove'].includes(k)?item(n):''
     add(dt,k,who||(['hurt','swing','dead'].includes(k)?item(n):''),[target,events[k],w?'· '+item(w):''].filter(Boolean).join(' '),p)
   }
 }
 for(const f of data.frames)gather(f.t,f.live.tr?.t,f.live.rec,f.live)
 for(const r of data.before||[])gather(r.t,r.at,r)
 const a=[...unique.values()].sort((a,b)=>a.time-b.time)
 const close=(e,b)=>Math.abs(e.time-b.time)<600&&e.pos&&b.pos&&e.pos.every((v,i)=>v===b.pos[i])
 const confirmed=a.filter(e=>['place','dig'].includes(e.kind))
 for(const e of a)if(!(['add','remove'].includes(e.kind)&&confirmed.some(v=>close(e,v))))all.push(e)
 const fuses=all.filter(v=>v.kind==='fuse'&&v.pos)
 for(const e of all)if(e.kind==='boom'&&e.pos&&fuses.some(v=>e.time-v.time>=0&&e.time-v.time<5500&&Math.hypot(...e.pos.map((q,i)=>q-v.pos[i]))<4))e.msg='TNT 폭발 추정'
 return all
}
let lastLog=''
function messages(at){
 const list=$('lines'),recent=notes.filter(v=>v.time<=at&&at-v.time<=40000),shown=recent.filter(v=>tab==='all'||(tab==='chat')===(v.kind==='chat'))
 // 같은 사람이 반복한 동작과 주변 블록 변화를 짧게 묶습니다. 채팅은 각각 그대로 남깁니다.
 const groups=[],open=new Map()
 for(const e of shown){
   if(e.kind==='chat'){groups.push(e);open.clear();continue}
   const k=[e.kind,e.name,e.msg].join('|'),g=open.get(k)
   if(g&&e.time-g.time<2500&&e.time-g.first<7000){g.time=e.time;g.count++;continue}
   const v={...e,count:1,first:e.time}
   groups.push(v);open.set(k,v)
 }
 groups.sort((a,b)=>a.time-b.time)
 const keep=groups.slice(-45)
 if(tab==='all')for(const e of shown.filter(v=>v.kind==='chat').slice(-4))if(!keep.includes(e))keep.unshift(e)
 keep.sort((a,b)=>a.time-b.time)
 const key=tab+keep.map(x=>[x.time,x.name,x.kind,x.count,x.msg].join(':')).join('|')
 if(key===lastLog)return
 lastLog=key
 const follow=list.scrollHeight-list.clientHeight-list.scrollTop<22
 list.replaceChildren(...keep.map(x=>{
   const li=node('li','',x.kind);li.append(node('time',clock(x.time)));if(x.name)li.append(node('b',x.name));li.append(x.msg+(x.count>1?' ×'+x.count:''));return li
 }))
 if(!keep.length)list.append(node('li',!lastLive?.rec?'이전 녹화에는 채팅과 행동 기록이 없습니다.':tab==='chat'?'직전 40초간 채팅이 없습니다.':'직전 40초간 기록이 없습니다.'))
 if(follow)list.scrollTop=list.scrollHeight
 const chat=recent.filter(x=>x.kind==='chat').at(-1)
 $('latestChat').hidden=tab!=='all'||!chat||at-chat.time>14000||keep.slice(-4).includes(chat)
 if(!$('latestChat').hidden)$('latestChat').textContent=chat.name+'  '+chat.msg
}
function decorate(scene){
 scene.dress($('armor').getAttribute('aria-pressed')==='true')
 scene.replayTime=position;scene.replaySpeed=()=>playing?speed():0
 scene.replayTag=(id,p)=>{
   if(p.kind!=='bot'&&p.kind!=='player')return ''
   const r=lastLive?.rec,rank=id==='me'?bot:scene.numbers?.get(p.name)||r?.ranks?.[id]
   return [rank?'빠다봇 '+rank+'호':'',r?hp(id==='me'?r.hp:r.health?.[id]):'',p.flags&1?'웅크림':''].filter(Boolean).join(' · ')
 }
 scene.drawReplay=t=>{
   if(!lastLive||!t)return
   const mat=(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]
   for(const [,x,y,z] of lastLive.rec?.tnt||[]){
     const q=mat(x,y+.47,z)
     if(t%450<80)scene.box(q,0,0,0,.98,.98,.98,[255,220,190],1,1)
     else scene.cube(q,'tnt',.98)
   }
   for(const a of actionWindows){
     const boom=a.kind==='boom',u=(t-a.time)/(boom?980:430)
     if(u<0||u>1||!a.pos)continue
     const [x,y,z]=a.pos,block=['place','add','dig','remove','lava'].includes(a.kind)
     const q=mat(x+(block?.5:0),y+(block?.52:boom?0:1.2),z+(block?.5:0))
     const fire=boom||a.kind==='lava',color=fire?[255,137,40]:a.kind==='hurt'||a.kind==='attack'?[244,69,53]:a.kind==='place'||a.kind==='add'?[135,244,165]:[196,177,145]
     for(let i=0;i<(boom?48:7);i++){
       const s=Math.sin(i*91.3),k=i*2.4,d=(boom?3.9: .74)*(.45+.35*s)*(u+.4),v=(boom?.58:.13)*(1-u)
       scene.box(q,Math.cos(k)*d,(s+.3)*d+u*(1-u)*(boom?3:1),Math.sin(k)*d,v,v,v,boom&&u>.4?[175,165,159]:color,1,fire?.75:0)
     }
   }
 }
}
for(const [id,box] of [['talk','events'],['info','roster']])$(id).onclick=()=>{
 const e=$(box);e.hidden=!e.hidden;fitCamera();$(id).setAttribute('aria-pressed',String(!e.hidden));if(!e.hidden)$('lines').scrollTop=$('lines').scrollHeight
}
$('armor').onclick=()=>{scene.dress(!scene.armor);$('armor').textContent='갑옷 '+(scene.armor?'켬':'끔');$('armor').setAttribute('aria-pressed',String(scene.armor))}
for(const b of $('filters').children)b.onclick=()=>{
 tab=b.dataset.kind;for(const a of $('filters').children)a.setAttribute('aria-pressed',String(a===b))
 messages(current);$('lines').scrollTop=$('lines').scrollHeight
}

$('filters').querySelector('[data-kind="chat"]').click()
if(!ids.includes(bot))bot=1
function hint(s){
  clearTimeout(noticeTimer);$('notice').textContent=s
  if(s)noticeTimer=setTimeout(()=>$('notice').textContent='',7000)
}
function empty(s){
  $('empty').hidden=!s;$('empty').textContent=s
  $('view').hidden=$('tags').hidden=!!s
}
if(allowed)try{
  scene=new Scene($('view'),{tags:$('tags')})
  decorate(scene)
  scene.cam.dist=scene.goal.dist=scene.near=27
  new ResizeObserver(()=>{scene.insets.b=document.querySelector('footer').offsetHeight+12;document.body.style.setProperty('--foot',scene.insets.b+'px');fitCamera()}).observe(document.querySelector('footer'))
}catch{empty('입체 화면을 열 수 없어요. 브라우저의 그래픽 가속을 확인해 주세요.')}
// 공개 사이트에서는 중계를 거쳐 녹화 PC에 묻고, PC에서 직접 열면 바로 읽습니다(transport.mjs).
const get=(path,signal)=>{const u=new URL(path,'http://x/');return ask(u.pathname.slice(1),{bot:Number(u.searchParams.get('bot')),t:Number(u.searchParams.get('t'))||0},{signal})}
relay.listeners.add(r=>{if(!r.connected&&!current)empty('중계 서버에 다시 연결하는 중이에요')})
for(const id of ids){
  const b=document.createElement('button');b.hidden=true;b.disabled=true;b.className='small';b.textContent=id+'호'
  b.onclick=()=>{if(!b.disabled&&id!==bot){select(id)}}
  $('bots').append(b)
}
function buttons(){
  for(const n of ['play','back','forward','first','last','fine','day','camera'])$(n).disabled=!current||loading
  $('play').textContent=playing?'일시정지':'재생'
}
function rail(){
  if(!info||!$('date').value)return
  const d=Date.parse($('date').value+'T00:00:00'),canvas=$('rail')
  const ctx=canvas.getContext('2d'),w=canvas.width=Math.max(10,Math.round(canvas.clientWidth*2))
  ctx.fillStyle='#81cf8c'
  for(const {a,b} of info.ranges){
    if(b<d||a>=d+DAY)continue
    ctx.fillRect(Math.min(w-4,(a-d)/DAY*w),0,Math.max(4,(b-a)/DAY*w),12)
  }
}
addEventListener('resize',rail)
function dateFields(t){
  if($('date').value!==day(t)){$('date').value=day(t);rail()}
  $('time').value=clock(t)
}
function update(t,reset=false){
  $('stamp').textContent=stamp(t)
  if(!editing)dateFields(t)
  if(reset||Math.abs(t-center)>300000)center=t
  if(!editing)$('day').value=Math.floor((t-midnight(t))/1000)
  $('fine').value=Math.round((t-center)/1000)
}
function pause(){
  if(playing)frozen=position(performance.now())
  run++;clearTimeout(timer);playing=false;buttons();scene?.wake(180)
}
function resetScene(){
  if(!scene)return
  scene.separate([]);scene.people.clear();scene.spot=null;scene.mapAt=null;scene.focus=null;scene.clock.reset();scene.noWide();scene.others([])
  scene.outfit=null;scene.skinKey='';scene.pixels=null;scene.bubbles.clear();lastLog='';lastLive=null;startWall=0
  $('lines').replaceChildren();$('roster').replaceChildren()
  for(const l of scene.labels.values())l.remove()
  scene.labels.clear()
  scene.botName='빠다봇 '+bot+'호';frozen=0;actionWindows=[];if(!page)notes=[];$('latestChat').hidden=true
}
async function refresh(){
  if(!allowed||refreshing)return
  const id=bot,token=++epoch
  refreshing=true
  try{
    const data=await get('status?bot='+id)
    if(bot!==id||epoch!==token)return
    info=data
    const {ranges,now,cut,status,live,title}=info
    const can=info.canControl===true&&controlLink
    access(can&&following&&live[bot]?{bot,session:info.session}:null)
    $('roomName').textContent=title+(can&&following?' 조작실':'')
    document.querySelector('footer .note').textContent=can&&following?'현재 서버에서만 조작 가능':'이 서버의 기록만 표시됩니다 · 관람 전용'
    document.title=title+(can&&following?' · 빠다봇 조작실':' · 빠다봇 관람실')
    const list=ids.filter(i=>following?live[i]:status[i])
    for(const i of ids){
      const b=$('bots').children[i-1],s=status[i]||'휴대폰 대기'
      b.hidden=!following&&!list.includes(i)
      b.disabled=!list.includes(i)
      b.setAttribute('aria-label',i+'호 · '+(b.disabled?'이 서버의 실시간 연결 대기':s))
      b.title=b.getAttribute('aria-label');b.classList.toggle('on',s.startsWith('녹화 중'))
      b.setAttribute('aria-pressed',String(!b.disabled&&i===bot))
    }
    if(list.length&&!list.includes(bot))return select(list[0])
    $('status').textContent=title+(list.length?' · '+bot+'호':'')+(following?' · 실시간':' · 7일 다시보기')
    $('diskUsage').textContent=following&&live[bot]?'약 '+Math.max(0,Math.round((now-live[bot])/1000))+'초 전 수신':''
    if(!list.length){
      if(current||loading){session++;request?.abort();page=null;current=0;loading=false;pause();resetScene()}
      $('stamp').textContent='--:--:--'
      empty(following?'지금 이 서버에서 관람할 수 있는 봇이 없어요. 접속하면 자동으로 시작합니다.':'지난 7일 동안 이 서버에 저장된 기록이 없어요.')
      return
    }
    if($('date').options[0]?.value!==day(now)){
      const keep=$('date').value
      $('date').replaceChildren()
      for(let t=midnight(now);t>=midnight(cut);t-=DAY)$('date').add(new Option(day(t),day(t)))
      if(keep>=day(cut))$('date').value=keep
    }
    rail()
    if(!scene)return
    if(following){
      const last=ranges.at(-1)
      if(last&&!loading&&(!current||current<last.a||last.b-current>18000)){
        await seek(Math.max(last.a,last.b-6500),true)
      }else if(!loading&&!playing&&current&&last?.b>current)play()
      return
    }
    if(!current&&!loading){
      if(ranges.length)await seek(goBackTo||ranges.at(-1).b)
      else empty('아직 '+bot+'호 기록이 없어요. 연결되면 자동으로 시작합니다.')
    }else if(current&&current<cut&&!playing&&!editing&&!loading){
      if(ranges.length)await seek(ranges[0].a)
      else select(bot)
    }
  }catch{
    if(bot!==id||epoch!==token)return
    access(null)
    for(const b of $('bots').children)b.disabled=true
    $('status').textContent='녹화 PC와 연결되지 않음'
    if(!current)empty('전용 링크와 녹화 PC 연결을 확인해 주세요. 자동으로 다시 시도합니다.')
  }finally{if(epoch===token)refreshing=false}
}
let goBackTo=0
const settings=$('settings'),group=$('group')
function fitCamera(){
 if(!scene)return
 document.body.classList.toggle('combined',!!scene.group)
 const narrow=scene.group&&innerWidth<=810
 const both=scene.group&&!narrow,margin=id=>Math.min(innerWidth*.29,$(id).offsetWidth+24)
 scene.insets.l=both&&!$('roster').hidden?margin('roster'):0
 scene.insets.r=both?Math.max(!$('events').hidden?margin('events'):0,scene.cards?.size?Math.min(innerWidth*.29,scene.cards.size*(Math.min(innerWidth*.11,innerHeight*.15,145)+20)+18):0):0
 scene.insets.t=document.querySelector('header').getBoundingClientRect().bottom+10
 scene.insets.b=document.querySelector('footer').offsetHeight+12
 if(narrow&&innerHeight>510){
   scene.insets.t+=Math.max($('roster').offsetHeight,scene.mini&&!scene.mini.hidden?scene.mini.offsetHeight:0)+14
   scene.insets.b+=$('events').offsetHeight+14
 }
 scene.wake(600)
}
window.addEventListener('resize',fitCamera)
function displayGroup(){
  fitCamera()
  const active=!!scene?.group
  $('groupTool')?.setAttribute('aria-pressed',String(active))
  group.textContent=active?'켜짐':'꺼짐'
  group.setAttribute('aria-pressed',String(active))
}
function saveGroup(on){
  try{localStorage.setItem('pb.replayGroup',on?'on':'off')}catch{}
  displayGroup()
}
try{if(scene&&localStorage.getItem('pb.replayGroup')==='on')scene.groupView()}catch{}
displayGroup()
$('options').onclick=()=>{displayGroup();settings.showModal()}
$('closeSettings').onclick=()=>settings.close()
settings.onclick=e=>{if(e.target===settings)settings.close()}
group.onclick=()=>{
  if(!scene)return
  scene.groupView(!scene.group);$('camera').textContent='위에서'
  saveGroup(scene.group)
}
function select(id){
  epoch++;refreshing=false;goBackTo=current||0
  access(null)
  bot=id;info=page=null;current=0;session++;request?.abort();loading=editing=false;pause()
  resetScene();hint('');$('stamp').textContent='--:--:--'
  if(scene)empty('기록을 찾고 있어요')
  refresh()
}
async function fetchPage(t){
  const selected=bot,signal=AbortSignal.any([request.signal,AbortSignal.timeout(10000)])
  const load=(id,at)=>get('page?bot='+id+'&t='+at,signal)
  const data=await load(selected,t)
  if(!data.frames.length)return data
  const start=data.frames[0].t
  data.peers=await Promise.all(ids.filter(n=>n!==selected&&info?.status[n]&&(!following||info.live[n])).map(async id=>{
    try{return {id,data:await load(id,start-850)}}catch{return null}
  }))
  return data
}
// 과거 프레임에 월드 키가 없으면 서로의 이름과 같은 시점의 위치가 일치할 때만 합칩니다.
function linked(a,b){
  if(a.dim!==b.dim)return false
  if(a.rec?.scope&&b.rec?.scope)return a.rec.scope===b.rec.scope
  const sees=(u,v)=>v.rec?.name&&u.e?.some(e=>e[1]==='player'&&e[2]===v.rec.name&&Math.hypot(...v.me.slice(0,3).map((x,i)=>e[3+i]-x))<10)
  return sees(a,b)||sees(b,a)
}
const surfaces=new Map()
async function nearby(page,f,seq){
  const apart=[],peers=[],numbers=new Map([[f.live.rec?.name,bot]]),e=[...(f.live.e||[])],names=new Set([f.live.rec?.name,...e.filter(v=>v[1]==='player').map(v=>v[2])])
  const add=v=>{if(!v[2]||names.has(v[2]))return;names.add(v[2]);e.push(v)}
  for(const entry of page.peers||[]){
    if(!entry)continue
    const {id,data}=entry,frame=data.frames.findLast(q=>q.t<=f.t)
    if(!frame||f.t-frame.t>1600)continue
    const l=frame.live,key=id+'-'+frame.base
    let land=surfaces.get(key)
    if(!land){
      try{land=await unpack(data.lands[frame.base])}catch{continue}
      if(seq!==session)return
      surfaces.set(key,land);if(surfaces.size>18)surfaces.delete(surfaces.keys().next().value)
    }
    const r=l.rec,m=l.me,gear=r?.equipped||[]
    const q={id,land,me:m,wide:data.assets?.[r?.far],scope:(r?.scope||id)+'/'+l.dim}
    if(!linked(f.live,l)){
      q.why=f.live.dim!==l.dim?'다른 차원':f.live.rec?.scope&&r?.scope?'다른 월드':'별도 시야'
      apart.push(q);continue
    }
    numbers.set(r?.name||id+'호',id)
    peers.push(q)
    const own=e.findIndex(v=>v[1]==='player'&&v[2]===r?.name)
    if(own>=0&&m[6])e[own]=[...e[own].slice(0,12),m[6]]
    add(['bot:'+id,'player',r?.name||id+'호',...m.slice(0,4),m[5]||0,m[3],m[4],r?.skin||0,[gear[0],gear[5],...gear.slice(1,5)].join(','),m[6]])
    for(const v of l.e||[])if(v[1]==='player')add([id+':'+v[0],...v.slice(1)])
    for(const v of [r?.skin,...(l.e||[]).map(a=>a[10])])if(v&&data.assets?.[v]?.png&&!scene.fig.looks.has(v))scene.learn(data.assets[v]).catch(()=>{})
  }
  if(seq!==session)return
  scene.others(peers);scene.numbers=numbers
  scene.pickBot=null
  scene.separate(apart)
  if(scene.group&&scene.apartCount!==apart.length){scene.apartCount=apart.length;fitCamera()}
  return e
}
function usePage(data){
  page=data;index=0;notes=timeline(data)
  preload=playing&&page.next?fetchPage(page.next).catch(()=>null):null
}
async function draw(seq,reset){
  const f=page.frames[index],l=f.live,r=l.rec,media=page.assets||{}
  const jump=reset||f.t-current>5000||lastLive?.dim!==l.dim||lastLive?.rec?.scope!==r?.scope
  if(jump){resetScene();scene.memoryScope(null)}
  scene.memoryScope('pc/'+(r?.scope||bot)+'/'+l.dim)
  if(!reset&&f.t-current>5000)hint('기록이 없는 시간을 건너뛰었어요')
  if(jump||terrain!==f.base){
    const land=await unpack(page.lands[f.base])
    if(session!==seq)return
    scene.setLand(land);terrain=f.base
  }
  if(seq!==session)return
  const combined=await nearby(page,f,seq)
  if(seq!==session||!combined)return
  if(r?.far&&media[r.far]&&scene.wideRequest!==r.far)scene.spread(media[r.far])
  if((!r?.far||!media[r.far])&&scene.wideRequest)scene.noWide()
  const load=id=>{if(id&&media[id]&&!scene.fig.looks.has(id))scene.learn(media[id]).catch(()=>{})}
  load(r?.skin);for(const a of l.e||[])load(a[10])
  scene.outfit=r?.skin||null
  scene.botName=r?.name||'빠다봇 '+bot+'호'
  scene.gear=(r?.equipped||[]).slice(1).map(name=>name?{name}:null)
  scene.held=r?.equipped?.[0]||null
  lastLive=l;current=f.t;frozen=0;startWall=performance.now();startGame=f.t;until=f.t
  const tr=l.tr&&{...l.tr,t:f.t,a:[...l.tr.a]}
  for(const [d,k,id] of r?.actions||[])if(id==='me'&&['attack','place','dig'].includes(k))tr?.a.push([d,id,'s'])
  empty('');scene.setLive({...l,e:combined,tr},500,f.t)
  const next=page.frames[index+1]
  if(next&&next.live.dim===l.dim&&next.t-f.t<=1800){
    until=next.t
    scene.previewMotion(next.live,next.t)
    const me=scene.people.get('me')
    for(const [d,k,id] of next.live.rec?.actions||[])if(id==='me'&&['attack','place','dig'].includes(k)&&next.t+d>f.t)me.acts.push([next.t+d,'s'])
  }
  actionWindows=notes.filter(a=>a.pos&&a.time>=current-1000&&a.time<=until&&a.kind!=='swing').slice(-60)
  drawInfo(l);messages(f.t);update(current,reset)
  if(reset)$('lines').scrollTop=$('lines').scrollHeight
  scene.wake(playing?2100:400)
}
function fail(seq){
  if(seq!==session)return
  loading=false;pause();hint('장면을 읽지 못했어요. 다시 이동해 주세요.')
  if(!current)empty('기록을 읽지 못했어요. 녹화기 연결을 확인해 주세요.')
}
async function seek(t,auto=false){
  if(!scene||!info?.ranges.length||!Number.isFinite(t))return
  const seq=++session
  editing=false;loading=true;pause();request?.abort();request=new AbortController()
  const target=Math.max(info.ranges[0].a,Math.min(info.ranges.at(-1).b,t))
  try{
    const data=await fetchPage(target)
    if(seq!==session)return
    if(!data.frames.length)throw Error()
    usePage(data)
    await draw(seq,true)
    if(seq!==session)return
    loading=false;buttons()
    hint(Math.abs(t-current)>1500?'기록이 있는 '+clock(current)+'로 이동했어요':'')
    if(auto){if(document.hidden)resumeSession=session;else play()}
  }catch{fail(seq)}
}
function play(){
  if(!current||loading||playing||!page)return
  editing=false;playing=true;buttons()
  if(page.next&&!preload)preload=fetchPage(page.next).catch(()=>null)
  const seq=session,rate=Number($('speed').value),cycle=++run
  let due=performance.now();startWall=due;startGame=frozen||current;due-=(startGame-current)/rate;frozen=0;scene.wake(2300)
  const next=async()=>{
    if(!playing||seq!==session||cycle!==run)return
    try{
      let data
      if(index+1===page.frames.length){
        data=await preload||await fetchPage(current+1)
        if(!playing||seq!==session||cycle!==run)return
        if(!data?.frames?.length){preload=null;pause();if(!following)hint('마지막 기록입니다');return}
      }
      const t=data?data.frames[0].t:page.frames[index+1].t
      due+=(t-current>5000?500:t-current)/rate
      timer=setTimeout(async()=>{
        if(!playing||seq!==session||cycle!==run)return
        if(data)usePage(data);else index++
        try{await draw(seq,false);next()}catch{fail(seq)}
      },Math.max(10,due-performance.now()))
    }catch{fail(seq)}
  }
  next()
}
$('play').onclick=()=>{
  if(playing)return pause()
  if(!info?.ranges.length)return
  const end=info.ranges.at(-1).b
  if(current>=end&&end>info.ranges[0].a)return seek(Math.max(info.ranges.at(-1).a,end-30000),true)
  play()
}
$('speed').onchange=()=>{if(playing){pause();play()}}
$('camera').onclick=()=>{
  const m={top:'back',back:'first',first:'top'}[scene.mode]
  scene.show(m);saveGroup(false);$('camera').textContent={top:'위에서',back:'뒤에서',first:'1인칭'}[m]
}
$('first').onclick=()=>seek(info.ranges[0].a)
$('last').onclick=async()=>{await refresh();if(info?.ranges.length)seek(info.ranges.at(-1).b)}
$('back').onclick=()=>{
  const t=current-10000
  const span=info.ranges.findLast(x=>x.a<=t)
  seek(span?Math.min(t,span.b):info.ranges[0].a,playing)
}
$('forward').onclick=()=>seek(current+10000,playing)
$('jump').onfocusin=()=>{pause();editing=true}
$('jump').onsubmit=e=>{e.preventDefault();seek(Date.parse($('date').value+'T'+$('time').value))}
$('date').onchange=()=>{rail();const d=Date.parse($('date').value+'T00:00:00')
  const span=info?.ranges.find(r=>r.a<d+DAY&&r.b>=d)
  if(span){const t=Math.max(span.a,d);$('time').value=clock(t);$('day').value=(t-d)/1000;hint('이동을 누르면 선택한 날짜가 열려요')}
  else hint('이 날짜에는 기록이 없어요')
}
const target=key=>key==='day'?Date.parse($('date').value+'T00:00:00')+1000*Number($('day').value):center+1000*Number($('fine').value)
for(const key of ['day','fine']){
  $(key).oninput=()=>{pause();$('stamp').textContent=stamp(target(key))}
  $(key).onchange=()=>seek(target(key))
}
// 숨은 탭에서는 재생·그리기·상태 조회를 멈춥니다. 녹화기는 독립적으로 계속 돕니다.
let resumeSession=null
if(allowed){select(bot);buttons()}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
    resumeSession=playing?session:null
    if(playing)pause()
  }else{
    refresh()
    if(resumeSession===session&&!playing)play()
    resumeSession=null
    scene?.wake(500)
  }
})
setInterval(()=>{if(!document.hidden)refresh()},3500)
