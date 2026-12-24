import {Pipe,RELAYS,hex} from './link.mjs?v=6ed97c9d43'
import {visitorAction} from './commands.mjs?v=6ed97c9d43'
import {Scene,unpack} from './world.mjs?v=6ed97c9d43'
import {icon} from './icons.mjs?v=6ed97c9d43'
import {stayed} from './google.mjs?v=6ed97c9d43'
import {verifyKey,boxKey,topic} from './watch-keys.mjs?v=6ed97c9d43'
if(location.hash==='#demo'||location.hash==='#admin')location.replace('control.html'+location.hash)
// 조작실에 들어와 있는 브라우저는 주소만 열어도 조작실로 갑니다. 관람실 버튼으로 왔을 때는 그대로 둡니다.
if(!location.hash&&await stayed())location.replace('control.html')
const $=id=>document.getElementById(id),enc=new TextEncoder(),dec=new TextDecoder()
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),b64=x=>btoa(String.fromCharCode(...new Uint8Array(x)))
const verifier=await crypto.subtle.importKey('spki',bytes(verifyKey),{name:'ECDSA',namedCurve:'P-256'},false,['verify'])
const box=await crypto.subtle.importKey('spki',bytes(boxKey),{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt'])
const get=(name,fallback)=>{try{return JSON.parse(localStorage.getItem('pb.watch.'+name))??fallback}catch{return fallback}}
function save(name,value){try{localStorage.setItem('pb.watch.'+name,JSON.stringify(value))}catch{notice('이 브라우저의 저장 공간을 확인해 주세요.')}}
let quiet
// 안내는 잠깐 보이고 사라집니다. 기다리는 동안(keep)에는 그대로 둡니다.
function notice(text,keep=false){clearTimeout(quiet);$('notice').textContent=text;if(text&&!keep)quiet=setTimeout(()=>$('notice').textContent='',7000)}
let stick=true,turned=false,scene,boot='',last=0,seen=0,version,latest,waiting,stats=get('stats',{}),history=get('chat',[])
try{scene=new Scene($('view'),{tags:$('tags')});scene.show('back')}catch{$('hint').textContent='입체 화면을 지원하지 않는 브라우저입니다'}
const pipes=new Set(),pending=new Map()
const clock=at=>new Date(at).toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit',hour12:false})
const day=at=>new Date(at).toLocaleDateString('ko-KR',{month:'long',day:'numeric'})
function row(kind,text,at){
  const li=document.createElement('li');li.className=kind
  if(kind==='did'){const t=document.createElement('time');t.textContent=clock(at);li.append(t)}
  li.append(text);return li
}
// 봇이 한 일과 내 대화를 한 줄기로 이어서, 새것이 아래로 오게 보여 줍니다.
function draw(){
  const ol=$('timeline')
  const did=(stats.feed||[]).map(e=>({at:e.at,text:e.text})),said=history.map(e=>{const m=e.text.match(/^나  ([\s\S]*?)\n빠다봇  ([\s\S]*)$/);return {at:e.at,me:m?.[1]??e.text,bot:m?.[2]}})
  const wait=[...pending.values()].filter(p=>p.key).map(p=>({at:p.at,me:p.text,wait:true}))
  const rows=[];let date=day(Date.now()),prev
  for(const e of [...did,...said,...wait].sort((a,b)=>a.at-b.at)){
    const d=day(e.at);if(d!==date){rows.push(row('day',d));date=d;prev=null}
    if(e.me!==undefined){rows.push(row('me',e.me));if(e.wait)rows.push(row('bot wait','생각하는 중'));else if(e.bot)rows.push(row('bot',e.bot));prev=null}
    else if(prev?.text===e.text){prev.n++;prev.li.lastChild.textContent=e.text+' ×'+prev.n}
    else{const li=row('did',e.text,e.at);rows.push(li);prev={text:e.text,n:1,li}}
  }
  if(!rows.length)rows.push(row('empty','빠다봇이 하는 일과 나눈 대화가 여기에 쌓여요.'))
  ol.replaceChildren(...rows);if(stick)ol.scrollTop=ol.scrollHeight
}
function showStats(){
  $('steps').textContent=stats.steps?.toLocaleString()??'–'
  $('turns').textContent=stats.turns?.toLocaleString()??'–'
  draw()
}
const about=open=>{$('info').hidden=!open;$('about').setAttribute('aria-expanded',String(open));draw()}
$('about').onclick=()=>about($('info').hidden);$('shut').onclick=()=>{about(false);$('about').focus()}
$('erase').onclick=()=>{
  history=[];save('chat',history)
  for(const [id,p] of pending)if(p.key)pending.delete(id)
  waiting=null;draw();notice('이 브라우저의 내 대화를 지웠어요.')
}
function send(m){
  const data=enc.encode(JSON.stringify(m))
  let sent=false
  for(const p of pipes)if(p.send(topic+'in',data))sent=true
  return sent
}
function update(){
  const active=!!seen&&Date.now()-seen<8500
  document.body.classList.toggle('live',active)
  $('signal').textContent=active?'실시간':'연결 대기'
  $('brain').textContent=active&&latest?.gpt?'연결됨':'대기'
  if(!active)$('activity').textContent=stats.steps!=null?'빠다봇이 쉬는 중':'기다리는 중'
  for(const b of document.querySelectorAll('[data-kind]'))b.disabled=!active
  $('ask').querySelector('button').disabled=!active
  const hope=!active?'빠다봇이 들어오면 말을 걸 수 있어요':latest?.gpt?'빠다봇에게 말 걸기':'.인사해 줘   .지금 뭐해?';if($('question').placeholder!==hope)$('question').placeholder=hope
}
function submit(type,data,key,text){
  const id=hex(crypto.getRandomValues(new Uint8Array(16)))
  if(!send({id,type,data,boot,time:Date.now()}))return notice('관람실이 연결되면 다시 보내 주세요.')
  pending.set(id,{key,text,at:Date.now()})
  if(key){waiting=id;$('question').value='';notice('');stick=true;draw();$('timeline').scrollTop=1e9}else notice('빠다봇에게 전했어요.',true)
  update()
  setTimeout(()=>{if(pending.delete(id)){if(waiting===id)waiting=null;if(key&&!$('question').value)$('question').value=text;draw();notice('응답이 늦어요. 잠시 후 다시 시도해 주세요.');update()}},key?23000:8500)
}
for(const b of document.querySelectorAll('[data-kind]'))b.onclick=()=>submit(b.dataset.kind)
$('ask').onsubmit=async e=>{
  e.preventDefault()
  const text=$('question').value.trim()
  if(!text||!latest||Date.now()-seen>8500)return
  const action=visitorAction(text)
  if(action==='prefix')return notice('명령은 . 또는 >로 시작해 주세요. 예: .인사해 줘')
  if(action==='restricted')return notice('조작 권한이 필요해요. 관람실에서는 인사, 둘러보기, 상태 확인이 가능해요.')
  if(action==='help')return notice('“.인사해 줘”, “>주변 둘러봐”, “.지금 뭐해?”라고 해 보세요.')
  if(action==='status'){
    $('question').value=''
    const {hp,food}=latest.live
    return notice(latest.action+' · 체력 '+hp+'/20 · 허기 '+food+'/20')
  }
  if(action==='wave'||action==='look')return submit(action,undefined,null,text)
  if(!latest.gpt)return notice('GPT 대화는 연결 대기 중이에요. 인사, 둘러보기, 상태 확인은 가능해요.')
  if(waiting)return notice('앞선 질문의 답변을 기다리고 있어요.')
  if(/https?:|[<>@/\\]|\d{5}|비번|비밀|토큰|주소|전화|좌표/.test(text))return notice('개인 정보나 좌표 없이 질문해 주세요.')
  const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},true,['decrypt'])
  const previous=history[0]?.text.slice(0,50)
  let message={key:b64(await crypto.subtle.exportKey('raw',key)),text,previous}
  if(enc.encode(JSON.stringify(message)).length>314)delete message.previous
  const payload=enc.encode(JSON.stringify(message))
  if(payload.length>314)return notice('질문이 너무 길어요. 조금 줄여 주세요.')
  let data
  try{data=await crypto.subtle.encrypt({name:'RSA-OAEP'},box,payload)}
  catch{return notice('질문을 전송하지 못했어요. 잠시 후 다시 시도해 주세요.')}
  submit('chat',b64(data),key,text)
}
async function receive(data){
  const envelope=JSON.parse(dec.decode(data))
  if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},verifier,bytes(envelope.sig),enc.encode(envelope.text)))return
  const m=JSON.parse(envelope.text)
  if(Math.abs(Date.now()-m.time)>30000)return
  if(m.id){
    const p=pending.get(m.id)
    if(!p)return
    pending.delete(m.id);if(waiting===m.id)waiting=null;update()
    if(m.status==='answer'&&p.key){
      const reply=dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(m.iv)},p.key,bytes(m.data)))
      history=[{at:m.time,text:'나  '+p.text+'\n빠다봇  '+reply},...history].slice(0,30)
      save('chat',history);draw();notice('');scene?.say('me',reply)
    }else notice(m.status==='accepted'?'빠다봇이 알아들었어요.':p.key?'지금은 답하기 어려워요. 잠시 뒤 다시 물어봐 주세요.':'지금은 일하는 중이라 못 해요. 조금 뒤에 다시 눌러 주세요.')
    if(p.key&&m.status!=='answer'){if(!$('question').value)$('question').value=p.text;draw()}
    if((m.status==='accepted'||m.status==='answer')&&$('question').value.trim()===p.text)$('question').value=''
    return
  }
  if(m.time<=last)return
  last=m.time
  if(m.offline){seen=0;update();return}
  if(!m.state)return
  boot=m.boot;seen=Date.now();latest=m.state
  const {steps,turns,feed,action,live}=latest
  const next={steps,turns,feed}
  if(JSON.stringify(next)!==JSON.stringify(stats)){stats=next;save('stats',stats);showStats()}
  $('activity').textContent=action+(live.prog?' '+live.prog[1]+'/'+live.prog[2]:'')
  for(const [id,pic,v] of [['hearts','heart',live.hp],['hunger','meat',live.food]]){
    const el=$(id)
    if(el.dataset.n===String(v))continue
    el.dataset.n=v;el.title=(pic==='heart'?'체력 ':'허기 ')+v+'/20'
    el.replaceChildren(...Array.from({length:10},(_,i)=>icon(pic,{part:Math.min(1,Math.max(0,(v-i*2)/2))})))
  }
  update()
  if(scene&&m.world&&version!==m.world.v){const land=await unpack(m.world);scene.setLand(land);version=m.world.v;if(!turned){$('hint').textContent=matchMedia('(pointer:coarse)').matches?'밀어서 돌려 보고, 두 손가락으로 확대':'끌어서 돌려 보고, 휠로 확대';setTimeout(()=>$('hint').classList.add('gone'),6000)}}
  scene?.setLive(live,530)
}
function dial(url){
  const p=new Pipe(url,topic+'out',{onopen:()=>send({type:'watch'}),onmessage:b=>receive(b).catch(()=>{}),onclose:()=>{pipes.delete(p);setTimeout(()=>dial(url),5000)}})
  pipes.add(p)
}
addEventListener('pointerdown',e=>{if(e.target===$('view')){turned=true;$('hint').classList.add('gone')}})
// 맨 아래를 보고 있었으면 안내가 뜨거나 글자판이 올라와도 맨 아래에 둡니다.
$('timeline').addEventListener('scroll',e=>{const o=e.target;stick=o.scrollHeight-o.scrollTop-o.clientHeight<40})
new ResizeObserver(()=>{if(stick)$('timeline').scrollTop=1e9}).observe($('timeline'))
showStats();update()
for(const url of RELAYS)dial(url)
setInterval(update,1500);setInterval(()=>{if(!document.hidden)send({type:'watch'})},6000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)send({type:'watch'})})
