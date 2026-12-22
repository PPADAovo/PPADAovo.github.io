import {draw} from './icons.mjs'
import {Viewer,derive,readKey} from './link.mjs'
const $=id=>document.getElementById(id)
const el=(tag,cls,...kids)=>{const e=document.createElement(tag);if(cls)e.className=cls;e.append(...kids);return e}
const localKey=document.querySelector('meta[name=panel-key]').content
// 다른 사이트가 이 화면을 몰래 겹쳐 놓고 누르게 하는 것을 막습니다.
if(top!==self)document.body.replaceChildren('이 화면은 다른 사이트 안에서 열 수 없습니다.')

let link=null,state={},online=false,kind='나무',tab='전체',seen='',deathAt=''
const KINDS=['나무','돌','석탄','철','다이아'],START={나무:8,돌:8,석탄:8,철:8,다이아:1}
$('bot').append(draw('봇'))
const slots=KINDS.map(k=>{
  const n=el('span','','0'),b=el('button','slot',draw(k),el('b','',k),n)
  b.type='button';b.setAttribute('role','radio');b.onclick=()=>choose(k);b.count=n;b.kind=k;$('slots').append(b);return b
})
$('slots').onkeydown=e=>{
  const step={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key]
  if(!step)return
  e.preventDefault();const i=(KINDS.indexOf(kind)+step+5)%5;choose(KINDS[i]);slots[i].focus()
}
function digLabel(){$('dig').textContent=kind+' '+($('count').value||'?')+'개 캐오기'}
function choose(k){
  kind=k;$('count').value=START[k];digLabel()
  for(const b of slots){b.setAttribute('aria-checked',b.kind===k);b.tabIndex=b.kind===k?0:-1}
}
choose('나무');$('count').oninput=digLabel
$('dig').onclick=()=>{if($('count').reportValidity()&&$('count').value)send(kind+' '+$('count').value+'개 캐와')}
for(const [label,cmd] of [['나에게 오기','이리와'],['따라오기','따라와'],['기지로 복귀','복귀'],['여기를 기지로','기지'],['건네기','줘'],['가방 말하기','가방']]){
  const b=el('button','',label);b.type='button';b.onclick=()=>send(cmd);$('moves').append(b)
}
for(const t of ['전체','명령','입퇴장','활동']){
  const b=el('button','',t);b.type='button';b.setAttribute('aria-pressed',t===tab)
  b.onclick=()=>{tab=t;for(const o of $('tabs').children)o.setAttribute('aria-pressed',o===b);seen='';logs()};$('tabs').append(b)
}
$('goto').onsubmit=e=>{e.preventDefault();send(['이동',$('x').value,$('y').value,$('z').value].join(' '))}
$('say').onsubmit=async e=>{e.preventDefault();if($('msg').value.trim()&&await send($('msg').value.trim().replace(/^[>＞]\s*/,'')))$('msg').value=''}
$('stop').onclick=()=>send('멈춰')
$('quit').onclick=()=>{if(confirm('빠다봇을 렐름에서 내보낼까요? 다시 들어오려면 휴대폰에서 실행해야 합니다.'))send('종료')}
$('seedeath').onclick=async()=>{$('seedeath').disabled=true;try{await link.death()}catch(e){notice(e.message)}$('seedeath').disabled=false}

function notice(s=''){$('notice').textContent=s}
async function send(text){
  try{await link.command(text);notice();return true}catch(e){notice(e.message||'보내지 못했습니다. 연결 상태를 확인하세요');return false}
}
function bar(id,icon,label,value){
  const v=Number.isFinite(value)?Math.max(0,Math.min(20,Math.ceil(value))):0,key=Number.isFinite(value)?v:'x'
  if($(id).key===key)return
  $(id).key=key;$(id).setAttribute('aria-label',label+' 20 중 '+(key==='x'?'확인 안 됨':v))
  $(id).replaceChildren(...Array.from({length:10},(_,i)=>draw(icon,{empty:v<=i*2,half:v===i*2+1})))
}
function enable(){
  const ok=online&&!!state.connected
  for(const b of $('room').querySelectorAll('button,input'))if(!b.closest('#remote,#tabs,.death'))b.disabled=!ok
  $('stop').disabled=!ok;$('quit').hidden=!ok
}
function status(ok,text){
  online=ok;$('link').textContent=!ok?text:state.connected?'렐름에 접속 중':state.state||text;$('link').className='link'+(ok&&state.connected?' on':'')
  if(!ok)$('action').textContent=text
  enable()
}
function show(s){
  state=s;status(true,'연결됨')
  $('action').textContent=s.connected?s.action||'대기 중':s.state||'렐름 밖에 있음'
  bar('health','하트','체력',s.connected?s.health:NaN);bar('food','고기','허기',s.connected?s.food:NaN)
  $('where').textContent=s.connected?'좌표 '+(s.position||'').replace(/[()]/g,'')+(s.tag?' / 게임 이름 '+s.tag:''):''
  for(const b of slots)b.count.textContent=s.bag?.[b.kind]??0
  $('tool').textContent=({wooden:'나무',stone:'돌',copper:'구리',iron:'철',golden:'금',diamond:'다이아',netherite:'네더라이트'})[s.tool?.split('_')[0]]||'없음'
  $('base').textContent=s.base?s.base.replace(/[()]/g,''):'지정 안 됨';$('progress').textContent=s.progress||'쉬는 중'
  $('people').textContent=s.connected?(s.players?.length?'접속한 사람 '+s.players.join(', '):'다른 접속자가 없습니다'):''
  $('owner').textContent=s.owner?'관리자 '+s.owner+(s.access?', 채팅 명령은 '+s.access:'')+(s.logError?', 기록 파일을 저장하지 못하고 있습니다':''):''
  if(s.deathInfo&&s.deathInfo.time!==deathAt){
    deathAt=s.deathInfo.time;$('deathtext').textContent=deathAt+'에 죽었습니다. 그때 하던 일은 '+s.deathInfo.action
    $('shot').hidden=$('save').hidden=true;$('seedeath').hidden=false
  }
  logs()
}
function logs(){
  const rows=[...(state.history||[]).map(h=>({time:h.time,type:h.type,name:h.name,text:h.message})),...(state.events||[]).map(e=>({time:e.time,type:'activity',text:e.text}))]
    .filter(r=>tab==='전체'||r.type==={명령:'command',입퇴장:'presence',활동:'activity'}[tab]).sort((a,b)=>b.time.localeCompare(a.time)).slice(0,120)
  const key=tab+JSON.stringify(rows)
  if(key===seen)return
  seen=key
  const today=new Date().toDateString()
  $('log').replaceChildren(...rows.map(r=>{
    const d=new Date(r.time),clock=[d.getHours(),d.getMinutes(),d.getSeconds()].map(n=>String(n).padStart(2,'0')).join(':'),time=el('time','',d.toDateString()===today?clock:(d.getMonth()+1)+'/'+d.getDate()+' '+clock)
    time.dateTime=r.time
    return el('li',r.type,time,r.type==='activity'?el('span','',r.text):r.type==='presence'?el('span','',r.name+' '+r.text):el('span','',el('b','',r.name),' '+r.text))
  }),...(rows.length?[]:[el('li','none','아직 기록이 없습니다')]))
}
const picture=b64=>/^[A-Za-z0-9+/=]+$/.test(b64||'')?'data:image/png;base64,'+b64:''
function map(b64){const src=picture(b64);if(src&&$('map').src!==src){$('map').src=src;$('map').hidden=false;$('nomap').hidden=true}}
function death(d){
  const src=picture(d?.image)
  if(!src)return notice('저장된 사망 지도가 없습니다')
  $('shot').src=$('save').href=src;$('shot').hidden=$('save').hidden=false;$('seedeath').hidden=true
}
function enter(){$('gate').hidden=true;$('room').hidden=$('stop').hidden=false}

// 이 기기의 조작실
function local(){
  const headers={'X-Miner':localKey}
  const get=async p=>{const r=await fetch(p,{headers,signal:AbortSignal.timeout(4000)});if(!r.ok)throw Error();return r.json()}
  const post=async(p,body)=>{const r=await fetch(p,{method:'POST',headers,body});if(!r.ok)throw Error('빠다봇이 받지 못했습니다. 렐름에 접속해 있는지 확인하세요');return r.json()}
  link={command:t=>post('/command',t).then(()=>{setTimeout(poll,200)}),death:()=>get('/death').then(death)}
  async function poll(){try{show(await get('/state'))}catch{status(false,'빠다봇 프로그램이 꺼져 있습니다. 다시 실행한 뒤 새로고침하세요')}}
  poll();setInterval(()=>{if(!document.hidden)poll()},1000)
  setInterval(async()=>{if(document.hidden||!state.connected)return;try{map((await get('/map')).image)}catch{}},2500)
  let shown=false
  const paint=r=>{
    if(!r)return
    $('remote').hidden=false;$('ron').textContent=r.on?'끄기':'켜기';$('rshow').hidden=$('rnew').hidden=!r.on;$('rshow').textContent=shown?'연결 키 숨기기':'연결 키 보기'
    $('rstate').textContent=r.on?(r.relays?'중계 서버 '+r.relays+'곳에 연결됨, 보고 있는 브라우저 '+r.viewers+'개':'중계 서버에 연결하는 중'):'꺼져 있습니다'
    $('rkey').hidden=!(r.on&&shown);$('rkey').textContent=shown?r.key:''
  }
  const refresh=()=>get('/remote').then(paint).catch(()=>{})
  const act=(what)=>post('/remote',what).then(paint).catch(()=>{$('rstate').textContent='원격 설정을 바꾸지 못했습니다'})
  $('ron').onclick=()=>{const off=$('ron').textContent==='끄기';shown=!off;act(off?'off':'on')}
  $('rshow').onclick=()=>{shown=!shown;refresh()}
  $('rnew').onclick=()=>{if(confirm('지금 연결된 브라우저가 모두 끊기고 새 키를 입력해야 합니다. 바꿀까요?')){shown=true;act('new')}}
  refresh();setInterval(()=>{if(!document.hidden)refresh()},3000)
  enter()
}

// 원격 조작실. 연결 키는 암호로 잠가 이 브라우저에만 저장합니다.
const BOX='ppadabot.box',ROUNDS=600000,te=new TextEncoder()
const b64=b=>btoa(String.fromCharCode(...b)),un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
async function lockKey(pass,salt){
  const k=await crypto.subtle.importKey('raw',te.encode(pass.normalize('NFC')),'PBKDF2',false,['deriveKey'])
  return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:ROUNDS},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
const stored=()=>{try{return JSON.parse(localStorage.getItem(BOX))}catch{return null}}
function gate(){
  $('room').hidden=$('stop').hidden=$('lock').hidden=$('quit').hidden=true;$('gate').hidden=false
  const has=!!stored();$('pair').hidden=has;$('unlock').hidden=!has
  $('link').textContent='잠김';$('link').className='link';$('action').textContent=has?'암호를 넣으면 문을 열게':'연결 키를 알려 주면 문을 열게'
  bar('health','하트','체력',NaN);bar('food','고기','허기',NaN);$('where').textContent=$('owner').textContent=''
}
async function connect(key){
  const keys=await derive(key)
  state={};seen=deathAt='';$('log').replaceChildren()
  link=new Viewer(keys,{onstatus:status,onstate:show,onmap:map,ondeath:death})
  enter();$('lock').hidden=false
}
function remote(){
  if(!crypto.subtle){$('gate').hidden=false;$('gate').textContent='이 브라우저에서는 보안 연결을 만들 수 없습니다.';return}
  $('keep').onchange=()=>{$('keepbox').hidden=!$('keep').checked;$('pass').required=$('keep').checked}
  $('pair').onsubmit=async e=>{
    e.preventDefault();$('pairhint').textContent=''
    const key=readKey($('key').value)
    if(!key){$('pairhint').textContent='연결 키가 맞지 않습니다. 휴대폰에 나온 25자를 다시 확인하세요';return}
    try{
      if($('keep').checked){
        if($('pass').value.length<10){$('pairhint').textContent='암호는 10자 이상으로 정하세요';return}
        const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12))
        const data=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await lockKey($('pass').value,salt),te.encode(key)))
        localStorage.setItem(BOX,JSON.stringify({salt:b64(salt),iv:b64(iv),data:b64(data)}))
      }
      await connect(key);$('pair').reset()
    }catch{$('pairhint').textContent='이 브라우저에 저장하지 못했습니다. 저장 표시를 끄고 다시 연결하세요'}
  }
  $('unlock').onsubmit=async e=>{
    e.preventDefault();$('openhint').textContent='';const s=stored()
    try{
      const key=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(s.iv)},await lockKey($('open').value,un(s.salt)),un(s.data)))
      $('open').value='';await connect(key)
    }catch{$('openhint').textContent='암호가 맞지 않습니다'}
  }
  $('forget').onclick=()=>{if(confirm('이 브라우저에 저장한 연결을 지울까요? 다시 쓰려면 연결 키가 필요합니다.')){localStorage.removeItem(BOX);gate()}}
  $('lock').onclick=()=>{link?.stop();link=null;online=false;state={};$('map').removeAttribute('src');$('map').hidden=true;$('nomap').hidden=false;$('shot').removeAttribute('src');$('save').removeAttribute('href');$('log').replaceChildren();gate()}
  gate()
}
if(top===self)localKey?local():remote()
