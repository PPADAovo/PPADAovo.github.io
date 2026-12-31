import {blocks,floors,drawRoad,example,blueprint,valid} from './road.mjs?v=c6e10cfd2b8e'
import {fitRoad,validStructure,structures,profileView,drawScene,cleared,sample} from './road-terrain.mjs?v=c6e10cfd2b8e'
import {ai,canDrawRoad} from './road-editor.mjs?v=c6e10cfd2b8e'
import {lines,edges,shapeLine,recommend,gallery,describe,materials,crowded,validPicks} from './road-advice.mjs?v=c6e10cfd2b8e'
import {decors,bareDecor,decorate,groups,styles} from './road-style.mjs?v=c6e10cfd2b8e'
const materialNames=floors
const stairs={spruce_planks:'spruce_stairs',oak_planks:'oak_stairs',cherry_planks:'cherry_stairs',quartz_block:'quartz_stairs',sandstone:'sandstone_stairs',smooth_sandstone:'sandstone_stairs',deepslate_tiles:'deepslate_tile_stairs',cobblestone:'cobblestone_stairs',mossy_stone_bricks:'mossy_stone_brick_stairs',bricks:'brick_stairs',granite:'granite_stairs',diorite:'diorite_stairs',andesite:'andesite_stairs',
 birch_planks:'birch_stairs',dark_oak_planks:'dark_oak_stairs',jungle_planks:'jungle_stairs',acacia_planks:'acacia_stairs',mangrove_planks:'mangrove_stairs',bamboo_planks:'bamboo_stairs',red_sandstone:'red_sandstone_stairs',smooth_red_sandstone:'red_sandstone_stairs',
 end_stone_bricks:'end_stone_brick_stairs',purpur_block:'purpur_stairs',prismarine_bricks:'prismarine_brick_stairs',nether_bricks:'nether_brick_stairs'}
// 화면 그림은 베드락 이름으로 찾는다.
const picture={bricks:'brick_block',nether_bricks:'nether_brick',red_nether_bricks:'red_nether_brick',end_stone_bricks:'end_bricks',snow_block:'snow',dead_bush:'deadbush',flowering_azalea_leaves:'azalea_leaves_flowered',terracotta:'hardened_clay',cobblestone_stairs:'stone_stairs',end_stone_brick_stairs:'end_brick_stairs',prismarine_brick_stairs:'prismarine_bricks_stairs'}
const palette={...example,curve:'corners',stair:'stone_brick_stairs',deck:'spruce_planks',rail:'spruce_fence',foundation:'cobblestone',clearance:1,arch:0,landing:1}
const key=(x,z)=>x+','+z
// 매 획을 따로 계산해 펜을 뗀 자리를 가로질러 길이 생기지 않는다.
// form.line은 선, form.edge는 가장자리 모양(road-advice.mjs), form.decor는 길가 꾸밈(road-style.mjs)이다.
// 바닥 무늬만. 땅의 맨 위 블록을 그 자리에서 바꿔 깔아 땅과 높이가 같다. 등, 계단, 난간, 화단이 없고 물 위는 비워 둔다.
export function flatPlan(strokes,land,width,s,form={}){
 const top=new Map(),bad=[],line=[],parts=[],shaped=[],checks=[],spot=(x,z)=>x>=0&&z>=0&&x<128&&z<128?land[x+z*128]:null
 const failed=why=>({ok:false,why,bad,line}),kind=form.line||'free';let wet=0
 const d={...s,verge:'none',plant:'none',flower:'none',light:'none'};if(kind!=='free')d.curve='corners'
 // 무늬가 굽은 데서 일그러지지 않게 좌표에 맞춰 깐다. 한 줄 무늬와 차도 점선만 길을 따라간다.
 const grid=d.tile[0].length>1&&d.tile.every(r=>r.length===d.tile[0].length)&&d.floor!=='gray_concrete'
 for(const stroke of strokes){
  if(!stroke.length)continue
  let points=stroke
  try{points=shapeLine(stroke,kind,land,width)}catch(e){line.push(...drawRoad(stroke,width,d).line);return failed(e.message)}
  if(points.length>1)shaped.push(points)
  const raw=drawRoad(points,width,d,{edge:form.edge||'even'})
  line.push(...raw.line)
  if(line.length>2048)return failed('길을 나눠 그려 주세요.')
  if(raw.line.length<2)return failed('두 번째 지점을 누르거나 드래그해서 이어 주세요.')
  for(const [x,y,z,b] of raw.cells){
   if(y)continue
   const k=key(x,z),t=spot(x,z)
   if(top.has(k))continue
   if(!t||t.kind==='blocked'){bad.push([x,z,t?'장애물':'미확인']);continue}
   if(t.kind==='water'){wet++;continue}
   top.set(k,[x,t.y,z,grid&&(b===d.floor||b===d.accent)?d.tile[z%d.tile.length][x%d.tile[0].length]==='1'?d.accent:d.floor:b,'',0,'seen','']);checks.push([x,z,t.y,t.kind])
  }
  parts.push({...raw,profile:raw.line.map(([x,z])=>{const t=spot(x,z);return {x,z,y:t?.y??0,wet:t?.kind==='water',top:t}}),spans:[],lamps:0,samples:sample(land,raw.line,width)})
 }
 if(!parts.length)return failed('지형을 누른 채 펜으로 그려 주세요.')
 if(bad.length){const n=k=>bad.filter(m=>m[2]===k).length,walls=n('장애물'),dark=n('미확인');return failed([walls&&'바닥에 장애물이 '+walls+'칸 있어요. 빨간 곳을 비켜 그려 주세요.',dark&&'아직 못 본 땅이 '+dark+'칸 있어요. 봇을 가까이 보내 주세요.'].filter(Boolean).join(' '))}
 const cells=[...top.values()];if(!cells.length)return failed('물 위에는 바닥 무늬를 깔 수 없어요. 땅 위에 그려 주세요.')
 const of=(i,f)=>cells.reduce((m,c)=>f(m,c[i]),cells[0][i]),x=of(0,Math.min),z=of(2,Math.min),baseY=of(1,Math.min),w=of(0,Math.max)-x+1,h=of(2,Math.max)-z+1,ground=of(1,Math.max)-baseY+1
 if(w>128||h>128||ground>40||cells.length>65000)return failed('범위나 높이차가 큽니다. 나눠 그려 주세요.')
 for(const c of cells)c[1]-=baseY
 return {ok:true,flat:true,ground,baseY,x,z,w,h,cells,checks,line,samples:parts.at(-1).samples,points:shaped.at(-1),parts,lamps:0,gates:0,benches:0,bridges:0,steps:0,wet}
}
export function penPlan(strokes,land,width,lift,material,design=palette,form={}){
 if(!Number.isInteger(lift)||lift<0||lift>8)throw Error('높이는 0~8칸입니다.')
 const s={...palette,...design}
 if(material){
  if(!materialNames.includes(material))throw Error('바닥 재료를 확인하세요.')
  if(structures.deck.includes(material))s.deck=material
  Object.assign(s,{floor:material,accent:material,rim:'none',stair:stairs[material]||'stone_brick_stairs'})
 }
 if(!validStructure(s))throw Error('계단과 다리 재료를 확인하세요.')
 if(form.flat)return flatPlan(strokes,land,width,s,form)
 const decor=form.decor||bareDecor
 const kind=form.line||'free',spot=(x,z)=>x>=0&&z>=0&&x<128&&z<128?land[x+z*128]:null
 if(kind!=='free')s.curve='corners'
 const look={edge:form.edge||'even',calm:(x,z)=>{
  const t=spot(x,z)
  return !t||t.kind!=='land'||[[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2]].some(([a,b])=>{const n=spot(x+a,z+b);return !n||n.kind==='water'||n.y!==t.y})
 }}
 const raws=[],parts=[],shaped=[],bad=[],cells=[],under=new Map(),checks=[],tops=new Map(),line=[]
 const failed=why=>({ok:false,why,bad,line})
 for(const stroke of strokes){
  if(!stroke.length)continue
  let points=stroke
  try{points=shapeLine(stroke,kind,land,width)}catch(e){line.push(...drawRoad(stroke,width,s).line);return failed(e.message)}
  if(points.length>1)shaped.push(points)
  const raw=drawRoad(points,width,decor.lamp==='keep'?s:{...s,light:'none'},look)
  line.push(...raw.line)
  if(line.length>2048)return failed('길을 나눠 그려 주세요.')
  if(raw.line.length<2)return failed('두 번째 지점을 누르거나 드래그해서 이어 주세요.')
  raws.push(raw)
 }
 // 이어 그린 획이 만나는 곳은 높은 쪽에 맞춰 다시 놓는다. 높이가 다르다고 막지 않는다.
 const least=new Map()
 for(let round=0;;round++){
  let off=null
  parts.length=0;tops.clear()
  for(const raw of raws){
   const r=fitRoad(raw,land,s,lift,least)
   if(!r.ok){bad.push(...(r.misses||[]));return failed(r.why||'장식 포함 128칸 안쪽으로 그려 주세요.')}
   for(const [k,c] of raw.footprint)if(c.d<width/2){
    const y=r.profile[c.i].y,was=tops.get(k)
    if(was!==undefined&&was!==y){off=[c.x,c.z];least.set(k,Math.max(was,y,least.get(k)??-Infinity))}
    tops.set(k,Math.max(y,was??-Infinity))
   }
   parts.push(r)
  }
  if(!off)break
  if(round>=24){bad.push(off);return failed('이어 그린 길의 높이를 맞추지 못했어요. 마지막 획을 취소하고 다시 이어 주세요.')}
 }
 if(!parts.length)return failed('지형을 누른 채 펜으로 그려 주세요.')
 // 교차로의 잔디와 가로등은 제외하고 포장면을 우선한다.
 for(const part of parts){
  const columns=new Map()
  for(const c of part.cells){
   const k=key(c[0],c[2]),core=part.footprint.get(k)?.d<width/2
   if(tops.has(k)&&!core)continue
   if(!columns.has(k))columns.set(k,[])
   columns.get(k).push([c[0],c[1]+part.baseY,...c.slice(2)])
  }
  for(const [k,col] of columns)if(!under.has(k))under.set(k,col)
  checks.push(...part.checks)
 }
 const core=new Map()
 for(const part of parts)for(const [k,c] of part.footprint)if(c.d<width/2)core.set(k,{y:tops.get(k),wet:!!part.profile[c.i].wet})
 const more=decorate({columns:under,core,paths:parts.map(p=>p.profile),land,decor,design:s})
 checks.push(...more.checks)
 let x=Infinity,z=Infinity,baseY=Infinity,x1=-Infinity,z1=-Infinity,y1=-Infinity
 for(const col of under.values())for(const c of col){
  x=Math.min(x,c[0]);z=Math.min(z,c[2]);baseY=Math.min(baseY,c[1])
  x1=Math.max(x1,c[0]);z1=Math.max(z1,c[2]);y1=Math.max(y1,c[1]);cells.push(c)
 }
 const w=x1-x+1,h=z1-z+1
 if(w>128||h>128||y1-baseY>=128||cells.length>65000)return failed('범위가 큽니다. 128칸씩 나눠 그려 주세요.')
 const ground=[...tops.values()].reduce((m,y)=>Math.max(m,y),baseY)-baseY+1 // 길바닥까지는 땅에 묻힌다.
 if(ground>40)return failed('높이차가 40칸을 넘어요. 나눠 그려 주세요.')
 for(const c of cells)c[1]-=baseY
 return {ok:true,ground,baseY,x,z,w,h,cells,checks,line,samples:parts.at(-1).samples,points:shaped.at(-1),parts,lamps:parts.reduce((n,r)=>n+r.lamps,more.lamps),gates:more.gates,benches:more.benches,bridges:parts.reduce((n,r)=>n+r.spans.length,0),steps:cells.filter(c=>c[3].endsWith('_stairs')).length-more.seats}
}
// 걸어 보기. 획마다 중심선을 따라가며 봇 눈높이의 자리를 준다.
export function walkway(plan){
 return plan?.ok?plan.parts.map(r=>r.profile.map(p=>[p.x,p.y+1,p.z])).filter(p=>p.length>1).sort((a,b)=>b.length-a.length)[0]||[]:[]
}
// WebGL 지형과 같은 좌표·블록 표기를 사용한다. 실제 블록을 건드리지 않는다.
export function penMesh(plan,land,ox,oz){
 const cells=[]
 if(plan?.ok){
  for(const [x,y,z,name,state] of plan.cells){
   let n=picture[name]||name
   if(name.endsWith('_stairs'))n+='#'+({right:0,left:1,front:2,back:3}[state.split('+')[0]]??0)
   cells.push([x,y+plan.baseY,z,n])
  }
 }else if(plan){
  for(const [x,z] of plan.line||[]){
   if(x<0||z<0||x>=128||z>=128)continue
   const t=land[x+z*128]
   if(t)cells.push([x,t.y+1,z,'yellow_concrete'])
  }
  for(const [x,z] of plan.bad||[]){
   if(x<0||z<0||x>=128||z>=128)continue
   const t=land[x+z*128]
   if(t)cells.push([x,t.y+1,z,'red_concrete'])
  }
 }
 if(!cells.length)return null
 const o=[Infinity,Infinity,Infinity],s=[-Infinity,-Infinity,-Infinity],p=['air'],index=new Map()
 for(const c of cells)for(let i=0;i<3;i++){o[i]=Math.min(o[i],c[i]);s[i]=Math.max(s[i],c[i])}
 for(let i=0;i<3;i++)s[i]-=o[i]-1
 const v=new Uint8Array(s[0]*s[1]*s[2])
 for(const [x,y,z,n] of cells){
  if(!index.has(n))index.set(n,p.push(n)-1)
  v[x-o[0]+(z-o[2])*s[0]+(y-o[1])*s[0]*s[2]]=index.get(n)
 }
 // 땅과 같은 면이라 겹쳐 깜빡이지 않게 살짝 띄워 보여 준다.
 return {o:[ox+o[0],o[1]+(plan?.ground?.04:0),oz+o[2]],s,p,v}
}
// 부술 것을 쉬운 말로 묶어 센다.
export function blockers(list){
 const n=new Map();for(const b of list){const k=/leaves/.test(b||'')?'나뭇잎':/_(log|wood|stem)$/.test(b||'')?'나무 기둥':/fence|wall/.test(b||'')?'울타리나 담':/planks|stairs|slab|brick|cobble|concrete|glass/.test(b||'')?'건축 블록':'다른 블록';n.set(k,(n.get(k)||0)+1)}
 return [...n].sort((a,b)=>b[1]-a[1]).map(([k,c])=>k+' '+c+'칸').join(', ')
}
// 그은 선 하나로 놓을 수 있는 길을 모두 찾는다. 막혔다고 끝내지 않고 고를 수 있게 한다.
// bend는 나무와 건물을 비켜 지형을 따라가고, drawn은 그린 자리 그대로 가며 걸리는 것은 부순다.
export function waysFor({strokes,land,open,width,lift,plan,want='free'}){
 const out=[],run=(l,w,line)=>{try{const p=plan(strokes,l,w,lift,line);return p?.ok?p:null}catch{return null}}
 const count=p=>{const seen=new Set();return p.checks.filter(([x,z])=>{const k=key(x,z);return !seen.has(k)&&seen.add(k)&&open[x+z*128]?.felled}).map(([x,z])=>open[x+z*128].felled)}
 const put=(id,name,why,p,o)=>out.push({id,name,why:[why,o.width!==width&&'폭 '+width+'→'+o.width+'칸',p.flat?p.wet&&'물 '+p.wet+'칸은 비움':[p.steps&&'계단 '+p.steps+'개',p.bridges&&'다리 '+p.bridges+'곳'].filter(Boolean).join(', ')].filter(Boolean).join(' · '),plan:p,...o})
 const thinner=[...new Set([width,Math.max(1,width-2),Math.min(width,3),1])]
 // 그린 그대로. 상자처럼 부수면 안 되는 것이 있으면 그것만 비켜 간다.
 const name=want==='free'?'그린 그대로':lines[want]
 let p=run(land,width,want)
 if(p)put('drawn',name,'막힌 곳 없음',p,{line:want,width,smash:''})
 else if(p=run(open,width,want)){const say=blockers(count(p))||'걸리는 블록';put('drawn',name+', 부수고',say+' 부숨',p,{line:want,width,smash:say})}
 else for(const w of thinner)if(p=run(open,w,'terrain')){const list=count(p);if(list.length)put('drawn','부수면서 가기',blockers(list)+' 부숨 · 상자나 못 본 곳은 비켜 감',p,{line:'terrain',width:w,smash:blockers(list)});break}
 for(const w of thinner)if(p=run(land,w,'terrain')){put('bend','지형에 맞춰','나무와 건물을 비켜 감',p,{line:'terrain',width:w,smash:''});break}
 const drawn=out.find(w=>w.id==='drawn'),bend=out.find(w=>w.id==='bend')
 // 그린 대로 가도 괜찮으면 그대로 두고, 막히거나 많이 가파르면 다듬은 길을 먼저 보여 준다.
 const best=!drawn?bend:!bend||bend.width<drawn.width&&!drawn.smash?drawn:drawn.smash||drawn.plan.steps>bend.plan.steps+width||drawn.plan.bridges>bend.plan.bridges?bend:drawn
 if(best)best.best=true
 return out.sort((a,b)=>(a.id==='bend'?0:1)-(b.id==='bend'?0:1))
}
export function startPen({scene,land,x,z,active,save,preview,exit,caption='',onlineAI=true,roomy=()=>true}){
 if(!canDrawRoad()||scene.penSession)return
 const seenLand=land,open=cleared(land);let ways=[],way=null,wanted=null,want='free' // way는 지금 놓는 방법, wanted는 사람이 고른 것
 const canvas=scene.canvas,ox=x-64,oz=z-64,ui=document.createElement('section'),dot=document.createElement('i')
 ui.id='road-pen';ui.setAttribute('aria-label','길 펜');dot.id='pen-dot';dot.hidden=true
 ui.innerHTML=`<div class="title">✎ 길 펜 <button id="done">닫기 ×</button></div>
 <div class="line"><button id="pen" aria-pressed="true">그리기</button><button id="viewMode" aria-pressed="false">시점</button></div>
 <div class="line"><button id="undo">한 획 취소</button><button id="clear">비우기</button></div>
 <div class="line" role="group" aria-label="만드는 방식"><button id="flat" aria-pressed="true">바닥 무늬만</button><button id="solid" aria-pressed="false">등·꽃까지</button></div>
 <div role="status" class="readout"></div>
 <section id="ways" hidden aria-label="놓는 방법"><strong>어느 길로 놓을까요?</strong><div role="group" aria-label="놓는 방법 고르기"></div></section>
 <section id="advice" hidden aria-label="길 고르기"><div id="road-tabs" role="tablist" aria-label="길 종류"></div><small id="scene"></small><div id="cards"></div></section>
 <section id="look" hidden aria-label="미리 보기"><canvas id="cutaway" width="480" height="84" aria-label="시작부터 끝까지 땅과 길의 높이"></canvas>
 <div class="line"><button id="before" aria-pressed="false">길 숨기기</button><button id="stroll" aria-pressed="false">걸어 보기</button></div>
 <details><summary>필요한 재료</summary><ul id="stuff"></ul></details></section>
 <div class="controls"><label>두께<input id="size" type="range" min="1" max="15" value="3"><output id="w"></output></label>
 <label>높이<input id="lift" type="range" min="0" max="8" value="0"><output id="y"></output></label>
 <label class="material">바닥 재료<select id="mat"><option value="">자동 무늬</option></select></label>
 <label class="material">선 모양<select id="shape"></select></label><label class="material">가장자리<select id="edge"></select></label>
 <details><summary>길가 꾸밈 바꾸기</summary><div class="controls" id="extras"></div></details></div>
 <details id="askAI"><summary>GPT · Claude에게 추천 받기</summary><input type="text" maxlength="180" placeholder="예) 벚꽃길, 참나무 다리" aria-label="추천 요청">
 <div class="line"><select id="model" aria-label="디자인 AI"><option>GPT</option><option>Claude</option></select><button id="decorate">3개 추천</button></div></details>
 <div class="line finish"><button id="savePlan">도면 저장</button><button class="primary" id="sendPlan">봇 미리 보기</button></div>`
 const $=id=>ui.querySelector('#'+id),status=ui.querySelector('.readout')
 for(const k of materialNames)$('mat').add(new Option(blocks[k][0],k))
 for(const [id,o] of [['shape',lines],['edge',edges]])for(const [k,n] of Object.entries(o))$(id).add(new Option(n,k))
 for(const [k,label] of Object.entries({lamp:'가로등',side:'울타리·생울타리',gate:'문·아치',bench:'벤치',prop:'소품'})){
  const row=document.createElement('label'),pick=document.createElement('select')
  row.className='material';pick.id='deco-'+k;row.append(label,pick)
  for(const [v,n] of Object.entries(decors[k]))pick.add(new Option(n,v))
  $('extras').append(row)
 }
 for(const [k,n] of [['pick','추천'],...groups.map(g=>[g,g])]){
  const b=document.createElement('button');b.textContent=n;b.dataset.tab=k;b.setAttribute('role','tab');b.setAttribute('aria-selected',String(k==='pick'));$('road-tabs').append(b)
  b.onclick=()=>{tab=k;peek=null;paint();fillTab();showCards()}
 }
 $('sendPlan').hidden=!preview;$('askAI').hidden=!onlineAI
 const ac=new AbortController(),{signal}=ac
 let drawing=true,strokes=[],id=null,plan=null,frame=0,design=palette,busy=false,closed=false
 let cards=[],chosen=null,peek=null,hidden=false,advising=0,seen=null,tour=null,sceneText='',aiCards=null,tab='pick',shelf=[],shelfKey=''
 const extras=Object.keys(decors),decorNow=()=>Object.fromEntries(extras.map(k=>[k,$('deco-'+k).value]))
 let flat=true // 처음에는 바닥에 붙는 무늬만 깐다.
 const form=()=>({line:$('shape').value,edge:$('edge').value,decor:decorNow(),flat})
 // 추천과 카드도 지금 고른 방식으로 그린다.
 const planner=(a,b,c,d,e,f,g)=>penPlan(a,b,c,d,e,f,{...g,flat})
 function lay(on){
  flat=on;$('solid').setAttribute('aria-pressed',String(!on));$('flat').setAttribute('aria-pressed',String(on));$('lift').closest('label').hidden=on;$('extras').closest('details').hidden=on
 }
 function say(text,warn=false){status.textContent=text;status.classList.toggle('warn',warn)}
 function mode(pen){
  drawing=pen;dot.hidden=true
  canvas.classList.toggle('pen-on',pen)
  $('pen').setAttribute('aria-pressed',String(pen));$('viewMode').setAttribute('aria-pressed',String(!pen))
 }
 function refresh(){
  cancelAnimationFrame(frame);frame=0
  const lift=+$('lift').value,held=id!==null
  if(held)ways=[]
  else resolve()
  const width=way&&!held?way.width:+$('size').value,smash=held?'':way?.smash||''
  $('w').value=width+'칸';$('y').value=lift?'+'+lift+'칸':'지표'
  try{
   // 긋는 동안에는 손을 따라가고, 떼면 고른 선 모양으로 다듬는다.
   // 막힌 데를 지나도 긋는 동안에는 막지 않고, 떼면 놓을 수 있는 길로 바꿔 고르게 한다.
   plan=!strokes.length?null:!held&&way?way.plan:penPlan(strokes,held?open:seenLand,width,lift,$('mat').value,design,{...form(),line:'free'})
   if(plan&&smash)plan.smash=true
   paint()
   if(held)say('손을 떼면 지형에 맞춰 다듬어서 보여 드려요.')
   else if(plan?.ok){
    const others=held||!preview||roomy()?0:crowded(plan,land)
    say(plan.flat?'바닥만 '+plan.cells.length.toLocaleString('ko-KR')+'칸 · 땅과 같은 높이로 깔아요'+(plan.wet?' · 물 '+plan.wet+'칸은 비워 둠':'')+(smash?' · 부수고 지을 곳: '+smash:''):plan.line.length+'칸 · '+plan.cells.length.toLocaleString('ko-KR')+'블록 · 계단 '+plan.steps+'개 · 다리 '+plan.bridges+'곳 · 가로등 '+plan.lamps+'개'+(plan.gates?' · 아치 '+plan.gates+'개':'')+(plan.benches?' · 벤치 '+plan.benches+'개':'')+(smash?' · 부수고 지을 곳: '+smash:'')+(others?'. 길 둘레의 네모 안에 다른 블록이 '+others.toLocaleString('ko-KR')+'칸 있어요. 이 봇은 옛날 판이라 거절할 수 있어요. 새 판을 깔면 언덕과 나무 사이에도 그대로 지어요.':''),!!others)
   }
   else say(plan?.why||(caption?caption+' · ':'')+'지형 위를 드래그하세요. 선을 그으면 '+styles.length+'가지 길 스타일을 골라 볼 수 있어요.',!!plan?.bad?.length)
  }catch(e){plan=null;scene.setPenLand(null);say(e.message,true)}
  for(const name of ['savePlan','sendPlan'])$(name).disabled=busy||!plan?.ok||held
  $('decorate').disabled=busy||held||!usable()
  $('undo').disabled=$('clear').disabled=busy||!strokes.length
  showWays()
  $('look').hidden=held||!plan?.ok
  if(!$('look').hidden){
   const p=plan.parts.reduce((a,b)=>b.profile.length>a.profile.length?b:a)
   profileView($('cutaway'),{ok:true,profile:p.profile})
   $('stuff').replaceChildren(...materials(plan.cells).map(m=>{const li=document.createElement('li'),b=document.createElement('b');li.textContent=m.name;b.textContent=m.text;li.append(b);return li}))
  }
  if(!plan?.ok)stopTour()
  if(!held)advise()
 }
 // 그은 선으로 놓을 수 있는 길을 찾고, 사람이 고른 것이나 가장 나은 것을 놓는다.
 function resolve(){
  const real=strokes.some(s=>s.length>1)
  ways=real?waysFor({strokes,land:seenLand,open,width:+$('size').value,lift:+$('lift').value,want,plan:(s,l,w,h,line)=>penPlan(s,l,w,h,$('mat').value,design,{...form(),line})}):[]
  way=ways.find(w=>w.id===wanted)||ways.find(w=>w.best)||ways[0]||null
  land=way?.smash?open:seenLand
  $('shape').value=way?.line||want
 }
 function showWays(){
  $('ways').hidden=!ways.length
  $('ways').lastElementChild.replaceChildren(...ways.map(w=>{
   const b=document.createElement('button'),name=document.createElement('strong'),why=document.createElement('small')
   b.dataset.way=w.id;b.className='way'+(w.smash?' break':'');b.disabled=busy;b.setAttribute('aria-pressed',String(w===way))
   name.textContent=w.name+(w.best?' · 추천':'');why.textContent=w.why;b.append(name,why)
   const look=on=>{if(busy||id!==null)return;const next=on?w.plan:null;if(peek!==next){peek=next;paint()}}
   b.onpointerenter=()=>look(true);b.onpointerleave=()=>look(false);b.onfocus=()=>{if(b.matches(':focus-visible'))look(true)};b.onblur=()=>look(false)
   b.onclick=()=>{if(busy)return;peek=null;stopTour();wanted=w.id;refresh();$('ways').querySelector('[data-way='+w.id+']')?.focus()}
   return b
  }))
 }
 const stamp=()=>JSON.stringify([strokes,$('size').value,$('lift').value,way?.id,way?.line,way?.smash,flat])
 // 고른 길이 정해졌으면 스타일 카드도 그 길 위에서만 보여 준다.
 const keep=()=>way&&(wanted||way.smash||way.id==='bend')?way.line:undefined
 // 그린 선이 막혔어도 비켜 가는 추천이 있으면 그 길로 AI에 물을 수 있다.
 const usable=()=>plan?.ok?plan:cards[0]?.plan
 // 추천 위에 올려 둔 동안은 그 길을, 아니면 지금 길을 보여 준다.
 function paint(){scene.setPenLand(hidden&&!peek?null:penMesh(peek||plan,land,ox,oz))}
 // 선, 폭, 높이가 바뀌면 다시 추천한다. 재료만 바꾼 때는 그대로 둔다.
 function advise(){
  const now=stamp()
  if(now===seen)return
  if(chosen&&chosen.stamp!==JSON.stringify(strokes))chosen=null
  seen=now;aiCards=null;clearTimeout(advising);peek=null
  if(!strokes.some(s=>s.length>1)){cards=[];shelf=[];return showCards()}
  advising=setTimeout(()=>{
   if(closed||id!==null)return
   const r=recommend({strokes,land,width:chosen?chosen.was.size:+$('size').value,lift:+$('lift').value,plan:planner,keep:keep()})
   cards=r.cards;sceneText=describe(r.around);fillTab();showCards()
  },chosen?0:180)
 }
 const shown=()=>tab==='pick'?aiCards||cards:shelf
 // 고른 묶음의 스타일만 그 자리에서 계산한다.
 function fillTab(){
  if(tab==='pick')return
  const now=tab+seen
  if(now===shelfKey)return
  shelfKey=now;shelf=gallery({strokes,land,width:chosen?+chosen.was.size:+$('size').value,lift:+$('lift').value,plan:planner,keep:keep(),group:tab})
 }
 function showCards(){
  const list=shown()
  $('decorate').disabled=busy||id!==null||!usable()
  $('advice').hidden=!strokes.some(s=>s.length>1)
  $('scene').textContent=tab!=='pick'?list.length?'':'이 자리에는 놓을 수 없어요. 선을 옮겨 보세요.':(aiCards?'AI 추천 · ':'')+sceneText
  for(const b of $('road-tabs').children)b.setAttribute('aria-selected',String(b.dataset.tab===tab))
  $('cards').replaceChildren(...list.map(c=>{
   const b=document.createElement('button'),art=document.createElement('canvas'),t=document.createElement('span'),name=document.createElement('strong'),why=document.createElement('small')
   art.width=art.height=320;art.setAttribute('aria-hidden','true');b.className='card';b.setAttribute('aria-pressed',String(chosen?.id===c.id))
   name.textContent=c.name;why.textContent=c.why;t.append(name,why);b.append(art,t)
   try{drawScene(art,c.plan,land,blocks,2)}catch{art.hidden=true}
   const look=on=>{if(busy||id!==null)return;const next=on?c.plan:null;if(peek!==next){peek=next;paint()}}
   b.onpointerenter=()=>look(true);b.onpointerleave=()=>look(false);b.onfocus=()=>{if(b.matches(':focus-visible'))look(true)};b.onblur=()=>look(false)
   b.onclick=()=>{peek=null;stopTour();chosen?.id===c.id?putBack():apply(c)}
   return b
  }))
 }
 const controls=['size','mat','shape','edge',...extras.map(k=>'deco-'+k)]
 function apply(c){
  const was=chosen?.was||{design,want,wanted,...Object.fromEntries(controls.map(k=>[k,$(k).value]))}
  chosen={id:c.id,was,stamp:JSON.stringify(strokes)};design=c.design
  $('size').value=c.width;$('mat').value='';if(!keep()){if(c.line==='terrain')wanted='bend';else want=c.line}
  $('edge').value=c.edge
  for(const k of extras)$('deco-'+k).value=(c.decor||bareDecor)[k]
  settle()
 }
 function putBack(){
  const {was}=chosen;chosen=null;({design,want,wanted}=was)
  for(const k of controls)$(k).value=was[k]
  settle()
 }
 // 추천을 고르거나 되돌릴 때는 카드 목록을 그대로 둔다.
 function settle(){
  hidden=false;$('before').setAttribute('aria-pressed','false')
  const same=shelfKey===tab+seen
  resolve();seen=stamp();if(same)shelfKey=tab+seen
  refresh()
  for(const [i,b] of [...$('cards').children].entries())b.setAttribute('aria-pressed',String(!!chosen&&shown()[i]?.id===chosen.id))
 }
 // 걸어 보기. 화면의 시점만 움직이고 봇은 움직이지 않는다.
 function stopTour(){
  if(!tour)return
  cancelAnimationFrame(tour.frame);const {mode:was,mapAt,goal}=tour;tour=null
  if(scene.mode!==was)scene.show(was)
  scene.mapAt=mapAt;Object.assign(scene.goal,goal)
  const d=scene.cam.yaw-goal.yaw;scene.cam.yaw=goal.yaw+Math.atan2(Math.sin(d),Math.cos(d));scene.wake(900)
  $('stroll').setAttribute('aria-pressed','false');$('stroll').textContent='걸어 보기'
 }
 function stroll(){
  if(tour)return stopTour()
  const path=walkway(plan)
  if(path.length<2)return
  tour={mode:scene.mode,mapAt:scene.mapAt,goal:{...scene.goal},frame:0}
  if(scene.mode!=='top')scene.show('top')
  $('stroll').setAttribute('aria-pressed','true');$('stroll').textContent='그만 걷기'
  let start=null,yaw=scene.goal.yaw
  const speed=Math.max(6,path.length/14),spot=f=>{const i=Math.min(path.length-2,Math.floor(f)),k=Math.min(1,f-i);return path[i].map((v,j)=>v+(path[i+1][j]-v)*k)}
  const step=now=>{
   if(!tour||closed)return
   start??=now
   const f=(now-start)/1000*speed
   if(f>=path.length-1+speed)return stopTour()
   const e=Math.min(f,path.length-1),[x,y,z]=spot(e),a=spot(Math.max(0,e-4)),b=spot(Math.min(path.length-1,e+7)),dx=b[0]-a[0],dz=b[2]-a[2]
   if(dx||dz){const to=Math.atan2(-dx,-dz);yaw+=Math.atan2(Math.sin(to-yaw),Math.cos(to-yaw))*.08}
   scene.mapAt=[ox+x+.5,y,oz+z+.5];Object.assign(scene.goal,{yaw,pitch:.5,dist:15});scene.wake(300)
   tour.frame=requestAnimationFrame(step)
  }
  tour.frame=requestAnimationFrame(step)
 }
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(refresh)}
 function sample(e){
  const hit=scene.penPoint(e.clientX,e.clientY)
  if(!hit)return
  const a=hit[0]-ox,b=hit[2]-oz
  if(a<0||b<0||a>=128||b>=128||!land[a+b*128])return
  const line=strokes.at(-1),prev=line.at(-1)
  if(prev&&a===prev[0]&&b===prev[1])return
  if(line.length>=512){say('한 획은 512점까지 그릴 수 있어요.',true);return}
  line.push([a,b]);schedule()
 }
 function end(cancel=false){
  if(id===null)return
  const old=id;id=null
  if(canvas.hasPointerCapture(old))canvas.releasePointerCapture(old)
  if(cancel||!strokes.at(-1)?.length)strokes.pop()
  else if(strokes.length>1&&strokes.at(-1).length===1&&strokes.at(-2).length===1){
   const p=strokes.pop();strokes.at(-1).push(...p)
  }
  refresh()
 }
 function pointer(e){
  if(!drawing)return
  if(id===null&&(e.button>0||e.type==='pointercancel'||e.type==='lostpointercapture'))return
  if(id===null&&e.type==='pointermove'&&e.buttons){dot.hidden=true;return}
  e.stopImmediatePropagation()
  if(e.cancelable)e.preventDefault()
  if(busy){dot.hidden=true;return}
  if(e.type==='pointerleave'){dot.hidden=true;return}
  if(e.type==='pointerdown'){
   if(id!==null||e.button!==0||!active())return
   if(strokes.length>=48)return say('48획까지 그릴 수 있습니다. 도면을 저장해 주세요.',true)
   stopTour();peek=null;hidden=false;$('before').setAttribute('aria-pressed','false');$('before').textContent='길 숨기기'
   id=e.pointerId;canvas.setPointerCapture(id);strokes.push([]);sample(e)
  }else if(e.type==='pointermove'){
   dot.hidden=e.pointerType==='touch';dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px'
   if(id===e.pointerId)sample(e)
  }else if(id===e.pointerId){
   if(e.type==='pointerup')sample(e)
   end(e.type!=='pointerup')
  }
 }
 function close(){
  if(closed)return
  stopTour();clearTimeout(advising)
  closed=true;ac.abort();clearInterval(timer);cancelAnimationFrame(frame)
  if(id!==null&&canvas.hasPointerCapture(id))canvas.releasePointerCapture(id)
  scene.cancelGesture();scene.setPenLand(null);scene.penSession=null
  canvas.classList.remove('pen-on');canvas.style.cursor=''
  document.body.classList.remove('road-edit');ui.remove();dot.remove();exit?.()
 }
 const timer=setInterval(()=>{if(!active())close()},500)
 scene.cancelGesture();scene.penSession={close};document.body.classList.add('road-edit')
 document.body.append(ui,dot)
 for(const type of ['pointerdown','pointermove','pointerleave','pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,pointer,{capture:true,signal})
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();close()}
  if(id===null&&e.key==='z'&&e.ctrlKey&&!e.target.closest('input,textarea')&&!busy){e.preventDefault();$('undo').click()}
  e.stopImmediatePropagation()
 },{capture:true,signal})
 $('done').onclick=close;$('pen').onclick=()=>mode(true);$('viewMode').onclick=()=>mode(false)
 $('undo').onclick=()=>{strokes.pop();refresh()};$('clear').onclick=()=>{strokes=[];wanted=null;want='free';refresh()}
 for(const name of ['lift',...controls])$(name).oninput=()=>{
  // 손으로 바꾸면 추천에서 벗어난 것이다. 고른 재료와 무늬는 남긴다.
  if(name==='shape'){const v=$('shape').value;if(v==='terrain')wanted='bend';else{want=v;wanted='drawn'}}
  if(chosen&&name!=='lift'){chosen=null;for(const b of $('cards').children)b.setAttribute('aria-pressed','false')}
  schedule()
 }
 for(const [k,on] of [['solid',false],['flat',true]])$(k).onclick=()=>{if(busy||flat===on)return;peek=null;stopTour();lay(on);refresh()}
 $('before').onclick=()=>{hidden=!hidden;$('before').setAttribute('aria-pressed',String(hidden));$('before').textContent=hidden?'길 보이기':'길 숨기기';paint()}
 $('stroll').onclick=stroll
 async function work(msg,fn,ready=()=>plan?.ok){
  if(busy||closed||id!==null||!active())return
  stopTour();peek=null;refresh();if(!ready())return
  busy=true;for(const node of ui.querySelectorAll('button:not(#done),input,select'))node.disabled=true
  say(msg)
  let result,err
  try{result=await fn()}catch(e){err=e.message}
  if(!closed){
   busy=false
   for(const node of ui.querySelectorAll('button,input,select'))node.disabled=false
   refresh();showCards();if(err||result)say(err||result,!!err)
  }
 }
 const make=()=>blueprint(plan,'road-'+crypto.randomUUID(),'길 펜 · '+(way?.width||$('size').value)+'칸 폭 · '+plan.line.length+'칸')
 $('decorate').onclick=()=>work('연결 창에서 디자인 요청을 눌러 주세요.',async()=>{
  const from=usable(),points=from?.points,a=recommend({strokes,land,width:+$('size').value,lift:+$('lift').value,plan:planner}).around
  if(!points||!a)return
  const selected=$('model').value
  const next=await ai(selected,{width:+$('size').value,line:points.map(([a,b])=>[a-points[0][0],b-points[0][1]]),terrain:from.samples,around:a,style:ui.querySelector('input[type=text]').value},signal)
  if(signal.aborted)return
  // 예전 연결 프로그램은 설계 한 개만 준다.
  const list=validPicks(next)?next.picks:valid(next,true)?[{name:selected+' 추천',why:'',line:$('shape').value,edge:$('edge').value,width:+$('size').value,design:next,decor:bareDecor}]:null
  if(!list)throw Error('AI 설계 형식을 확인하세요.')
  const fit=[]
  for(const [i,p] of list.entries())for(const line of new Set([p.line,'terrain'])){
   let r=null;try{r=penPlan(strokes,land,p.width,+$('lift').value,'',p.design,{line,edge:p.edge,decor:p.decor||bareDecor,flat})}catch{}
   if(r?.ok){fit.push({id:'ai'+i,name:p.name.trim().slice(0,16),why:p.why.trim().slice(0,70),design:p.design,decor:p.decor||bareDecor,line,edge:p.edge,width:p.width,plan:r});break}
  }
  if(!fit.length)throw Error(selected+' 추천이 이 지형에 놓이지 않아요. 다시 받아 보세요.')
  if(chosen)chosen=null
  tab='pick';aiCards=fit;return selected+' 추천 '+fit.length+'개를 받았어요. 올려 보고 골라 주세요.'
 },usable)
 $('savePlan').onclick=()=>work('저장 중',async()=>{
  const p=make()
  if(save){await save(p);return '이 브라우저의 내 도면에 저장했어요.'}
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify({type:'ppada-shop',plans:[{...p,cells:p.cells.map(c=>c.slice(0,5))}]})],{type:'application/json'}))
  a.download=p.title+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
  return '도면 파일을 만들었어요.'
 })
 $('sendPlan').onclick=()=>work('선택한 봇에 미리 보기만 요청 중',async()=>{
  scene.setPenLand(null);await preview(make(),plan,signal);close()
 })
 lay(true);mode(true);refresh()
}

// PC의 읽기 전용 기록에서도 동일한 WebGL 조작실과 펜을 쓴다.
// 기록에 남은 겉면의 재료와 높이만 재구성한다. 지하 정보는 그리지 않는다.
export function recordedSurface(land,center){
 const lo=center-39,h=96,v=new Uint16Array(128*128*h),p=['air','grass_block','water','cobblestone','dirt']
 for(let i=0;i<land.length;i++){
  const t=land[i],top=t?.y-lo
  if(!t||top<0||top>=h)continue
  const fallback=t.kind==='water'?2:t.kind==='blocked'?3:1
  let id=t.block?p.indexOf(t.block):fallback
  if(id<0)id=p.push(t.block)-1
  v[i+top*16384]=id
  let floor=top-1
  for(const j of [i-1,i+1,i-128,i+128])floor=Math.min(floor,land[j]?land[j].y-lo:top-4)
  for(let y=Math.max(0,floor);y<top;y++)v[i+y*16384]=t.kind==='water'?2:4
 }
 return {o:[0,lo,0],s:[128,h,128],p,v}
}
