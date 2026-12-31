import {fitRoad,profileView,drawScene} from './road-terrain.mjs?v=c6e10cfd2b8e'
import {drawRoad,blueprint,blocks,example,valid,prompt} from './road.mjs?v=c6e10cfd2b8e'
import {lines,edges,shapeLine,themes,styleOf,materials} from './road-advice.mjs?v=c6e10cfd2b8e'
import {styles,groups,fitted,dress,bareDecor} from './road-style.mjs?v=c6e10cfd2b8e'
// PC 조작실(18798)은 스스로 AI 연결 창을 연다. 공개판만 18797을 쓴다.
const peer=globalThis.location?.host==='127.0.0.1:18798'?location.origin:'http://127.0.0.1:18797'
// 가로 모드와 데스크톱 사이트를 요청한 휴대폰도 차단한다. PC의 창 크기는 기준으로 삼지 않는다.
export function canDrawRoad(device=navigator,display=screen,media=matchMedia){
 if(device.userAgentData?.mobile||/Mobi|Android|iPhone|iPod|iPad|Windows Phone|IEMobile|webOS|Opera Mini/i.test(device.userAgent))return false
 if(device.maxTouchPoints>0){
  if(device.platform==='MacIntel'||/Linux (arm|aarch)/i.test(device.platform))return false
  if(Math.min(display.width,display.height)<=600||!/^Win/.test(device.platform)&&media('(pointer:coarse) and (hover:none)').matches&&Math.min(display.width,display.height)<=860)return false
 }
 return true
}
export function ai(model,data,signal){
 return new Promise((ok,no)=>{
  const win=window.open(peer+'/connect','_blank','popup,width=450,height=320')
  if(!win)return no(Error('연결 창이 차단됐습니다. 팝업을 허용해 주세요.'))
  let ready=false
  const stop=()=>{clearInterval(check);removeEventListener('message',receive);signal.removeEventListener('abort',cancel)}
  const receive=e=>{
   if(e.source!==win||e.origin!==peer)return
   if(e.data?.roadReady&&!ready){ready=true;win.postMessage({road:{model,...data}},peer);return}
   if(!ready||!e.data?.status)return
   stop()
   if(e.data.status===200)return ok(e.data.design)
   no(Error(e.data.status===429?'이 PC에서 이전 작업을 처리 중입니다. 잠시 후 다시 시도하세요.':
     e.data.status===503?model+' 사용 한도에 도달했습니다. 다른 모델을 선택하거나 나중에 시도하세요.':
     model+' 응답을 받지 못했습니다. 로그인과 사용 한도를 확인하세요.'))
  }
  const cancel=()=>{stop();if(ready&&!win.closed)win.close();no(Error(ready?'요청을 취소했습니다.':'바탕화면의 빠다봇 길 꾸미기 연결을 실행한 뒤 다시 눌러 주세요.'))}
  // 답을 보낸 창은 바로 닫힌다. 화면이 바쁘면 닫힌 것을 먼저 알아채므로 답이 올 틈을 준다.
  let gone=0
  const start=Date.now(),check=setInterval(()=>{if(win.closed)gone++;if(gone>4||Date.now()-start>(ready?180000:8000))cancel()},500)
  addEventListener('message',receive);signal.addEventListener('abort',cancel,{once:true})
 })
}

export function openRoad({map=null,land=null,save=null,preview=null,caption=''}={}){
 if(!canDrawRoad())return
 const host=document.createElement('div'),root=host.attachShadow({mode:'open'})
 root.innerHTML=`<link rel="stylesheet"><dialog aria-label="길 그리기">
 <header><strong>길 그리기</strong><span id="source"></span><button id="close" aria-label="닫기">×</button></header>
 <main><section><div class="tools"><button id="undo">한 획 취소</button><button id="clear">비우기</button><button id="sample">예시</button>
 <select id="zoom" aria-label="도면 크기"><option>32</option><option selected>64</option><option>96</option><option>128</option></select></div>
 <canvas width="1024" height="1024" aria-label="왼쪽 위가 북서쪽입니다. 드래그하거나 점을 차례로 찍어 길을 이으세요."></canvas>
 <div id="views" hidden><button id="switch">지형과 입체로 보기</button><button id="spin" hidden>90° 회전</button></div><div id="stat"></div><div id="slope" hidden><canvas id="profile" width="760" height="80" aria-label="시작 지점부터 끝까지 지표와 길 높이"></canvas><div id="heights"></div></div></section>
 <aside>
 <label>길 폭 <b id="widthText"></b><input id="width" type="range" min="1" max="15" value="5"></label>
 <div class="tools"><label>직선 길이 <input id="length" type="number" min="2" max="112" value="32"> 칸</label><button id="straight">직선 그리기</button></div>
 <div class="tools"><label>선 모양 <select id="shape"></select></label><label>가장자리 <select id="edge"></select></label></div>
 <label id="moods">길 스타일<select id="mood"><option value="">직접 고르기</option></select></label>
 <label>꾸미기 요청<textarea maxlength="180" rows="2" id="style" placeholder="예) 벚꽃 마을에 어울리는 길, 흰 꽃과 따뜻한 가로등"></textarea></label>
 <div class="tools"><select id="model" aria-label="디자인 AI"><option>GPT</option><option>Claude</option></select><button id="ai" class="mint">AI로 꾸미기</button></div>
 <small>PC의 구독으로 꾸며요. 선과 폭, 요청만 보냅니다. 연결이 안 되면 바탕화면의 ‘빠다봇 길 꾸미기 연결’을 실행하세요.</small>
 <div id="info"></div>
 <details><summary>필요한 재료</summary><ul id="stuff"></ul></details>
 <div id="notice" role="status"></div>
 <details><summary>다른 기기에서 AI로 꾸미기</summary>
 <small>요청을 복사해 GPT나 Claude에 보내고 받은 JSON을 아래에 붙여 넣으세요.</small>
 <button id="copy">요청 복사</button><textarea rows="3" id="json" aria-label="AI 답 붙여넣기"></textarea><button id="paste">답 적용</button></details>
 <div class="actions"><button id="download">도면 파일</button><button class="mint" id="save">내 도면에 저장</button><button id="preview" class="mint">봇 미리 보기</button></div>
 </aside></main></dialog>`
 const $=id=>root.getElementById(id),box=root.querySelector('dialog'),canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d')
 root.querySelector('link').href=new URL('./road.css'+new URL(import.meta.url).search,import.meta.url).href
 document.body.append(host)
 if(!location.hostname.endsWith('github.io')){$('ai').hidden=true;$('model').hidden=true;root.querySelector('small').textContent='전체 조작실 PC에서는 AI에 바로 연결할 수 있어요. 여기서는 아래 요청 복사를 사용하세요.'}
 if(land){
  box.classList.add('terrain')
  $('source').textContent=caption
  $('sample').hidden=true
  $('ai').textContent='지형 보고 설계'
  root.querySelector('small').textContent='선, 폭, 양옆의 상대 높이와 지표 종류, 요청만 보냅니다. 주황색은 다리, 노란색은 계단입니다.'
 }
 $('save').hidden=!save;$('preview').hidden=!preview
 for(const [id,o] of [['shape',lines],['edge',edges]])for(const [k,n] of Object.entries(o))if(land||k!=='terrain')$(id).add(new Option(n,k))
 for(const [name,list] of [...groups.map(g=>[g,styles.filter(s=>s.group===g).map(s=>['s:'+s.id,s.name+' · '+s.note])]),['주변 풍경',themes.map(t=>['t:'+t.id,t.env+' · '+t.name])]]){
  const box=document.createElement('optgroup');box.label=name
  for(const [v,n] of list)box.append(new Option(n,v))
  $('mood').append(box)
 }
 let decor=bareDecor,full=null
 // 지형이 없으면 평평한 잔디 위에 놓은 모습을 보여 준다.
 const lawn=land||Array.from({length:16384},()=>({y:62,kind:'land',block:'grass_block'}))
 const note=text=>$('notice').textContent=text
 let iso=false,turn=2,points=[],history=[],style=example,source='기본 예시',road,drag=null,busy=null,frame=0
 const span=()=>+$('zoom').value,origin=()=>64-span()/2,width=()=>+$('width').value
 const payload=()=>({line:points.map(([x,z])=>[x-points[0][0],z-points[0][1]]),width:width(),style:$('style').value.trim(),...(road.samples&&{terrain:road.samples})})
 const pending=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(paint)}
 function paint(){
  const n=span(),o=origin(),px=1024/n
  ctx.setTransform(px,0,0,px,-o*px,-o*px)
  ctx.fillStyle='#1c332f';ctx.fillRect(o,o,n,n)
  if(map){
   ctx.save();ctx.globalAlpha=.56;ctx.imageSmoothingEnabled=false;ctx.drawImage(map,0,0);ctx.restore()
  }
  ctx.lineWidth=1/px
  for(let i=o;i<=o+n;i++){
   ctx.strokeStyle=i%8?'#b2dfcd1c':'#b2dfcd44'
   ctx.beginPath();ctx.moveTo(i,o);ctx.lineTo(i,o+n);ctx.moveTo(o,i);ctx.lineTo(o+n,i);ctx.stroke()
  }
  try{
   const kind=drag===null?$('shape').value:'free',s=kind==='free'?style:{...style,curve:'corners'}
   road=drawRoad(points.length>1?shapeLine(points,kind,land,width()):points,width(),decor.lamp==='keep'?s:{...s,light:'none'},{edge:$('edge').value});if(land)road=fitRoad(road,land,style)
   if(drag===null)road=dress(road,lawn,{...(full||{stair:'spruce_stairs',deck:'spruce_planks'}),...style},decor)
  }catch(e){road=null;note(e.message)}
  const cells=road?.paint||road?.cells||[]
  for(const [x,y,z,b,dir,wet] of cells){
   ctx.fillStyle=dir==='rail'?'#693a27':dir&&wet!==undefined?'#ffe077':wet?'#f29951':blocks[b][1]
   if(!y)ctx.fillRect(x+.025,z+.025,.95,.95)
   else if(y>2||y===1){
    if(y>2){ctx.fillStyle='#18221f';ctx.fillRect(x-.18,z-.18,1.36,1.36);ctx.fillStyle=blocks[b][1]}
    ctx.fillRect(x+.12,z+.12,.76,.76)
   }
  }
  if(land){
   for(const [x,z] of road?.misses||[]){ctx.fillStyle='#ff4949';ctx.fillRect(x,z,1,1)}
   $('slope').hidden=!road?.ok
   if(road?.ok){
    profileView($('profile'),road)
    const ys=road.profile.map(p=>p.y)
    $('heights').textContent='높이차 '+(Math.max(...ys)-Math.min(...ys))+'칸 · 계단 '+road.stairs+'개 · 다리 '+road.spans.length+'곳'
   }
  }
  const dot=([x,z],color)=>{ctx.beginPath();ctx.arc(x+.5,z+.5,n*.012,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.lineWidth=n*.003;ctx.strokeStyle='#10211e';ctx.stroke()}
  if(map)dot([64,64],'#69b5ff')
  if(points.length){dot(points[0],'#76ffbf');dot(points.at(-1),'#fff')}
  $('source').textContent=map?caption+' · 북쪽 ↑':'한 칸씩 이어 그리기'
  $('widthText').textContent=width()+'칸'
  $('stat').textContent=points.length?(road?.line.length||0)+'칸 길이 · '+(road?.cells.length||0)+'블록 · 가로등 '+(road?.lamps||0)+'개':'드래그하거나 점을 순서대로 찍으세요.'
  $('info').textContent=source+' · '+[style.floor,style.accent,style.rim,style.light,style.verge,...(road?.spans?.length&&style.deck?[style.deck,style.rail]:[])].filter(b=>b!=='none').map(b=>blocks[b][0]).join(' · ')
  if(!road?.ok)iso=false
  $('views').hidden=!road?.ok
  $('switch').textContent=iso?'지도에서 다시 그리기':land?'지형과 입체로 보기':'입체로 보기'
  $('spin').hidden=!iso
  canvas.classList.toggle('iso',iso)
  if(iso)drawScene(canvas,land?road:{...road,baseY:road.baseY??63},lawn,blocks,turn)
  $('stuff').replaceChildren(...(road?.ok?materials(road.cells):[]).map(m=>{const li=document.createElement('li'),b=document.createElement('b');li.textContent=m.name;b.textContent=m.text;li.append(b);return li}))
  $('undo').disabled=!history.length||!!busy
  for(const k of ['ai','copy','paste'])$(k).disabled=points.length<2||!!busy||!!land&&!road?.ok
  for(const k of ['download','save','preview'])$(k).disabled=!road?.ok||!!busy
  for(const k of ['clear','sample','straight','width','shape','edge','mood','style','model','zoom'])$(k).disabled=!!busy
  if(road?.why)note(road.why);else if(points.length>1&&road&&!road.ok)note(road.line.length<2?'두 지점을 떨어뜨려 그려 주세요.':'장식을 포함해 가로·세로 128칸 안에 그려 주세요.')
 }
 function remember(){history.push([points.slice(),style,source,span(),width(),$('shape').value,$('edge').value,$('mood').value,decor,full]);if(history.length>64)history.shift();note('')}
 function add(e){
  const r=canvas.getBoundingClientRect(),value=t=>origin()+Math.min(span()-1,Math.max(0,Math.floor(t*span())))
  const x=value((e.clientX-r.left)/r.width),z=value((e.clientY-r.top)/r.height),p=points.at(-1)
  if(p&&x===p[0]&&z===p[1])return
  if(points.length===512)return note('점은 512개까지 찍을 수 있어요. 구간을 나눠 주세요.')
  points.push([x,z]);note('');pending()
 }
 $('switch').onclick=()=>{iso=!iso;paint()}
 $('spin').onclick=()=>{turn=(turn+1)%4;paint()}
 canvas.onpointerdown=e=>{if(iso||busy||drag!==null||e.button!==0)return;remember();drag=e.pointerId;canvas.setPointerCapture(drag);add(e)}
 canvas.onpointermove=e=>{if(e.pointerId===drag)add(e)}
 canvas.onlostpointercapture=()=>{drag=null;paint()}
 $('undo').onclick=()=>{if(!history.length)return;[points,style,source,$('zoom').value,$('width').value,$('shape').value,$('edge').value,$('mood').value,decor,full]=history.pop();note('');paint()}
 $('clear').onclick=()=>{remember();iso=false;points=[];paint()}
 $('sample').onclick=()=>{remember();$('zoom').value=64;points=[[40,82],[52,79],[60,65],[52,48],[70,41],[87,50]];paint()}
 $('straight').onclick=()=>{
  const len=+$('length').value
  if(!Number.isInteger(len)||len<2||len>112)return note('직선 길이는 2~112칸으로 입력하세요.')
  remember();const x=64-Math.floor(len/2);points=[[x,64],[x+len-1,64]]
  $('zoom').value=[32,64,96,128].find(n=>n>=len+16);paint()
 }
 $('width').oninput=()=>{note('');paint()}
 $('shape').onchange=$('edge').onchange=()=>{note('');paint()}
 $('mood').onchange=()=>{
  const id=$('mood').value,t=styles.find(s=>'s:'+s.id===id)||themes.find(t=>'t:'+t.id===id)
  if(!t)return
  $('mood').value='';remember();$('mood').value=id
  full=t.group?fitted(t,width()):t.design;decor=t.decor||bareDecor;style=styleOf(full,!!land);source=t.name;$('shape').value=land||t.line!=='terrain'?t.line:'smooth';$('edge').value=t.edge;paint()
  if(points.length<2)note('선을 그리면 '+t.name+' 모습으로 나와요.')
 }
 $('zoom').onchange=()=>{if(points.some(p=>p.some(v=>v<origin()||v>=origin()+span()))){$('zoom').value=128;note('선 전체가 보이도록 128칸으로 맞췄어요.')}paint()}
 function use(s,name){
  if(!valid(s,!!land))throw Error('지원하지 않는 재료나 무늬가 있습니다. 이전 도면을 유지했어요.')
  if(land){
   const next=fitRoad(drawRoad(shapeLine(points,$('shape').value,land,width()),width(),s,{edge:$('edge').value}),land,s)
   if(!next.ok)throw Error(next.why||'선이 지도를 벗어납니다. 이전 설계를 유지했어요.')
  }
  remember();style=s;decor=bareDecor;full=null;source=name;if(land)iso=true;paint()
  if(road?.ok)note('새 디자인을 적용했어요. 한 획 취소로 되돌릴 수 있어요.')
 }
 async function task(message,fn){
  if(busy)return
  busy=new AbortController();paint();note(message)
  try{await fn(busy.signal)}catch(e){note(e.message)}finally{busy=null;paint()}
 }
 $('ai').onclick=()=>task('이 PC의 연결 창에서 디자인 요청을 눌러 주세요.',async signal=>{
  const name=$('model').value,s=await ai(name,payload(),signal)
  if(!signal.aborted)use(s,name)
 })
 $('copy').onclick=async()=>{const text=prompt(payload());try{await navigator.clipboard.writeText(text);note('요청을 복사했어요.')}catch{$('json').value=text;$('json').select();note('선택된 요청을 복사해 주세요.')}}
 $('paste').onclick=()=>{try{use(JSON.parse($('json').value.trim().replace(/^\x60{3}(?:json)?\s*|\s*\x60{3}$/g,'')),'붙여넣은 디자인')}catch(e){note(e instanceof SyntaxError?'JSON 형식을 확인하세요.':e.message)}}
 const make=()=>blueprint(road,'road-'+crypto.randomUUID(),source+' 산책길 · '+width()+'칸 폭 · '+road.line.length+'칸')
 $('download').onclick=()=>{
  const p=make(),a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify({type:'ppada-shop',plans:[{...p,cells:p.cells.map(c=>c.slice(0,5))}]})],{type:'application/json'}));a.download=p.title+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }
 $('save').onclick=()=>task('저장 중',async()=>{await save(make());box.close()})
 $('preview').onclick=()=>task('선택한 봇에 미리 보기 요청 중',async signal=>{await preview(make(),road,signal);box.close()})
 $('close').onclick=()=>box.close()
 box.addEventListener('keydown',e=>e.stopPropagation())
 box.onclose=()=>{busy?.abort();cancelAnimationFrame(frame);host.remove()}
 box.showModal();paint()
}

// 조작실과 건축실의 같은 브라우저 도면함. 한 트랜잭션 안에서 기존 목록에 추가한다.
export function keepRoad(plan){
 return new Promise((resolve,reject)=>{
  const fail=()=>reject(Error('내 도면을 저장하지 못했어요. 도면 파일로 보관하세요.'))
  const req=indexedDB.open('ppada-build',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('kept')
  req.onerror=fail
  req.onsuccess=()=>{
   const db=req.result,t=db.transaction('kept','readwrite'),s=t.objectStore('kept'),r=s.get('all')
   t.onabort=()=>{db.close();fail()}
   t.oncomplete=()=>{db.close();resolve()}
   r.onsuccess=()=>{
    const old=r.result||{plans:[]}
    if(!Array.isArray(old.plans)){t.abort();return}
    const view={last:plan.id,side:'houses',home:1}
    s.put({...old,...view,plans:[...old.plans,plan]},'all');s.put(view,'view')
   }
  }
 })
}
