import {blocks,drawRoad,example,blueprint,valid} from './road.mjs?v=terrain1'
import {fitRoad,validStructure,structures} from './road-terrain.mjs?v=pen1'
import {ai,canDrawRoad} from './road-editor.mjs?v=pen2'
const materialNames=Object.keys(blocks).slice(0,18)
const stairs={spruce_planks:'spruce_stairs',oak_planks:'oak_stairs',cherry_planks:'cherry_stairs',quartz_block:'quartz_stairs',sandstone:'sandstone_stairs',smooth_sandstone:'sandstone_stairs',deepslate_tiles:'deepslate_tile_stairs'}
const palette={...example,curve:'corners',stair:'stone_brick_stairs',deck:'spruce_planks',rail:'spruce_fence',foundation:'cobblestone',clearance:1,arch:0,landing:1}
const key=(x,z)=>x+','+z
// 매 획을 따로 계산해 펜을 뗀 자리를 가로질러 길이 생기지 않는다.
export function penPlan(strokes,land,width,lift,material,design=palette){
 if(!Number.isInteger(lift)||lift<0||lift>8)throw Error('높이는 0~8칸입니다.')
 const s={...palette,...design}
 if(material){
  if(!materialNames.includes(material))throw Error('바닥 재료를 확인하세요.')
  if(structures.deck.includes(material))s.deck=material
  Object.assign(s,{floor:material,accent:material,rim:'none',stair:stairs[material]||'stone_brick_stairs'})
 }
 if(!validStructure(s))throw Error('계단과 다리 재료를 확인하세요.')
 const parts=[],bad=[],cells=[],under=new Map(),checks=[],tops=new Map(),line=[]
 const failed=why=>({ok:false,why,bad,line})
 for(const stroke of strokes){
  if(!stroke.length)continue
  const raw=drawRoad(stroke,width,s)
  line.push(...raw.line)
  if(line.length>2048)return failed('길을 나눠 그려 주세요.')
  if(raw.line.length<2)return failed('두 번째 지점을 누르거나 드래그해서 이어 주세요.')
  const r=fitRoad(raw,land,s,lift)
  if(!r.ok){bad.push(...(r.misses||[]));return failed(r.why||'장식 포함 128칸 안쪽으로 그려 주세요.')}
  for(const [k,c] of raw.footprint)if(c.d<width/2){
   const y=r.profile[c.i].y
   if(tops.has(k)&&tops.get(k)!==y){bad.push([c.x,c.z]);return failed('교차하는 길의 높이가 다릅니다. 마지막 획을 취소하고 다시 이어 주세요.')}
   tops.set(k,y)
  }
  parts.push(r)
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
 let x=Infinity,z=Infinity,baseY=Infinity,x1=-Infinity,z1=-Infinity,y1=-Infinity
 for(const col of under.values())for(const c of col){
  x=Math.min(x,c[0]);z=Math.min(z,c[2]);baseY=Math.min(baseY,c[1])
  x1=Math.max(x1,c[0]);z1=Math.max(z1,c[2]);y1=Math.max(y1,c[1]);cells.push(c)
 }
 const w=x1-x+1,h=z1-z+1
 if(w>128||h>128||y1-baseY>=128||cells.length>65000)return failed('범위가 큽니다. 128칸씩 나눠 그려 주세요.')
 for(const c of cells)c[1]-=baseY
 return {ok:true,baseY,x,z,w,h,cells,checks,line,samples:parts.at(-1).samples,bridges:parts.reduce((n,r)=>n+r.spans.length,0),steps:cells.filter(c=>c[3].endsWith('_stairs')).length}
}
// WebGL 지형과 같은 좌표·블록 표기를 사용한다. 실제 블록을 건드리지 않는다.
export function penMesh(plan,land,ox,oz){
 const cells=[]
 if(plan?.ok){
  for(const [x,y,z,name,state] of plan.cells){
   let n=name
   if(name.endsWith('_stairs'))n+='#'+({right:0,left:1,front:2,back:3}[state.split('+')[0]]??0)
   else if(name==='bricks')n='brick_block'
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
 return {o:[ox+o[0],o[1],oz+o[2]],s,p,v}
}
export function startPen({scene,land,x,z,active,save,preview,exit,caption='',onlineAI=true}){
 if(!canDrawRoad()||scene.penSession)return
 const canvas=scene.canvas,ox=x-64,oz=z-64,ui=document.createElement('section'),dot=document.createElement('i')
 ui.id='road-pen';ui.setAttribute('aria-label','길 펜');dot.id='pen-dot';dot.hidden=true
 ui.innerHTML=`<div class="title">✎ 길 펜 <button id="done">닫기 ×</button></div>
 <div class="line"><button id="pen" aria-pressed="true">그리기</button><button id="viewMode" aria-pressed="false">시점</button></div>
 <div class="line"><button id="undo">한 획 취소</button><button id="clear">비우기</button></div>
 <div class="controls"><label>두께<input id="size" type="range" min="1" max="15" value="3"><output id="w"></output></label>
 <label>높이<input id="lift" type="range" min="0" max="8" value="0"><output id="y"></output></label>
 <label class="material">바닥 재료<select id="mat"><option value="">자동 무늬</option></select></label></div>
 <div role="status" class="readout"></div>
 <details><summary>GPT · Claude로 꾸미기</summary><input type="text" maxlength="180" placeholder="예) 벚꽃길, 참나무 다리" aria-label="꾸미기 요청">
 <div class="line"><select id="model" aria-label="디자인 AI"><option>GPT</option><option>Claude</option></select><button id="decorate">꾸미기</button></div></details>
 <div class="line finish"><button id="savePlan">도면 저장</button><button class="primary" id="sendPlan">봇 미리 보기</button></div>`
 const $=id=>ui.querySelector('#'+id),status=ui.querySelector('.readout')
 for(const k of materialNames)$('mat').add(new Option(blocks[k][0],k))
 $('sendPlan').hidden=!preview;ui.querySelector('details').hidden=!onlineAI
 const ac=new AbortController(),{signal}=ac
 let drawing=true,strokes=[],id=null,plan=null,frame=0,design=palette,busy=false,closed=false
 function say(text,warn=false){status.textContent=text;status.classList.toggle('warn',warn)}
 function mode(pen){
  drawing=pen;dot.hidden=true
  canvas.classList.toggle('pen-on',pen)
  $('pen').setAttribute('aria-pressed',String(pen));$('viewMode').setAttribute('aria-pressed',String(!pen))
 }
 function refresh(){
  cancelAnimationFrame(frame);frame=0
  const width=+$('size').value,lift=+$('lift').value
  $('w').value=width+'칸';$('y').value=lift?'+'+lift+'칸':'지표'
  try{
   plan=strokes.length?penPlan(strokes,land,width,lift,$('mat').value,design):null
   scene.setPenLand(penMesh(plan,land,ox,oz))
   if(plan?.ok)say(plan.line.length+'칸 · '+plan.cells.length+'블록 · 계단 '+plan.steps+'개 · 다리 '+plan.bridges+'곳')
   else say(plan?.why||(caption?caption+' · ':'')+'지형 위를 드래그하세요.',!!plan?.bad?.length)
  }catch(e){plan=null;scene.setPenLand(null);say(e.message,true)}
  for(const name of ['savePlan','sendPlan','decorate'])$(name).disabled=busy||!plan?.ok||id!==null
  $('undo').disabled=$('clear').disabled=busy||!strokes.length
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
 $('undo').onclick=()=>{strokes.pop();refresh()};$('clear').onclick=()=>{strokes=[];refresh()}
 for(const name of ['size','lift','mat'])$(name).oninput=schedule
 async function work(msg,fn){
  if(busy||closed||id!==null||!active())return
  refresh();if(!plan?.ok)return
  busy=true;for(const node of ui.querySelectorAll('button:not(#done),input,select'))node.disabled=true
  say(msg)
  let result,err
  try{result=await fn()}catch(e){err=e.message}
  if(!closed){
   busy=false
   for(const node of ui.querySelectorAll('button,input,select'))node.disabled=false
   refresh();if(err||result)say(err||result,!!err)
  }
 }
 const make=()=>blueprint(plan,'road-'+crypto.randomUUID(),'길 펜 · '+$('size').value+'칸 폭 · '+plan.line.length+'칸')
 $('decorate').onclick=()=>work('연결 창에서 디자인 요청을 눌러 주세요.',async()=>{
  const points=strokes.findLast(p=>p.length>=2)
  if(!points)return
  const selected=$('model').value
  const next=await ai(selected,{width:+$('size').value,line:points.map(([a,b])=>[a-points[0][0],b-points[0][1]]),terrain:plan.samples,style:ui.querySelector('input[type=text]').value},signal)
  if(signal.aborted)return
  if(!valid(next,true))throw Error('AI 설계 형식을 확인하세요.')
  const check=penPlan(strokes,land,+$('size').value,+$('lift').value,$('mat').value,next)
  if(!check.ok)throw Error(check.why)
  design=next
  return selected+' 디자인 적용 · '+($('mat').value?'선택한 바닥 재료 유지':'자동 무늬')
 })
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
 mode(true);refresh()
}
