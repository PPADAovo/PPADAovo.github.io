import {Pipe,RELAYS,hex} from './link.mjs?v=429c897f11'
import {visitorAction} from './commands.mjs?v=429c897f11'
import {Scene,unpack} from './world.mjs?v=429c897f11'
import {icon} from './icons.mjs?v=429c897f11'
import {stayed} from './google.mjs?v=429c897f11'
import {verifyKey,boxKey,topic} from './watch-keys.mjs?v=429c897f11'
if(location.hash==='#demo'||location.hash==='#admin')location.replace('control.html'+location.hash)
// 조작실에 들어와 있는 브라우저는 주소만 열어도 조작실로 갑니다. 관람실 버튼으로 왔을 때는 그대로 둡니다.
if(!location.hash&&await stayed())location.replace('control.html')
const $=id=>document.getElementById(id),enc=new TextEncoder(),dec=new TextDecoder()
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),b64=x=>btoa(String.fromCharCode(...new Uint8Array(x)))
const verifier=await crypto.subtle.importKey('spki',bytes(verifyKey),{name:'ECDSA',namedCurve:'P-256'},false,['verify'])
const box=await crypto.subtle.importKey('spki',bytes(boxKey),{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt'])
const get=(name,fallback)=>{try{return JSON.parse(localStorage.getItem('pb.watch.'+name))??fallback}catch{return fallback}}
function save(name,value){try{localStorage.setItem('pb.watch.'+name,JSON.stringify(value))}catch{notice('이 브라우저의 저장 공간을 확인해 주세요.')}}
const notice=text=>$('notice').textContent=text
let scene,boot='',last=0,seen=0,version,chat=false,latest,waiting,stats=get('stats',{}),history=get('chat',[])
try{scene=new Scene($('view'),{tags:$('tags')});scene.show('back')}catch{$('hint').textContent='입체 화면을 지원하지 않는 브라우저입니다'}
const pipes=new Set(),pending=new Map()
function draw(){
  const feed=chat?history:stats.feed||[]
  $('diary').setAttribute('aria-pressed',String(!chat));$('personal').setAttribute('aria-pressed',String(chat))
  const rows=feed.map(e=>{
    const li=document.createElement('li'),t=document.createElement('time')
    t.textContent=new Date(e.at).toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit',hour12:false})
    li.append(t,e.text);return li
  })
  const ol=$('timeline')
  if(!rows.length){const p=document.createElement('li');p.textContent=chat?'이 브라우저에서 나눈 대화가 여기에 쌓여요.':'봇이 행동하면 여기에 기록됩니다.';rows.push(p)}
  ol.replaceChildren(...rows)
}
function showStats(){
  $('steps').textContent=stats.steps?.toLocaleString()??'–'
  $('turns').textContent=stats.turns?.toLocaleString()??'–'
  draw()
}
$('diary').onclick=()=>{chat=false;draw()}
$('personal').onclick=()=>{chat=true;draw()}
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
  if(!active)$('activity').textContent=stats.steps!=null?'마지막 학습 기록':'빠다봇을 기다리는 중'
  for(const b of document.querySelectorAll('[data-kind]'))b.disabled=!active
  $('ask').querySelector('button').disabled=!active
}
function submit(type,data,key,text){
  const id=hex(crypto.getRandomValues(new Uint8Array(16)))
  if(!send({id,type,data,boot,time:Date.now()}))return notice('관람실이 연결되면 다시 보내 주세요.')
  pending.set(id,{key,text})
  if(key)waiting=id
  notice(key?'빠다봇이 생각하고 있어요.':'반응을 기다리는 중이에요.');update()
  setTimeout(()=>{if(pending.delete(id)){if(waiting===id)waiting=null;notice('응답이 늦어요. 잠시 후 다시 시도해 주세요.');update()}},key?23000:8500)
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
      save('chat',history);chat=true;draw();notice('답변이 도착했어요.');scene?.say('me',reply)
    }else notice(m.status==='accepted'?'요청을 받았어요. 실행되면 학습 기록에 표시돼요.':p.key?'잠시 뒤 다시 질문해 주세요.':'작업 중이거나 요청 간격이 짧아요. 잠시 후 다시 시도해 주세요.')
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
  if(scene&&m.world&&version!==m.world.v){const land=await unpack(m.world);scene.setLand(land);version=m.world.v;$('hint').textContent='드래그로 회전 · 스크롤로 확대'}
  scene?.setLive(live,530)
}
function dial(url){
  const p=new Pipe(url,topic+'out',{onopen:()=>send({type:'watch'}),onmessage:b=>receive(b).catch(()=>{}),onclose:()=>{pipes.delete(p);setTimeout(()=>dial(url),5000)}})
  pipes.add(p)
}
showStats();update()
for(const url of RELAYS)dial(url)
setInterval(update,1500);setInterval(()=>{if(!document.hidden)send({type:'watch'})},6000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)send({type:'watch'})})
