import {gearSlot,accepts,recipeChoices,ingredients,batches} from './inventory.mjs?v=3f74da7576'
import {Scene,twice,unpack,asksMonsters,trailOnly} from './world.mjs?v=3f74da7576'
import {portrait} from './portrait.mjs?v=3f74da7576'
import {basePack,clearBase,readItemPngs,keptPack,useArt,Pack,art,pictureKey,blockIcon,itemIcon,readPack,keepPack} from './blocks.mjs?v=3f74da7576'
import {icon} from './icons.mjs?v=3f74da7576'
import {Viewer,derive,readKey,limit,sharePanelKey,rememberPanelKey,recoverPanelKey} from './link.mjs?v=3f74da7576'
import {Demo} from './demo.mjs?v=3f74da7576'
import {leaveForGoogle,fromGoogle,backFromGoogle,emailOf,knockAll,stay,unstay,stayed,guestStay,guestLeave,guestStayed,GuestLine} from './google.mjs?v=3f74da7576'
import {BUILD,badge,rank,rankOf,bots,soon,doors,chosen,choose,called,poseCommand,housing,markOf,marked as prefixed,assignmentNote} from './doors.mjs?v=3f74da7576'
import {planBoard,workBoard,askBoard,houseBoard,houseState} from './plan.mjs?v=3f74da7576'
import {chooseItems,chooseAccess} from './selection.mjs?v=3f74da7576'
import {depotPage,crates,boxCard,crateAt,cratePop} from './depot.mjs?v=3f74da7576'
import {gateForms} from './gate.mjs?v=3f74da7576'
import {armorPoints,wearOf,magicOf} from './wear.mjs?v=3f74da7576'
import {Spectator,LOCKED,linkWord} from './spectator.mjs?v=3f74da7576'
import {recorder} from './replay.mjs?v=3f74da7576'
import {installBoxes} from './box-area.mjs?v=3f74da7576'
import {installSurvey} from './survey.mjs?v=3f74da7576'
import {startPen} from './road-pen.mjs?v=3f74da7576'
import {keepRoad,canDrawRoad} from './road-editor.mjs?v=3f74da7576'
import {convert,sound,pack} from './house.mjs?v=road1'
import {surfaces,destination,stillMatches,sameShape,cleared} from './road-terrain.mjs?v=3f74da7576'
import {installMinimap} from './minimap.mjs?v=terrain1'
import {Here} from './here.mjs?v=3f74da7576'
const $=id=>document.getElementById(id)
const h=(tag,props={},...kids)=>{ // 화면 조각 만들기. 글은 모두 글자로만 넣습니다.
  const e=document.createElement(tag)
  for(const [k,v] of Object.entries(props)){if(v===undefined||v===false||v===null)continue;if(k==='on')for(const [n,f] of Object.entries(v))e.addEventListener(n,f);else if(k in e&&k!=='list')e[k]=v;else e.setAttribute(k,v===true?'':v)}
  e.append(...kids.flat().filter(k=>k!==null&&k!==undefined&&k!==false));return e
}
// 실시간 신호마다 같은 값으로 DOM을 바꾸면 글자가 다시 배치됩니다.
function putText(el,value){const t=String(value??'');if(el.textContent!==t)el.textContent=t}
function putAttr(el,name,value){const t=String(value);if(el.getAttribute(name)!==t)el.setAttribute(name,t)}
const btn=(text,click,cls='',more={})=>h('button',{type:'button',className:cls,on:{click},...more},text)
const localPanel=document.querySelector('meta[name=panel-local]')?.content==='1',localMark=({1:/^\.\s*/,2:/^[>＞]\s*/,3:/^[!！]\s*(?=[^!！?？\s])/,4:/^[<＜]\s*(?=[^<＜\s])/,5:/^[%％]\s*(?=[^%％&＆\s])/,6:/^[&＆]\s*(?=[^%％&＆\s])/})[document.querySelector('meta[name=panel-local]')?.dataset.slot],beside=(document.querySelector('meta[name=panel-local]')?.dataset.beside||'').split(',').filter(Boolean)
const watchPage=document.querySelector('meta[name=panel-watch]')?.content==='1' // 서버별 관람실. 같은 화면에서 명령만 막습니다.
const slotId=Number(document.querySelector('meta[name=panel-local]')?.dataset.slot)||0 // 기기 안의 조작실이 몇 호 것인지. 번호를 지정하지 않은 기존 기기는 비어 있습니다.
const localSession='ppadabot.panel'
let bot=(localPanel&&bots.find(b=>b.id===slotId))||chosen();const many=bots.length>1&&!localPanel // 지금 보는 봇. 기기 안의 조작실은 그 기기의 봇만 다룹니다.
const localHash=/^#[0-9a-f]{48}$/
if(top!==self)document.body.replaceChildren('이 화면은 다른 사이트 안에서 열 수 없습니다.') // 몰래 겹쳐 놓고 누르게 하는 것을 막습니다.

let src=null,state={},live={},online=false,mode='',opened=null,tab='전체',lastEvent='',lastTalk='',logKey='',deathSeen='',picture=''
const phone=matchMedia('(max-width:860px),(max-height:480px)')

// 입체 화면 -------------------------------------------------------------------
let scene=null
try{scene=new Scene($('view'),{tags:$('tags'),onpick:picked})}catch(e){$('view').hidden=true;setTimeout(()=>toast('이 브라우저는 입체 지도를 그리지 못합니다. 명령은 그대로 쓸 수 있습니다'),500)}
function fit(){
  if(!scene)return
  const small=phone.matches,shown=!$('room').hidden
  scene.near=small?21:22;if(!scene.sized){scene.sized=true;scene.cam.dist=scene.goal.dist=scene.near}
  const foot=!shown?0:small?innerHeight-$('log').getBoundingClientRect().top:$('hud').offsetHeight*.75
  scene.insets={l:0,r:!$('sheet').hidden&&!small?$('sheet').offsetWidth:0,t:shown&&small?60:0,b:foot}
  if(shown&&scene.group){
    scene.insets.t=small?94:76
    if(!small){scene.insets.l=Math.min(innerWidth*.19,240);scene.insets.r+=Math.min(innerWidth*.14,180)}
  }
  scene.wake(500)
}
addEventListener('resize',fit);phone.addEventListener('change',()=>paint());new ResizeObserver(fit).observe($('hud'))

// 아래쪽 자원 칸 ---------------------------------------------------------------
const GOODS=[['나무','oak_log',0],['돌','cobblestone',1],['석탄','coal',1],['철','iron',2],['다이아','gem',3],['구리','copper_ore',2],['금','gold_ore',3],['레드스톤','redstone_ore',3],['청금석','lapis_ore',2],['에메랄드','emerald_ore',3]],GRADE={wooden:1,golden:1,stone:2,copper:2,iron:3,diamond:4,netherite:5},NEED=['','나무 곡괭이','돌 곡괭이','철 곡괭이']
const METAL={wooden:'나무',stone:'돌',copper:'구리',iron:'철',golden:'금',diamond:'다이아몬드',netherite:'네더라이트',leather:'가죽',chainmail:'사슬',turtle:'거북'}
// 가방을 여는 동작은 표시만 바꾸고, 이동과 제작은 기존 봇 명령으로 요청합니다.
const bag=$('inventory'),gearNames=['투구','흉갑','각반','장화','보조손']
const labels={
  oak_button:'참나무 버튼',oak_pressure_plate:'참나무 압력판',oak_wood:'참나무',stone_pressure_plate:'돌 압력판',lever:'레버',redstone_torch:'레드스톤 횃불',
  iron_nugget:'철 조각',gold_nugget:'금 조각',melon_seeds:'수박씨',red_sandstone:'붉은 사암',brick:'벽돌',bricks:'벽돌 블록',nether_bricks:'네더 벽돌',quartz_block:'석영 블록',
  pumpkin_pie:'호박 파이',jack_o_lantern:'잭 오 랜턴',snow_block:'눈 블록',clay:'점토',prismarine:'프리즈머린',glowstone:'발광석',red_dye:'빨간색 염료',yellow_dye:'노란색 염료',
  sandstone:'사암',white_wool:'하얀색 양털',pumpkin_seeds:'호박씨',pumpkin:'호박',
  elytra:'겉날개',spear:'창',trident:'삼지창',mace:'철퇴',spyglass:'망원경',firework_rocket:'폭죽 로켓',crossbow:'쇠뇌',totem_of_undying:'불사의 토템',
  sugar_cane:'사탕수수',bamboo:'대나무',wheat:'밀',wheat_seeds:'밀 씨앗',potato:'감자',baked_potato:'구운 감자',beetroot:'사탕무',beetroot_seeds:'사탕무 씨앗',
  spider_eye:'거미 눈',rotten_flesh:'썩은 살점',shears:'가위',flint_and_steel:'부싯돌과 부시',stone_bricks:'석재 벽돌',spruce_planks:'가문비나무 판자',
  birch_planks:'자작나무 판자',bowl:'그릇',bundle:'꾸러미',glass_bottle:'유리병',potion:'물약',splash_potion:'투척용 물약',honey_bottle:'꿀이 든 병',saddle:'안장',
  salmon:'생연어',cooked_salmon:'익힌 연어',cod:'생대구',cooked_cod:'익힌 대구',gold_ingot:'금 주괴',copper_ingot:'구리 주괴',raw_gold:'금 원석',raw_copper:'구리 원석',
  leather:'가죽',string:'실',bone:'뼈',bone_meal:'뼛가루',redstone:'레드스톤 가루',lapis_lazuli:'청금석',emerald:'에메랄드',quartz:'네더 석영',flint:'부싯돌',egg:'달걀',
  compass:'나침반',clock:'시계',map:'지도',book:'책',paper:'종이',ender_pearl:'엔더 진주',ender_eye:'엔더의 눈',experience_bottle:'경험치 병',shulker_shell:'셜커 껍데기',
  gunpowder:'화약',fishing_rod:'낚싯대',lava_bucket:'용암 양동이',milk_bucket:'우유 양동이',feather:'깃털',sugar:'설탕',slime_ball:'슬라임볼',porkchop:'익히지 않은 돼지고기',
  chicken:'익히지 않은 닭고기',cooked_chicken:'익힌 닭고기',mutton:'익히지 않은 양고기',cooked_mutton:'익힌 양고기',cookie:'쿠키',sweet_berries:'달콤한 열매',melon_slice:'수박 조각',
  snowball:'눈덩이',lead:'끈',name_tag:'이름표',bedrock:'기반암',ender_chest:'엔더 상자',glowstone_dust:'발광석 가루',bell:'종',clay_ball:'점토 덩이',
  golden_apple:'황금 사과',enchanted_golden_apple:'마법이 부여된 황금 사과',golden_carrot:'황금 당근',beef:'익히지 않은 소고기',
  oak_log:'참나무 원목',birch_log:'자작나무 원목',spruce_log:'가문비나무 원목',oak_planks:'참나무 판자',cobblestone:'조약돌',cobbled_deepslate:'심층암 조약돌',stone:'돌',coal:'석탄',charcoal:'목탄',raw_iron:'철 원석',iron_ingot:'철 주괴',diamond:'다이아몬드',apple:'사과',bread:'빵',dirt:'흙',grass_block:'잔디 블록',torch:'횃불',stick:'막대기',shield:'방패',sand:'모래',gravel:'자갈',crafting_table:'제작대',chest:'상자',furnace:'화로',cooked_beef:'스테이크',cooked_porkchop:'익힌 돼지고기',carrot:'당근',arrow:'화살',bow:'활',water_bucket:'물 양동이',bucket:'양동이'}
const tools={spear:'창',pickaxe:'곡괭이',axe:'도끼',sword:'검',shovel:'삽',hoe:'괭이',helmet:'투구',boots:'장화',leggings:'각반',chestplate:'흉갑'}
function itemName(name){
  name=pictureKey(name)
  const [metal,type]=name.split('_')
  return labels[name]||(METAL[metal]&&tools[type]?METAL[metal]+' '+tools[type]:name.replaceAll('_',' '))
}
function itemImage(name){
  name=pictureKey(name)
  const own=itemIcon(name,40);if(own)return own
  const [metal,type]=name.split('_')
  if(['shield','apple','golden_apple','enchanted_golden_apple','carrot','golden_carrot','beef','cooked_beef','bread','stick','torch'].includes(name))return icon(name)
  const pic=({coal:'coal',charcoal:'coal',raw_iron:'iron',iron_ingot:'iron',diamond:'gem'})[name]
    ||({pickaxe:'pick',sword:'sword',axe:'axe',chestplate:'chest',helmet:'helmet',leggings:'leggings',boots:'boots',shovel:'shovel'})[type]
  if(pic)return icon(pic,{metal})
  if(/(_log|_wood|_planks|stone|slate|_ore|_block|_leaves|sand|dirt|gravel|granite|andesite|diorite|chest|furnace|_table|wool|glass|bricks)$/.test(name))return blockIcon(name,40)
  return itemIcon('bundle',40)
}
let inspected=null,inventoryKey='',bagReady=false,liveAt=0
// 가방 만지기. 고른 칸(carry)을 다른 칸에 놓으면 봇이 똑같이 옮깁니다. 제작 칸(grid)은 재료 모양만 정하고, 결과를 누르면 봇이 만듭니다.
let carry=null,grid=[null,null,null,null],asking,dropping=null,noticeTimer
const itemAt=b=>b?.itemKey&&b.itemKey!=='null'?JSON.parse(b.itemKey):null
const gridText=()=>grid.map(g=>g?.name||'-').join(' ')
const tip=$('detail'),ghost=$('drag-icon'),notice=$('bag-notice')
function feedback(text){
  if(!bag.open)return toast(text)
  clearTimeout(noticeTimer);notice.textContent=text
  noticeTimer=setTimeout(()=>notice.textContent='',1900)
}
async function bagSay(t){
  if(!online||!state.connected||!bagReady)return feedback('가방 연결을 확인하세요')
  try{
    if(mode==='demo'){
      const report=src.inventory(t)
      const it=report.dropped||report.crafted
      if(it)feedback(itemName(it.name)+' × '+it.count+(report.dropped?' 버림':' 제작'))
    }else await src.command('>가방칸 '+t)
  }catch(e){feedback(e.message||'가방 동작을 처리하지 못했습니다')}
}
function lift(b,how='all'){
  carry?.b.classList.remove('picked')
  const item=itemAt(b)
  carry=b?.java&&item?{b,from:b.java,name:item.name,key:b.itemKey,how}:null
  if(carry)b.classList.add('picked')
  floatItem()
}
function paintGrid(){
  groups.craft.forEach((b,i)=>{
    const g=grid[i]
    if(b.gridKey===(g?.name||''))return
    b.gridKey=g?.name||'';b.replaceChildren(...(g?[itemImage(g.name)]:[]))
    b.dataset.description=g?itemName(g.name)+' · 누르면 뺍니다':'제작 칸 '+(i+1)+' · 재료를 놓으세요'
    b.setAttribute('aria-label',b.dataset.description)
  })
  const p=state.inventory?.preview,ok=grid.some(Boolean)&&p?.key===gridText()&&p.name,made=$('made'),key=ok?p.name+p.count:''
  if(made.key!==key){
    made.key=key;made.classList.toggle('ready',!!ok)
    made.replaceChildren(...(ok?[itemImage(p.name),...(p.count>1?[h('b',{className:'qty'},p.count)]:[])]:[]))
    made.dataset.description=ok?itemName(p.name)+' × '+p.count+' · 클릭해서 제작, Shift로 최대 수량 제작':'제작 결과 없음'
    made.setAttribute('aria-label',made.dataset.description)
  }
  if(inspected===made||groups.craft.includes(inspected))inspect(inspected)
}
function preview(){
  clearTimeout(asking);paintGrid()
  if(!grid.some(Boolean))return
  const key=gridText()
  const request=()=>{if(bag.open&&gridText()===key)bagSay('look '+key)}
  if(mode==='demo')request()
  else asking=setTimeout(request,150)
}
function setGrid(i,name){
  if(name){
    const have=ingredients(state.inventory).get(name)||0
    if(grid.filter((it,k)=>k!==i&&it?.name===name).length>=have)return feedback('재료가 부족합니다')
  }
  grid[i]=name?{name}:null
  preview()
}
function equip(b){
  const item=itemAt(b)
  if(!item)return
  lift(null)
  if(b.parentElement=== $('gear')){
    const empty=[...groups.storage,...groups.belt].find(v=>!itemAt(v))
    return bagSay(empty?'move '+b.java+' '+empty.java+' all '+item.name:'quick '+b.java+' '+item.name)
  }
  const id=gearSlot(item.name)
  if(id)return moveItem(b,groups.gear.find(v=>v.java===id),id<9&&item.count>1?'one':'all')
}
function moveItem(from,to,how){
  const it=itemAt(from),target=itemAt(to)
  if(!it||!to?.java||from===to)return
  if(!accepts(to.java,it.name)||target&&!accepts(from.java,target.name))return feedback('이 칸에는 장착할 수 없습니다')
  if(target&&it.name!==target.name&&how!=='all'&&it.count>1)return feedback('묶음 전체를 들어야 교환할 수 있습니다')
  bagSay('move '+from.java+' '+to.java+' '+how+' '+it.name)
}
function touchCell(id,i,b,{right=false,shift=false}={}){
  inspect(b)
  if(id==='craft'){
    hideRecipes()
    if(carry)setGrid(i,carry.name)
    else if(grid[i])setGrid(i,null)
    return
  }
  const item=itemAt(b)
  if(item&&!carry&&(right||shift)&&(gearSlot(item.name)||id==='gear'))return equip(b)
  if(shift&&item&&!carry)return bagSay('quick '+b.java+' '+item.name)
  if(!carry)return lift(b,right?'half':'all')
  if(carry.b===b)return lift(null)
  const held=carry
  lift(null)
  if(held.key===held.b.itemKey)moveItem(held.b,b,right?'one':held.how)
}
// Q 연타를 한 번으로 모으되 수량이나 아이템이 바뀌면 이전 예약은 취소합니다.
function drop(b,whole=false){
  const item=itemAt(b);if(!item||!b.java)return feedback('버릴 물건을 먼저 고르세요')
  if(whole){cancelDrop();lift(null);return bagSay('drop '+b.java+' all '+item.name)}
  if(dropping&&(dropping.b!==b||dropping.key!==b.itemKey))dropping.go()
  if(!dropping){
    const d=dropping={b,key:b.itemKey,n:0,go(){
      clearTimeout(d.t);if(dropping===d)dropping=null
      if(b.itemKey===d.key)bagSay('drop '+b.java+' '+d.n+' '+item.name)
    }}
  }
  dropping.n=Math.min(item.count,dropping.n+1)
  clearTimeout(dropping.t);dropping.t=setTimeout(dropping.go,300)
}
function cancelDrop(){if(dropping)clearTimeout(dropping.t);dropping=null}
let mouse=null,pressed=null
function heldCount(){
  const n=itemAt(carry?.b)?.count||0
  return carry?.how==='half'?Math.ceil(n/2):n
}
function discard(right=false){
  if(!carry)return
  const held=carry,n=right?1:heldCount()
  cancelDrop();lift(null)
  if(held.b.itemKey!==held.key||!n)return
  bagSay('drop '+held.from+' '+n+' '+held.name)
}
function placeTip(){
  if(!bag.open||!inspected||!tip.textContent||!tip.offsetWidth)return
  const box=inspected.getBoundingClientRect()
  const x=mouse?.x??box.right,y=mouse?.y??box.top
  const gap=Math.max(12,box.width*.42)
  const left=x+gap+tip.offsetWidth>innerWidth-6?x-tip.offsetWidth-gap:x+gap
  tip.style.left=Math.max(6,Math.min(left,innerWidth-tip.offsetWidth-6))+'px'
  tip.style.top=Math.max(6,Math.min(y-gap,innerHeight-tip.offsetHeight-6))+'px'
}
function outside(x,y){
  const r=bag.getBoundingClientRect()
  return x<r.left||x>=r.right||y<r.top||y>=r.bottom
}
function floatItem(){
  const on=!!(carry&&mouse&&bag.open)
  ghost.hidden=!on;bag.classList.toggle('carrying',on)
  if(!on){ghost.replaceChildren();return}
  const count=heldCount(),out=outside(mouse.x,mouse.y)
  ghost.style.left=mouse.x+'px';ghost.style.top=mouse.y+'px'
  if(ghost.key!==carry.name||!ghost.childElementCount){
    ghost.key=carry.name
    ghost.replaceChildren(itemImage(carry.name),h('b'),h('span'))
  }
  ghost.children[1].textContent=count>1?count:''
  ghost.lastChild.textContent=out?'버리기 × '+count:''
  ghost.classList.toggle('above',mouse.y>innerHeight*.6)
  ghost.classList.toggle('out',out)
}
function point(e){
  return document.elementFromPoint(e.clientX,e.clientY)
}
function resetGesture(){
  const p=pressed;pressed=null
  for(const c of groups.craft)c.classList.remove('painting')
  if(p?.b.hasPointerCapture(p.id))p.b.releasePointerCapture(p.id)
  mouse=null;lift(null);inspect(null)
}
function targetAt(e){
  if(outside(e.clientX,e.clientY))return null
  const target=point(e)
  return target?.closest('.cell')||(target?.closest('#portrait')&&carry?groups.gear.find(b=>b.java===gearSlot(carry.name)):null)
}
function track(e){
  if(pressed&&pressed.id!==e.pointerId)return
  if(!pressed&&e.pointerType!=='mouse')return
  mouse={x:e.clientX,y:e.clientY}
  const p=pressed
  if(p&&!p.moved&&Math.hypot(e.clientX-p.x,e.clientY-p.y)>(e.pointerType==='mouse'?4:9)){
    p.moved=true
    if(!carry&&p.b.java&&p.key===p.b.itemKey)lift(p.b,p.right?'half':'all')
  }
  const b=targetAt(e)
  if(b!==inspected)inspect(b)
  else placeTip()
  if(p?.moved&&p.b.parentElement===$('craft')&&carry&&b?.parentElement===$('craft')){
    p.pattern.add(p.b.cellIndex);p.pattern.add(b.cellIndex)
    groups.craft.forEach((c,i)=>c.classList.toggle('painting',p.pattern.has(i)))
  }
  floatItem()
}
bag.addEventListener('pointerdown',e=>{
  if(pressed||!e.isPrimary||![0,2].includes(e.button))return
  const b=e.target.closest('.cell')
  if(e.pointerType!=='mouse')mouse=null
  if(!b||b===$('made'))return
  cancelDrop()
  pressed={id:e.pointerId,b,x:e.clientX,y:e.clientY,key:b.itemKey,right:e.button===2,shift:e.shiftKey,pattern:new Set()}
  b.setPointerCapture(e.pointerId)
  inspect(b)
})
bag.addEventListener('pointermove',track)
bag.addEventListener('pointerup',e=>{
  const p=pressed
  if(!p||p.id!==e.pointerId)return
  track(e)
  const to=targetAt(e),out=outside(e.clientX,e.clientY)
  pressed=null
  if(p.b.hasPointerCapture(e.pointerId))p.b.releasePointerCapture(e.pointerId)
  if(e.pointerType!=='mouse')mouse=null
  for(const c of groups.craft)c.classList.remove('painting')
  if(e.clientX<0||e.clientX>=innerWidth||e.clientY<0||e.clientY>=innerHeight)return resetGesture()
  if(p.b.java&&p.key!==p.b.itemKey||carry&&carry.key!==carry.b.itemKey)return resetGesture()
  if(!p.moved){
    if(to!==p.b)return
    touchCell(p.b.parentElement.id,p.b.cellIndex,p.b,{right:p.right,shift:p.shift})
    floatItem();return
  }
  if(p.b.parentElement===$('craft')&&!carry){
    const i=p.b.cellIndex
    if(to?.parentElement===$('craft')){
      const j=to.cellIndex;[grid[i],grid[j]]=[grid[j],grid[i]]
      preview()
    }else if(out||to?.java)setGrid(i,null)
    return
  }
  if(!carry)return
  if(out)return discard()
  const held=carry
  lift(null)
  if(to?.parentElement===$('craft')){
    const cells=p.pattern.size?p.pattern:new Set([to.cellIndex])
    const next=grid.slice()
    for(const i of cells)next[i]={name:held.name}
    if(!batches(state.inventory,next.map(v=>v?.name)))return feedback('재료가 부족합니다')
    hideRecipes();grid=next;preview()
  }else if(to?.java)moveItem(held.b,to,held.how)
})
bag.addEventListener('contextmenu',e=>{
  if(e.target.closest('.cell')||e.target===bag)e.preventDefault()
})
bag.addEventListener('pointercancel',resetGesture)
bag.addEventListener('lostpointercapture',e=>{if(pressed?.id===e.pointerId)resetGesture()})
bag.addEventListener('pointerleave',()=>{if(!pressed&&mouse){inspect(null);mouse=null;floatItem()}})
addEventListener('blur',()=>{if(bag.open)resetGesture()})
bag.addEventListener('keydown',e=>{
  if(e.key==='Tab')mouse=null
  if(e.ctrlKey||e.altKey||e.metaKey)return
  if(/^[1-9]$/.test(e.key)){
    e.preventDefault()
    if(e.repeat)return
    const index=Number(e.key)-1
    if(inspected?.java&&itemAt(inspected)&&inspected!==groups.belt[index]){
      lift(null);moveItem(inspected,groups.belt[index],'all')
    }else bagSay('hold '+(36+index))
  }else if(e.code==='KeyF'&&itemAt(inspected)&&!e.repeat){
    e.preventDefault();lift(null);moveItem(inspected,groups.gear[4],'all')
  }
})
$('made').onfocus=()=>inspect($('made'))
function inspect(b){
  inspected?.classList.remove('inspected');inspected=b;b?.classList.add('inspected')
  const item=itemAt(b),has=!!(b?.java&&item)
  $('drop-one').disabled=$('drop-all').disabled=!has
  const worn=b?.parentElement===$('gear'),target=item&&gearSlot(item.name)
  const action=$('hold-it')
  action.textContent=has&&worn?'해제':has&&target?'장착':'손에 들기'
  action.disabled=!(has&&(worn||target||b.java>=36&&b.java<=44))
  tip.classList.toggle('magic',!!b?.classList.contains('glint'))
  tip.textContent=item?itemName(item.name):b?.gridKey||b?.classList.contains('ready')?b.dataset.description.split(' · ')[0]:''
  for(const t of magicOf(item))tip.append(h('small',{className:'ench'},t))
  const left=wearOf(item);if(left)tip.append(h('small',{},'내구도 '+left.long))
  placeTip()
}
// 제작법은 재료의 배치만 돕습니다. 실제 결과와 제작 가능 여부는 봇의 응답을 사용합니다.
const cookbook=$('recipe-book'),recipes=$('recipes')
function hideRecipes(){
  recipes.hidden=true;cookbook.setAttribute('aria-expanded','false')
}
function showRecipes(){
  if(!state.inventory){hideRecipes();return feedback('가방 연결을 확인하세요')}
  const options=recipeChoices(state.inventory).map(({name,pattern,count,times})=>{
    const inputs=pattern.filter(Boolean),possible=times>0
    const label=itemName(name)+(count>1?' × '+count:'')+' · '+[...new Set(inputs)].map(n=>itemName(n)+' × '+inputs.filter(m=>m===n).length).join(', ')
    return btn(itemImage(name),()=>{
      if(!possible)return
      lift(null);hideRecipes();inspect(null)
      grid=pattern.map(name=>name?{name}:null)
      preview()
    },'formula',{title:label,'aria-label':label,disabled:!possible})
  })
  recipes.replaceChildren(...options)
  recipes.hidden=false;cookbook.setAttribute('aria-expanded','true')
}
cookbook.onclick=()=>{lift(null);recipes.hidden?showRecipes():hideRecipes()}
bag.addEventListener('cancel',e=>{if(pressed||carry){e.preventDefault();resetGesture()}else if(!recipes.hidden){e.preventDefault();hideRecipes()}})
bag.addEventListener('close',hideRecipes)
const dress=portrait($('portrait'),()=>scene?.pixels)
function panelArt(){
  const c=$('panel-art'),p=art().inventoryUI
  c.hidden=!p;c.parentElement.classList.toggle('custom',!!p)
  if(!p)return
  c.width=p.w;c.height=p.h
  c.getContext('2d').putImageData(new ImageData(p.d,p.w,p.h),0,0)
}
function openBag(i){
  if(!state.connected||!online)return toast('렐름에 연결하면 가방을 볼 수 있습니다')
  close();sheet(null);document.body.classList.remove('big')
  bag.showModal();bag.focus({preventScroll:true});mouse=null
  inspect(matchMedia('(pointer:coarse)').matches&&Number.isInteger(i)?$('belt').children[i]:null)
  dress(state.inventory?.gear||[])
}
$('inv-title').prepend(icon('bag'))

$('recipe-book').append(icon('book'))
$('bag-open').onclick=()=>openBag(state.inventory?.selected)
$('bag-close').onclick=()=>bag.close()
$('drop-one').onclick=()=>drop(inspected)
$('drop-all').onclick=()=>drop(inspected,true)
$('hold-it').onclick=()=>{
  const b=inspected,it=itemAt(b)
  if(!it)return
  if(b.parentElement===$('gear')||gearSlot(it.name))equip(b)
  else if(b.java>=36&&b.java<=44){lift(null);bagSay('hold '+b.java)}
}
$('made').onclick=e=>{
  if(!$('made').classList.contains('ready'))return
  lift(null);clearTimeout(asking)
  bagSay('craft '+gridText()+' '+(e.shiftKey?'all':1))
}
bag.addEventListener('close',()=>{
  resetGesture();clearTimeout(asking);notice.textContent=''
  grid=Array(4).fill(null);paintGrid()
})
bag.addEventListener('click',e=>{
  if(e.target===bag&&!pressed&&outside(e.clientX,e.clientY)){
    if(carry)discard()
    else bag.close()
  }
})
function cells(id,n){
  return Array.from({length:n},(_,i)=>{
    const hud=id==='hotbar',b=btn('',e=>{if(hud)openBag(i);else if(!e.detail&&!e.pointerType)touchCell(id,i,b,{shift:e.shiftKey})},'cell')
    if(hud){b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-controls','inventory')}
    else{
      b.java=id==='storage'?9+i:id==='belt'?36+i:id==='gear'?[5,6,7,8,45][i]:0
      b.cellIndex=i
      b.onfocus=()=>inspect(b)

    }
    $(id).append(b)
    return b
  })
}
const groups={hotbar:cells('hotbar',9),belt:cells('belt',9),storage:cells('storage',27),gear:cells('gear',5),craft:cells('craft',4)}
function paintInventory(ok){
  bagReady=ok;const inv=ok?state.inventory:null,key=JSON.stringify(inv||null)
  if(!ok&&bag.open)bag.close()
  if(inventoryKey===key)return
  inventoryKey=key
  const selected=inv?.selected
  for(const [id,list] of Object.entries(groups)){
    if(id==='craft')continue
    const hot=id==='hotbar'||id==='belt',items=inv?.[hot?'hotbar':id==='storage'?'main':id]
    list.forEach((b,i)=>{
      const item=items?.[i],holding=hot&&i===selected
      b.classList.toggle('held',holding)
      const pos=id==='gear'?gearNames[i]:id==='craft'?'제작 칸 '+(i+1):(hot?'핫바 ':'보관 칸 ')+(i+1)
      const worn=wearOf(item),description=!items?'정보 없음':item?itemName(item.name)+' × '+item.count:'빈칸'
      b.dataset.description=item?description:pos+' · '+description
      b.title=pos+' · '+description+(worn?' · 내구도 '+worn.long:'')+(magicOf(item).length?' · 인챈트 '+magicOf(item).join(', '):'')+(holding?' · 선택 중':'')
      b.setAttribute('aria-label',b.title+(id==='hotbar'?' · 인벤토리 열기':''))
      if(id!=='hotbar')b.removeAttribute('title')
      const k=JSON.stringify(item||null)
      if(b.itemKey===k)return
      b.itemKey=k;b.replaceChildren()
      b.classList.toggle('glint',!!item?.glint||item?.name==='enchanted_golden_apple')
      if(item){
        b.append(itemImage(item.name))
        if(Number.isFinite(item.wear)&&item.wear<100){
          const wear=Math.max(0,Math.min(100,item.wear))
          const line=h('i',{className:'wear'});line.style.setProperty('--left',Math.round(13*wear/100)/13*100+'%')
          line.style.setProperty('--ink','hsl('+Math.round(wear*1.2)+' 95% 50%)')
          b.append(line)
        }
        if(item.count>1)b.append(h('b',{className:'qty'},item.count))
        else if(worn&&id==='hotbar')b.append(h('b',{className:'left'+(worn.low?' low':'')},worn.text))
      }else if(id==='gear')b.append(icon(['helmet','chest','leggings','boots','shield'][i],{outline:true}))
    })
  }
  paintWorn(inv?.gear)
  const used=inv?[...inv.main,...inv.hotbar].filter(Boolean).length:0
  $('capacity').textContent=inv?used+' / 36칸 사용':'봇 업데이트 필요'
  const hand=inv?.hotbar?.[selected]
  {const list=magicOf(hand),t=list.length?itemName(hand.name)+' · '+list.join(' · '):'',e=$('hand-magic');if(e.textContent!==t)e.textContent=t;e.hidden=!t}
  $('in-hand').replaceChildren(...(hand?[itemImage(hand.name)]:[]))
  const off=inv?.gear?.[4]
  $('off-hand').replaceChildren(...(off?[itemImage(off.name)]:[]))
  if(bag.open)dress(inv?.gear||[])
  if(carry&&carry.b.itemKey!==carry.key)lift(null)
  else if(carry)floatItem()
  paintGrid()
  if(!recipes.hidden)showRecipes()
  if(inspected)inspect(inspected)
}
const slots=GOODS.map(([kind,pic,grade],i)=>{
  const n=h('b',{className:'n'},'0'),b=btn([itemIcon({iron:'raw_iron',gem:'diamond'}[pic]||pic,40),n,h('span',{className:'t'},kind)],()=>b.why?toast(b.why):digPop(mineButton,kind,grade),'slot',{title:kind+' 캐기 ('+(i+1)+')'})
  b.kind=kind;b.count=n;return b
})
const resources=h('div',{id:'slots'},slots)
// 게임 그림 바꾸기: 고른 파일은 이 브라우저에만 저장하고 밖으로 보내지 않습니다.
let packing=''
// WebGL이 없어도 인벤토리와 핫바는 2D 캔버스로 동작합니다.
const pictures=scene||{
  pack:'',
  wearPack(p){useArt(p&&new Pack(p));this.pack=p?.name||'';this.onart()}
}
pictures.onart=()=>{
  panelArt();ghost.key='';$('made').key=null
  for(const b of groups.craft)b.gridKey=null
  inventoryKey=''
  for(const b of document.querySelectorAll('.cell,.worn'))b.itemKey=''
  paintInventory(bagReady)
  slots.forEach((b,i)=>b.firstChild.replaceWith(itemIcon({iron:'raw_iron',gem:'diamond'}[GOODS[i][1]]||GOODS[i][1],40)))
  if(page==='more')refresh(true)
}
if(!scene)keptPack().then(p=>{if(p&&!pictures.pack&&!packing)pictures.wearPack(p)})
async function takePack(files,base=false){
  if(!files.length||packing)return
  const file=files[0]
  packing='파일을 여는 중입니다';refresh(true)
  try{
    const progress=(a,b)=>{
      packing='그림을 읽는 중입니다 · '+Math.round(a/b*100)+'%'
      const e=$('sheet').querySelector('#packing');if(e)e.textContent=packing
    }
    const pngs=files.every(f=>/\.png$/i.test(f.name))
    if(!pngs&&files.length!==1)throw Error('압축 파일은 하나만 선택해 주세요.')
    const p=pngs?await readItemPngs(files):await readPack(file,progress)
    p.name=files.length>1?'아이템 PNG '+files.length+'개':file.name
    p.base=base
    let saved=true
    try{await keepPack(p)}catch{saved=false}
    packing='';pictures.wearPack(p)
    toast(saved?'선택한 그림을 적용했습니다':'저장할 수 없어 이번 화면에만 적용했습니다')
  }catch(e){packing='';refresh(true);toast(e.message||'이 파일은 읽지 못했습니다')}
}
async function restorePack(){
  if(packing)return
  packing='기본 그림으로 변경 중입니다';refresh(true)
  try{
    const reset=!!art().base
    const original=reset?null:await basePack()
    if(reset)await clearBase()
    else await keepPack(null)
    packing='';pictures.wearPack(original||null)
    toast(original?'저장한 기본 그림으로 돌아왔습니다':'빠다봇 기본 그림으로 돌아왔습니다')
  }catch{packing='';refresh(true);toast('저장한 그림을 변경하지 못했습니다.')}
}
const grade=()=>GRADE[(state.tool||'').split('_')[0]]||0
function digPop(anchor,kind,need){
  const ask=n=>()=>{close();send(kind+' '+n+'개 캐와')},short=grade()<need
  pop(anchor,h('h2',{},kind+' 몇 개 캐 올까요?'),h('div',{className:'nums'},[1,4,8,16,32,64].map(n=>btn(String(n),ask(n),n===(kind==='다이아'?1:8)?'go':''))),short&&h('p',{},NEED[need]+'가 없어서 먼저 만든 다음 캡니다. 재료를 구하느라 오래 걸릴 수 있습니다.'),kind!=='나무'&&h('p',{},'겉에 없으면 땅속으로 계단을 파고 들어갔다가 돌아옵니다.'))
}
// 오른쪽 행동 버튼 --------------------------------------------------------------
const act=(name,text,run,needOwner)=>{const b=h('button',{type:'button',on:{click:()=>b.why?toast(b.why):run(b)}},icon(name),h('span',{},text));b.needOwner=needOwner;return b}
const mineButton=act('pick','채굴',b=>opened===b?close():pop(b,h('h2',{},'채굴할 자원'),resources))
mineButton.id='mine'
const farmButton=act('farm','농사',b=>opened===b?close():pop(b,h('h2',{},'농사'),h('div',{className:'stack'},btn('영역 선택 · 기존 밭 관리',()=>{close();survey.open('existing')},'go'),btn('영역 선택 · 새 밭 만들기',()=>{close();survey.open('farm')}),btn('거두고 다시 심기',()=>{close();send('농사해')},'go'),btn('계속 돌보기',()=>{close();send('알아서 농사해')}),btn('물 옆에 밭 만들기',()=>{close();send('밭 만들어')}))))
const selectButton=act('area','영역 선택',areaMenu)
selectButton.id='select-area';selectButton.title='영역 선택 · Ctrl 또는 Ctrl + 드래그'
const roadEnabled=!watchPage&&canDrawRoad()
const roadButton=btn('',sketchRoad,'',{id:'road-tool',title:'이 화면에서 길 그리기','aria-label':'길 펜'})
roadButton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17 16 4l4 4L7 21H3zm14-14 2-2 4 4-2 2z"/></svg><span>길 펜</span>'
// 하던 일, 밀린 일, 평지화 계획까지 아예 지웁니다. 되돌릴 수 없어서 한 번 더 묻습니다(빠다씨, 2027-01-02 03:26: “아예 취소를 시켜버릴 수 있게 삭제 버튼도 만들어”).
const dropButton=act('stop','작업 삭제',b=>opened===b?close():pop(b,h('h2',{},'하던 일을 아예 지울까요?'),h('p',{},'하던 일, 밀린 일, 평지화 계획까지 모두 지웁니다. 나중에 이어서 할 수 없습니다.'),h('div',{className:'stack'},btn('삭제',()=>{close();send('작업 아예 그만둬')},'stop'),btn('그대로 두기',()=>close()))),true)
dropButton.id='drop-work'
const acts=[...(!watchPage?[...(roadEnabled?[roadButton]:[]),selectButton]:[]),mineButton,farmButton,act('come','이리 와',()=>send('이리와'),true),act('follow','따라와',()=>send('따라와'),true),act('home','집',b=>opened===b?close():basePop(b)),...(!watchPage?[dropButton]:[])]
// 전원. 컴퓨터, 휴대폰, 다른 기기의 조작실이 모두 이 버튼 하나로 켜고 끕니다. -----------------
// 예전 빠다봇은 power를 보내지 않으므로 짐작하고, 그때 쓰던 말로 전합니다.
const isOff=()=>(state.power??(state.connected||!state.canEnter?'on':'off'))==='off'
let flipping=0
async function flip(){
  if(mode==='watch')return toast(LOCKED)
  if(!online)return toast(mode==='local'?'빠다봇 프로그램이 완전히 꺼져 있습니다':'빠다봇이 도는 기기와 연결되지 않았습니다')
  if(Date.now()-flipping<1200)return // 두 번 눌러 켰다가 바로 끄는 일을 막습니다.
  flipping=Date.now()
  const off=isOff(),[on,no]=state.power?['켜기','끄기']:['들어가','나가']
  if(await send(off?on:no)&&!off)toast('껐습니다. 설정에서 전원을 켜세요')
}
const powerControl=btn('',flip,'lost',{id:'power'}),peopleCount=h('b',{id:'n-people'},'0')
const peopleControl=btn(['사람 ',peopleCount],()=>sheet('people'),'',{id:'b-people'})
powerControl.replaceChildren(icon('power'),h('span',{},'연결 중'))
function switchCard(text,hint){return [h('button',{type:'button',className:'power go',on:{click:flip}},icon('power'),h('span',{},'켜기')),h('p',{className:'say'},text),hint&&h('p',{},hint),h('p',{className:'warn'})].filter(Boolean)}
// 시점. 마크처럼 뒤에서, 봇의 눈으로, 위에서 차례로 바꿉니다.
const VIEWS={back:'뒤에서',first:'1인칭',top:'위에서'}
for(const ev of ['keydown','keyup','blur'])window.addEventListener(ev,e=>document.body.classList.toggle('area-key',!!e.ctrlKey&&ev!=='blur'))
let seat='back';try{const v=localStorage.getItem('pb.view');if(Object.hasOwn(VIEWS,v))seat=v}catch{}
const viewButton=btn(VIEWS[seat],()=>nextView(),'',{id:'b-view',title:'시점 바꾸기 (V)'})
function nextView(){if(scene?.group){seat='top';try{localStorage.setItem(groupKey(),'off')}catch{}}const k=Object.keys(VIEWS);seat=k[(k.indexOf(seat)+1)%3];try{localStorage.setItem('pb.view',seat)}catch{}scene?.show(seat);paintGroup();toast('시점 · '+VIEWS[seat])}
// 갑옷. 관전할 때 스킨이 보이도록 숨기는 것이 기본이고, 설정에서 켜고 끕니다.
let armored=false;try{armored=localStorage.getItem('pb.armor')==='on'}catch{}
const armorButton=btn(armored?'켜짐':'꺼짐',()=>wearArmor(),'',{id:'b-armor',title:'갑옷 보이기','aria-pressed':String(armored)})
function wearArmor(){armored=!armored;try{localStorage.setItem('pb.armor',armored?'on':'off')}catch{}scene?.dress(armored);armorButton.textContent=armored?'켜짐':'꺼짐';armorButton.setAttribute('aria-pressed',String(armored));toast(armored?'갑옷을 보여 줍니다':'갑옷을 숨기고 스킨을 보여 줍니다')}

$('acts').append(...acts);$('stop').append(icon('stop'),h('span',{},'멈춰'));$('stop').onclick=()=>{boxTool?.reset();close();clearTimeout(steer);return $('stop').why?toast($('stop').why):send('멈춰')}
function basePop(anchor){
  pop(anchor,h('h2',{},state.base?'집 '+state.base.join(', '):'아직 집이 없습니다'),h('div',{className:'stack'},state.base&&btn('집으로 돌아가기',()=>{close();send('복귀')},'go'),btn('봇이 있는 곳을 집으로',()=>{close();send('집 지정')},state.base?'':'go')),
    h('h2',{},state.quarry?'채굴장 '+state.quarry.join(', '):'아직 채굴장이 없습니다'),h('div',{className:'stack'},state.quarry&&btn('채굴장으로 가기',()=>{close();send('채굴장 가')}),btn('봇이 있는 곳을 채굴장으로',()=>{close();send('채굴장 지정')})))
}
// 화면을 눌렀을 때 --------------------------------------------------------------
// 누른 쪽으로 바로 걷습니다. 캐던 중이면 하던 일이 끊기므로 한 번 물어봅니다.
let steer,steered=0,marked,taps=0,tapping
let again=twice(),tapSource=null
function areaMenu(){
  if(opened===selectButton)return close()
  if(!survey||!surveySource())return toast('실시간 지도가 들어오면 선택할 수 있습니다')
  boxTool.reset()
  pop(selectButton,h('h2',{},'영역 선택'),h('div',{className:'stack'},
    ...(roadEnabled?[btn('길 그리기 · 계단과 다리',()=>{close();sketchRoad()},'go')]:[]),
    btn('평지화하기',()=>{close();survey.open()},'go'),
    btn('기존 밭 관리',()=>{close();survey.open('existing')},'go'),
    btn('새 밭 만들기',()=>{close();survey.open('farm')}),
    btn('블록 선택 · 상자',()=>{close();boxTool.arm()},'go')
  ),h('p',{},mode==='demo'?'연습용 밀밭은 X -3~3, Z 1~4에 있어요. 기존 밭 관리로 한 바퀴 연습해 보세요.':'새 밭은 흙을 갈고 심어요. 기존 밭은 수확하고 다시 심어요.'))
}
const boxTool=scene&&!watchPage?installBoxes(scene,{
  h,btn,source:surveySource,menu:areaMenu,toast,
  enabled:()=>!scene.penSession&&!scene.draft&&!scene.mapTool&&!tape.active&&!opened&&!page&&!bag.open&&!survey?.on&&!document.body.classList.contains('big')&&!$('stop').why,
  prepare(){scene.cancelGesture();again=twice();clearTimeout(tapping);clearTimeout(steer);scene.chosen=null},
  async submit(text,op,items){
    if(mode==='demo'){
      if(op==='지정'||op==='해제'){
        const d=state.depot
        for(const c of d.boxes)if(items.some(i=>i.id===c.at.join()))c.keep=op==='지정'
        d.ai=d.boxes.filter(c=>c.keep).map(({at,two,only})=>({at,two,only}))
        scene.setCrates(crates(d))
      }
      return toast('연습용 · 상자 '+items.length+'개 '+op+' 미리 보기')
    }
    if(!state.boxArea)throw Error('영역 명령을 지원하는 봇에 연결해 주세요')
    if(await src.command(text,false)===false)throw Error('상자 위치와 거리를 다시 확인하세요');toast('선택한 상자 '+items.length+'개 '+op+' 요청을 보냈습니다')
  }
}):null
const survey=scene&&!watchPage?installSurvey(scene,{
  source:surveySource,toast,
  enabled:()=>!scene.penSession&&!scene.draft&&!scene.mapTool&&!tape.active&&!opened&&!page&&!bag.open&&!document.body.classList.contains('big')&&!$('stop').why,
  prepare(){scene.cancelGesture();again=twice();clearTimeout(tapping);clearTimeout(steer);scene.chosen=null},
  async submit(text,multiple,brush){
    if(brush){
      if(mode!=='demo'&&!state.brushArea){toast('이 봇은 브러시 업데이트가 필요해요. 선택은 그대로 둘게요.');return false}
      try{
        if(await src.command(text,false)===false)throw Error('영역을 보내지 못했어요. 접속 상태를 확인해 주세요.')
        if(mode!=='demo')sent('브러시로 고른 '+brush.count+'칸')
        return true
      }catch(e){toast(e.message||'영역을 보내지 못했어요.');return false}
    }
    if(multiple&&mode==='remote'&&(state.build||0)<2026122928){toast('이 봇은 작물 여러 개 선택을 지원하는 업데이트가 필요해요.');return false}
    return send(text)
  }
}):null
// 지도. 설정에서 켤 때만 나옵니다.
const minimap=scene?installMinimap(scene,{road:roadEnabled?()=>mode!=='watch'&&sketchRoad():null,canRoad:()=>roadEnabled&&['remote','demo','local'].includes(mode)&&!previewState&&!tape.active,host:$('room'),anchor:$('menu'),floor:$('acts'),on:()=>!$('room').hidden,
  source(){const s=surveySource();return s?{key:s.key.replace(/^\["?[^,]*,[^,]*,/,''),lands:s.lands}:{key:JSON.stringify([(state?.realm||'')+mapOf(state),live?.dim||'overworld']),lands:[scene.wideLand,scene.land]}},
  pick:watchPage?null:(at,x,y,key)=>{
    if(tape.active||survey?.on||scene.mapTool||scene.draft||bag.open||page||!surveySource())return
    if(!at){again=twice();tapSource=null;return toast('아직 지형을 모르는 곳입니다')}
    const me=scene.spot
    picked({kind:'go',at,flat:true,map:key,here:!!me&&at[0]===Math.floor(me[0])&&at[2]===Math.floor(me[2])},x,y)
  },
  rank:(k,p)=>scene.playerRank(k,p).match(/[1-6]호/)?.[0]||''}):null
const mapButton=btn(minimap?.on?'켜짐':'꺼짐',()=>{const on=minimap?.toggle();mapButton.textContent=on?'켜짐':'꺼짐';mapButton.setAttribute('aria-pressed',String(!!on));toast(on?'지도를 켰습니다. 접어 둘 수도 있습니다':'지도를 껐습니다')},'',{id:'b-map',title:'지도 켜고 끄기','aria-pressed':String(!!minimap?.on)})
// 길은 선택한 한 대에 미리 보기만 보낸다. 전체 모드의 일괄 명령을 사용하지 않는다.
// 보이는 지표만 사용한다. 먼 지형과 가까운 지형은 같은 봇의 같은 화면에서 얻는다.
function currentGround(x,z,names=false){
  return surfaces([scene.wideId&&scene.wideId===live.far?scene.wideLand:null,scene.land],x,z,names)
}
function saveRoad(p){return keepRoad(p).then(()=>toast('이 브라우저의 빠다 건축실 → 내 도면에 저장했습니다.'))}
async function sketchRoad(){
  if(!roadEnabled||scene?.penSession)return
  if(page)sheet(null)
  close()
  if(!scene||survey?.on||scene.draft||scene.mapTool||scene.zone?.k==='house')return toast('진행 중인 영역 선택이나 미리 보기를 먼저 마쳐 주세요.')
  boxTool?.reset();clearTimeout(tapping);clearTimeout(steer);again=twice()
  if(mode==='watch'||watchPage||previewState||tape.active)return toast('실시간 조작실에서 열어 주세요.')
  const start=surveySource(),v=mode==='remote'&&cur?.v
  if(!start||trailOnly(scene.land,live.me,live.dim))return toast('봇이 지상에서 주변을 확인하면 길을 그릴 수 있어요.')
  const [x,,z]=live.me.map(Math.floor),land=currentGround(x,z,true) // 블록 이름은 주변에 맞춘 추천에만 쓴다.
  // 부수고 짓기로 한 길은 걸리는 것을 치운 땅과 견준다. 그냥 견주면 승인한 길을 “지표가 바뀌었다”며 막는다.
  const groundNow=r=>r.smash?cleared(currentGround(x,z,true)):currentGround(x,z)
  const preview=v&&state.house?.can?async(p,r,signal)=>{
    const check=(sent=false)=>{
      if(signal.aborted||mode!=='remote'||cur?.v!==v||start.key!==surveySource()?.key||tape.active||previewState||trailOnly(scene.land,live.me,live.dim))
        throw Error('봇이나 월드, 연결 상태가 바뀌었습니다. 지도를 다시 열어 주세요.')
      if(!sent&&(state.house?.now||state.house?.left||scene.zone?.k==='house'||scene.draft))throw Error('기존 건축이나 미리 보기를 먼저 마쳐 주세요.')
      if(!sent&&!stillMatches(r,groundNow(r)))throw Error('지표가 바뀌었습니다. 지도를 다시 열어 주세요.')
    }
    check()
    const plan=convert(p)
    if(!sound(plan))throw Error('도면 크기를 확인하세요.')
    const data=await pack(plan)
    if(data.length>140000)throw Error('도면이 너무 큽니다. 구간을 나눠 주세요.')
    check()
    await v.ask({t:'plan',id:p.id,data})
    check()
    const at=destination(r,x,z),spot=at.join(' ')
    await v.command('>도면 '+p.id+' 보기 '+spot+' 정면 남')
    // 기존 봇은 시선에 맞춰 건물 중심을 돌릴 수 있다. 수신한 미리 보기를 대조해 한 번만 맞춘다.
    let moved=false
    for(let i=0;i<80;i++){
      await new Promise(ok=>setTimeout(ok,250))
      check(true)
      const g=scene.zone?.g
      if(!g?.ticket||g.receipt||scene.zone.on||state.house?.ticket!==g.ticket||g.turn!==0)continue
      const shape=scene.shapes.get(g.id)
      if(!shape)continue
      if(!sameShape(plan,shape))throw Error('다른 도면이 보입니다. 자동 정렬을 중단했어요.')
      if(g.o.join(' ')===spot)return toast('그린 자리에 맞췄어요. 미리 보기와 충돌 표시를 확인하세요.')
      if(!moved){
        if(!stillMatches(r,groundNow(r)))throw Error('지형이 달라졌습니다. 현재 미리 보기를 확인하세요.')
        moved=true
        await v.command('>도면이동 '+g.ticket+' '+spot+' 정면 남')
      }
    }
    throw Error('미리 보기 요청은 보냈지만 좌표를 확인하지 못했어요. 다시 보내기 전에 조작실에서 위치를 확인하세요.')
  }:null
  startPen({scene,land,x,z,save:mode==='local'?null:saveRoad,preview,onlineAI:mode!=='local',roomy:()=>!!state.house?.smash,
    active:()=>!watchPage&&!previewState&&!tape.active&&mode!=='watch'&&start.key===JSON.stringify([mode,bot.id,(state.boxScope||state.worlds?.here||state.realm)+mapOf(state),live.dim||'overworld']),
    caption:mode==='demo'?'체험 지형':bot.name+' 지형'})
}


function surveySource(){
  if(watchPage||!['demo','local','remote'].includes(mode)||!online||!state.connected||!live.me||
     !liveAt||Date.now()-liveAt>=6500||$('room').hidden||!scene.land)return null
  const world=state.boxScope||state.worlds?.here||state.realm,dim=live.dim||'overworld'
  const key=JSON.stringify([mode,bot.id,world+mapOf(state),dim]),bots=[[mode==='local'?slotId||1:bot.id,live.me]]
  const far=[],near=[]
  if(mode==='remote'&&many&&cur)for(const [id,e] of scene.extra){
    const f=feeds.get(id)
    if(!f||!sameWorld(state,live,f)||state.worlds?.here&&f.state?.worlds?.here&&state.worlds.here!==f.state.worlds.here)continue
    bots.push([id,f.live.me])
    if(e.wide.id&&e.wide.id===f.live.far)far.push(e.wide.land)
    if(e.near.land===f.land)near.push(e.near.land)
  }
  if(scene.wideId&&scene.wideId===live.far)far.push(scene.wideLand)
  return {key,world,dim,scope:JSON.stringify([mode,world+mapOf(state),dim]),bots,lands:[...far,...near,scene.land],zone:live.zone}
}
function walk(at,flat=false){
  if(tape.active)return
  if(scene){scene.chosen=at;scene.wake(2600);clearTimeout(marked);marked=setTimeout(()=>{if(scene.chosen===at)scene.chosen=null},2500)}
  // 연달아 누르면 마지막에 누른 곳만 보냅니다. 원격 조작은 10초에 15번까지 받습니다.
  const key=surveySource()?.key
  clearTimeout(steer);const go=()=>{
    if(tape.active||survey?.on||$('stop').why||key!==surveySource()?.key)return
    steered=Date.now();send('이동 '+(flat?[at[0],at[2]]:at).join(' '))
  },wait=steered+700-Date.now()
  if(wait>0)steer=setTimeout(go,wait);else go()
}
function picked(hit,x,y){
  if(survey?.on)return // 평지화할 땅을 고르는 동안에는 땅을 눌러도 봇이 걸어가지 않습니다.
  if(tape.active)return
  if($('room').hidden)return
  // 상자 속을 보여 주는 창이 떠 있어도 두 번 누르면 이동하고, 다른 상자를 누르면 그 상자로 바뀝니다.
  const peeking=!!opened?.crate;if(peeking){close();if(!hit?.crate&&hit?.kind!=='box')return}
  if(opened||document.body.classList.contains('big')){document.body.classList.remove('big');return close()} // 열린 것이 있으면 닫기만 합니다.
  if(!hit)return
  const at={left:x,right:x,top:y,bottom:y},why=$('stop').why
  const source=(hit.map?'map:':'scene:')+surveySource()?.key
  if(tapSource!==source){tapSource=source;again=twice({far:hit.map?12:44})}
  if(hit.kind==='bot')return basePop(at)
  if(hit.kind==='box'){if(['local','remote'].includes(mode)&&online&&state.connected&&(state.build||0)>=2026122810){clearTimeout(tapping);if(again(x,y)&&hit.at&&!why)return walk(hit.at);return boxPop(at,hit)}hit={kind:'go',at:hit.at,crate:hit.box}} // 관람실과 체험판, 옛 판인 봇은 받은 목록에 있는 상자만 보여 줍니다.
  // 화면을 돌리거나 살피다가 스친 것으로 하던 일을 끊지 않게, 두 번 눌러야 갑니다.
  clearTimeout(tapping)
  if(!again(x,y)){
    if(hit.crate&&crateLook(hit,at,why))return
    if(hit.at&&!hit.here&&!why&&scene){scene.chosen=hit.at;scene.wake(900);clearTimeout(marked);marked=setTimeout(()=>{if(scene.chosen===hit.at)scene.chosen=null},800)}
    if(mode!=='watch'&&hit.flat&&hit.at&&!why&&!hit.here)return toast('X '+hit.at[0]+' · Z '+hit.at[2]+' · 한 번 더 누르면 이동')
    if(taps<3)tapping=setTimeout(()=>{taps++;toast(mode==='watch'?'두 번 누르면 그쪽으로 갑니다':'두 번 누르면 이동 · 꾹 누르면 영역 편집')},700)
    return
  }
  if(why)return toast(why)
  // 지을 자리를 보는 중에 땅을 누르면 봇이 걸어가면서 미리 보기가 끊겼습니다(빠다씨 화면, 2026-12-29 18:25).
  if(scene?.zone?.k==='house'&&!scene.zone.on)return toast('미리 보기 중에는 땅을 눌러도 봇이 안 움직여요. 보내려면 미리 보기를 먼저 끄세요')
  if(!hit.at||hit.here)return toast(hit.here?'여기서 더 갈 곳이 없습니다. 조금 옆을 눌러 보세요':'그쪽에는 걸어갈 수 있는 땅이 없습니다')
  const go=()=>{walk(hit.at,hit.flat);if(hit.name)toast(hit.name+'님 쪽으로 갑니다')},j=live.prog
  if(j)return pop(at,h('p',{},j[0]+' '+j[1]+'/'+j[2]+' 캐는 중입니다'),btn('멈추고 이쪽으로 가기',()=>{close();go()},'go'))
  go()
}
// 상자를 누르면 뜨는 카드. 봇에게서 소식이 오면 그 자리에서 바뀝니다(빠다씨, 2026-12-28 13:20).
let boxed=null
function boxPop(at,hit){
  const key=hit.box.join(' ');boxed=null;drawBox(at,hit);boxed={at:opened,x:at,hit,tag:''};src.command('>상자 보기 '+key,false).catch(()=>toast('상자를 확인하지 못했습니다'))
}
function panelTarget(){
  return JSON.stringify([mode,bot.id,state.accessId,state.boxScope,live.dim||'overworld'])
}
function editBox(v){
  const target=panelTarget(),world=state.boxScope,dim=live.dim||'overworld',id=state.accessId
  if(!world||!state.boxPolicy||!v.editable||tape.active||!online||!state.connected)return toast('실시간 조작실에서 이 상자를 확인해 주세요.')
  close()
  chooseItems(v,{h,btn,toast,itemImage,submit:async rule=>{
    if(!online||!state.connected||panelTarget()!==target||tape.active)throw Error('접속한 봇이나 월드가 바뀌었어요. 다시 선택하세요.')
    const msg='>상자규칙 '+JSON.stringify({world,id,dim,at:v.at,rule,previous:v.rule?.time||0,keep:!v.ai})
    if(msg.length>2048)throw Error('선택한 품목이 너무 많아요. 분류 전체를 선택해 보세요.')
    try{if(await src.command(msg,false)===false)throw Error()}catch{throw Error('상자 위치나 설정이 바뀌었을 수 있어요. 다시 열어 확인하세요.')}
  }})
}
function drawBox(at,hit){const go=hit.at&&!$('stop').why?()=>walk(hit.at):null;const all=[state.depot];if(many)for(const f of feeds.values())if(f.state?.depot&&f.state!==state&&sameWorld(state,live,f))all.push(f.state.depot);pop({...at,crate:hit.box},...boxCard(state.depot,hit.box,{seen:crateAt(all,hit.box),h,btn,send,close,itemImage,itemName,go,edit:state.boxPolicy?editBox:null}))}
function redrawBox(){if(!boxed||$('pop').hidden||opened!==boxed.at){boxed=null;return}const tag=JSON.stringify(state.depot?.look||null);if(tag===boxed.tag)return;const b=boxed;drawBox(b.x,b.hit);boxed={...b,at:opened,tag}}
// 지도에서 AI 전용 상자나 종류별 정리 상자를 한 번 누르면 속에 든 것을 보여 줍니다.
function crateLook(hit,at,why){
  const all=[state.depot];if(many)for(const f of feeds.values())if(f.state?.depot&&f.state!==state&&sameWorld(state,live,f))all.push(f.state.depot)
  const c=crateAt(all,hit.crate);if(!c)return false
  pop({...at,crate:c.at},...cratePop(c,{h,btn,itemImage,itemName,go:mode!=='watch'&&hit.at&&!hit.here&&!why&&(()=>{close();walk(hit.at)}),check:mode!=='watch'&&!why&&(()=>{close();send('상자 확인해')})}))
  return true
}
function pop(anchor,...kids){
  const p=$('pop');close();p.replaceChildren(...kids.filter(Boolean));p.hidden=false;opened=anchor;anchor.classList?.add('open')
  const r=anchor.getBoundingClientRect?anchor.getBoundingClientRect():anchor,w=p.offsetWidth,ht=p.offsetHeight
  if(phone.matches){p.style.bottom=Math.max(10,Math.min(innerHeight-ht-10,innerHeight-Math.min($('hud').getBoundingClientRect().top,$('acts').getBoundingClientRect().top)+10))+'px';p.style.left=p.style.top=''}
  else{p.style.bottom='';p.style.left=Math.max(12,Math.min(innerWidth-w-12,(r.left+r.right)/2-w/2))+'px';p.style.top=(r.top-ht-14>10?r.top-ht-14:Math.min(innerHeight-ht-12,r.bottom+14))+'px'}
  if(anchor.getBoundingClientRect)p.querySelector('.go,button')?.focus({preventScroll:true})
}
function close(){$('pop').hidden=true;opened?.classList?.remove('open');opened=null;if(scene){scene.chosen=null;scene.wake(200)}}
addEventListener('pointerdown',e=>{if(!$('pop').hidden&&!e.target.closest('#pop,#view,.slot,#acts'))close()},true)

// 명령 -------------------------------------------------------------------------
let toastTimer
// 이 화면보다 옛날 판인 봇이면 한 번 알려 줍니다. 판이 다르면 같은 말도 못 알아듣습니다.
const old=()=>mode==='remote'&&!!state.phase&&state.phase!=='setup'&&(state.build||0)<BUILD,staleTold=new Set()
function stale(){if(old()&&!staleTold.has(bot.id)){staleTold.add(bot.id);toast(bot.name+'는 옛날 판이에요. 새로 가르친 말을 못 알아들을 수 있어요. PC에서 새로 깔아 주세요')}}
let asked=null,askedTimer=0
// 시킨 말이 봇에게 닿았는지 바로 알려 줍니다. 대답이 오면 그 말로 바뀝니다.
function sent(text){if(mode==='demo')return;const at=Date.now();asked={at,text};if(!$('toast').classList.contains('show'))toast((many?bot.name+'가 ':'')+'받았어요. 대답을 기다리는 중');clearTimeout(askedTimer);askedTimer=setTimeout(()=>{if(asked?.at===at)toast((many?bot.name+'가 ':'')+'받기는 했는데 아직 대답이 없어요. 한 번 더 말해 보세요',7000)},9000)}
function toast(text,ms=3800){
  const w=$('gate').hidden?null:$('gate').querySelector('.warn');if(w)return w.textContent=text // 준비 화면에서는 카드 안에 적습니다.
  $('toast').textContent=text;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),ms)}
async function send(text,typed=false){if(previewState)return false;if(tape.active){toast('실시간 화면으로 돌아간 뒤 명령해 주세요');return false}try{if(mode==='watch'){const c=many&&typed?called(text):null;if(c&&!c.ids.includes(bot.id)){toast(nameOf(c.ids[0])+'에게 시키려면 위에서 '+nameOf(c.ids[0])+'를 눌러 주세요');return false}await src.command(c?c.text:text,typed);return true}await src.command(mode==='demo'?text.replace(/^[.>]\s*/,''):typed?text:'>'+text,typed);sent(text.startsWith('초대 코드 ')?'초대 링크 넣기':text);return true}catch(e){toast(e.message||'보내지 못했습니다. 연결 상태를 확인하세요');if(e.login&&mode==='watch')sheet('guest');return false}}
$('say').onsubmit=async e=>{
  e.preventDefault()
  let t=$('msg').value.trim();if(localMark)t=t.replace(localMark,'.') // 3호 휴대폰의 조작실에서는 !로, 4호는 <로 쳐도 됩니다.
  if(!t)return
  if(poseCommand(t))t='.'+t
  // 현재 보고 있는 지도에서만 답합니다. 다른 사람의 채팅이나 지난 기록은 표시에 영향을 주지 않습니다.
  const target=many?called(t):null
  if(asksMonsters(target?.text||t)){
    if(target&&!target.ids.includes(bot.id))return toast(nameOf(target.ids[0])+'를 선택한 뒤 물어봐 주세요')
    if(!scene||!online||!state.connected||!liveAt||Date.now()-liveAt>=6500)return toast('아직 주변 정보를 받지 못했어요')
    const count=scene.scanMonsters()
    toast(count?'16칸 안에 몬스터 '+count+'마리 감지 · 보이는 몬스터만 8초간 표시해요':'16칸 안에 감지된 몬스터가 없어요')
    $('msg').value='';return
  }
  if(mode==='watch'){if(await send(t,true))$('msg').value='';return}
  const marked=/^(?:>>|[.>])\s*[^.>＞\s]/.test(t)||/^[!！<＜%％&＆]/.test(t)&&prefixed(t)
  if(!marked&&(mode==='demo'||/^[.>＞]/.test(t)))return toast('앞에 1호는 . 2호는 >'+(bots.length>2?' 3호는 !':'')+(bots.length>3?' 4호는 <':'')+(bots.length>4?' 5호는 %':'')+(bots.length>5?' 6호는 &':'')+'를 한 번 붙여 주세요')
  if(await send(marked?t:'대화:'+t,true))$('msg').value=''
}
addEventListener('keydown',e=>{
  if(e.isComposing||tape.active)return
  if(scene?.draft&&!bag.open&&!page&&!opened&&!e.target.closest('input,textarea')){
    if(e.key==='Escape'){scene.endDraft();paint();return}
    const d={ArrowLeft:[-1,0,0],ArrowRight:[1,0,0],ArrowUp:[0,0,-1],ArrowDown:[0,0,1],PageUp:[0,1,0],PageDown:[0,-1,0]}[e.key]
    if(d){e.preventDefault();scene.offsetDraft(scene.draft.delta.map((v,i)=>v+d[i]));return}
  }
  const toggle=/^(e|E|ㄷ)$/.test(e.key)&&!e.ctrlKey&&!e.metaKey&&!e.altKey
  const toss=/^[qQㅂㅃ]$/.test(e.key)&&!e.metaKey&&!e.altKey
  if(bag.open){
    if(toggle&&!e.repeat)bag.close()
    else if(toss&&!pressed){e.preventDefault();if(carry)discard(!e.ctrlKey);else drop(inspected,e.ctrlKey)}
    return
  }
  if(toss&&!$('room').hidden&&!e.target.closest('input')&&state.inventory?.selected!=null){e.preventDefault();return drop(groups.belt[state.inventory.selected],e.ctrlKey)} // 가방을 닫은 채면 손에 든 것을 버립니다.
  if(e.key==='Escape'){if(!$('pop').hidden)close();else if(!$('sheet').hidden)sheet(null);else{document.body.classList.remove('big');document.activeElement?.blur()}return}
  if($('room').hidden||e.target.closest('input')||e.ctrlKey||e.metaKey||e.altKey)return
  if(toggle&&!e.repeat){e.preventDefault();openBag(state.inventory?.selected)}
  else if(/^[1-5]$/.test(e.key))slots[e.key-1].click()
  else if(/^[vVㅍ]$/.test(e.key))nextView()
  else if(e.key==='t'||e.key==='T'||e.key==='ㅅ'){e.preventDefault();$('msg').focus()}
})
// 기록 -------------------------------------------------------------------------
let chatSession='',chatRows=[],chatMore=false,chatLoading=false,chatVersion=0
let lastSlice,lastMore,chatDb,chatWrites=Promise.resolve(),chatSaved=''
function database(){
  return chatDb??=new Promise((resolve,reject)=>{
    const r=indexedDB.open('ppadabot-chat-v1',1)
    r.onupgradeneeded=()=>r.result.createObjectStore('lines',{keyPath:['scope','id']})
    r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)
  })
}
async function persistChat(page,first,source){
  const db=await database()
  const write=rows=>new Promise((resolve,reject)=>{
    const tx=db.transaction('lines','readwrite')
    for(const row of rows)tx.objectStore('lines').put({...row,scope:page.scope})
    tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)
  })
  if(first){
    const old=await new Promise((resolve,reject)=>{
      const r=db.transaction('lines').objectStore('lines').getAll(IDBKeyRange.bound([page.scope,''],[page.scope,'\uffff']))
      r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)
    })
    for(let i=0;i<old.length;i+=40){
      if(chatSession!==page.session||source!==src)return
      if(!await source.restoreChat({scope:page.scope,rows:old.slice(i,i+40)}))throw Error()
    }
  }
  let p=page
  while(p?.rows.length&&p.session===chatSession&&source===src){
    await write(p.rows)
    if(!p.more||p.rows.some(r=>r.id===chatSaved)||!p.rows[0].id.startsWith(page.session))break
    p=await source.archive(p.rows[0].id)
  }
  chatSaved=page.rows.at(-1)?.id||chatSaved
}
function mergeChat(p){
  if(!p)return
  const first=chatSession!==p.session
  if(first){chatSession=p.session;chatRows=[];chatSaved='';chatMore=false}
  const latest=p.rows.at(-1)?.id
  if(!first&&latest===chatRows.at(-1)?.id&&p.rows[0]?.id===lastSlice&&p.more===lastMore)return
  lastSlice=p.rows[0]?.id;lastMore=p.more
  if(mode==='local'&&src?.restoreChat){
    const source=src
    chatWrites=chatWrites.then(()=>persistChat(p,first,source)).catch(()=>toast('기기 브라우저의 채팅 저장 공간을 확인해 주세요'))
  }
  const overlap=p.rows.some(v=>v.id===chatRows.at(-1)?.id)
  if(!overlap){chatRows=[];chatMore=p.more}
  else if(p.more&&chatRows.length<=p.rows.length)chatMore=true
  const existing=new Set(chatRows.map(r=>r.id))
  chatRows.push(...p.rows.filter(v=>!existing.has(v.id)))
  chatRows.sort((a,b)=>a.time.localeCompare(b.time)||a.id.localeCompare(b.id));chatVersion++
}
async function olderChat(e){
  e.stopPropagation()
  if(chatLoading||!chatRows.length)return
  const before=chatRows[0].id,el=$('log'),height=el.scrollHeight
  chatLoading=true
  try{
    const p=await src.archive(before)
    if(!p||p.session!==chatSession||before!==chatRows[0]?.id)return
    chatMore=p.more;chatRows.unshift(...p.rows);chatVersion++
    if(tab==='채팅'||tab==='서버'){logs();el.scrollTop=el.scrollHeight-height}
  }catch{toast('이전 채팅을 불러오지 못했습니다')}
  finally{chatLoading=false}
}
for(const t of ['전체','채팅','서버','명령','활동'])$('tabs').append(btn(t,()=>{tab=t;scrollNew=true;for(const b of $('tabs').children)b.setAttribute('aria-pressed',b.textContent===t);logKey='';logs()},'',{'aria-pressed':String(t===tab)}))
$('log').onclick=()=>{if(phone.matches&&!document.body.classList.contains('big')){document.body.classList.add('big');logKey='';logs();fit()}}
const two=n=>String(n).padStart(2,'0'),when=t=>{const d=new Date(t);return d.getFullYear()+'-'+two(d.getMonth()+1)+'-'+two(d.getDate())+' '+two(d.getHours())+':'+two(d.getMinutes())}
let scrollNew=true
const strolling=r=>/^(?:[.>]?\s*이동(?: -?\d+){2,3}|\(-?\d+, -?\d+, -?\d+\) 이동 중|이동 완료)$/.test(r.message) // 화면을 누를 때마다 쌓이는 기록
function logs(){
  // 채팅은 mergeChat에서 변경 번호를 올립니다. 좌표나 장비만 바뀐 경우 정렬과 중복 검사를 생략합니다.
  const signature=JSON.stringify([tab,chatVersion,chatMore,state.marks,state.history,state.events])
  if(logKey===signature)return
  // 전체 탭에서는 채팅에 이미 나온 말을 명령·활동 기록으로 한 번 더 보여 주지 않습니다.
  const said=new Map();if(tab==='전체')for(const r of chatRows){const k=String(r.message).replace(/\s+/g,'');said.set(k,[...(said.get(k)||[]),+new Date(r.time)])}
  const twin=r=>tab==='전체'&&(r.type==='command'&&r.message==='대화'||(r.type==='command'||r.type==='activity')&&(said.get(String(r.message).replace(/\s+/g,''))||[]).some(t=>Math.abs(t-new Date(r.time))<5000))
  const kindOf={명령:'command',활동:'activity'}[tab],told=chatRows.some(r=>r.channel==='서버'),talk=chatRows.map(r=>({...r,type:r.channel==='서버'?'server':'chat'})),rows=tab==='채팅'?talk.filter(r=>r.type==='chat'):tab==='서버'?[...talk.filter(r=>r.type==='server'),...(state.history||[]).filter(r=>r.type==='presence'&&(!told||r.message==='접속 중 확인'))].sort((a,b)=>a.time.localeCompare(b.time)):[...(kindOf?[]:talk),...(state.history||[]).filter(r=>kindOf||r.type!=='presence'||!told||r.message==='접속 중 확인').map(r=>({...r})),...(state.events||[]).map(e=>({time:e.time,type:'activity',message:e.text}))].reverse() // 같은 시각이면 먼저 적은 것이 위로
    .filter(r=>(!kindOf||r.type===kindOf)&&!twin(r)).sort((a,b)=>a.time.localeCompare(b.time)).filter((r,i,all)=>tab!=='전체'||!strolling(r)||!all[i+1]||!strolling(all[i+1])).slice(-120) // 전체 탭은 이어진 이동 기록 가운데 마지막만 보입니다.
  logKey=signature
  const log=$('log'),stick=scrollNew||log.scrollHeight-log.scrollTop-log.clientHeight<40||!log.childElementCount,today=new Date().toDateString()
  scrollNew=false
  const oldRows=new Map([...log.children].filter(el=>el.rowKey).map(el=>[el.rowKey,el]))
  const lines=[...((tab==='채팅'||tab==='서버')&&chatMore?[h('li',{},btn('이전 채팅 보기',olderChat,'small'))]:[]),...rows.map(r=>{
    const key=JSON.stringify([today,r.type,r.channel,r.time,r.name,r.message,badge(r.name,state.marks)])
    const existing=oldRows.get(key)
    if(existing){oldRows.delete(key);return existing}
    const d=new Date(r.time),clock=two(d.getHours())+':'+two(d.getMinutes()),t=h('time',{dateTime:r.time,title:d.toLocaleString('ko-KR')},d.toDateString()===today?clock:d.getMonth()+1+'/'+d.getDate()+' '+clock)
    const text=r.type==='presence'?({입장:'님이 들어왔습니다',퇴장:'님이 나갔습니다','접속 중 확인':'님이 접속해 있습니다'}[r.message]||' '+r.message):r.message
    const li=r.type==='server'?h('li',{className:r.name==='참여'?'presence':r.name==='사망'?'death':'server'},t,text):h('li',{className:r.type},t,r.type==='activity'?null:r.type==='presence'?badge(r.name,state.marks)+r.name:h('b',{},(r.channel&&r.channel!=='게임'?'['+r.channel+'] ':'')+badge(r.name,state.marks)+r.name),text)
    li.rowKey=key;return li
  }),...(rows.length?[]:[h('li',{className:'none'},'아직 기록이 없습니다')])]
  const keep=new Set(lines)
  for(const child of [...log.children])if(!keep.has(child))child.remove()
  for(let i=0;i<lines.length;i++)if(log.children[i]!==lines[i])log.insertBefore(lines[i],log.children[i]||null)
  if(stick)log.scrollTop=log.scrollHeight
}
// 상태 표시 --------------------------------------------------------------------
// 갑옷 칸은 체력 위, 입은 갑옷과 방패의 내구도는 허기 위에 둡니다. 도구의 내구도는 핫바 칸에 적습니다.
// 효과는 가리키거나 키보드로 선택한 동안에만 표시하고, 터치하면 잠시 보여 줍니다.
const wornTip=h('div',{id:'worn-tip',hidden:true,'aria-hidden':'true'})
let tipOwner=null,tipTimer=0
function hideWorn(b){
  if(b&&b!==tipOwner)return
  clearTimeout(tipTimer);tipOwner=null;wornTip.hidden=true
}
function showWorn(b,brief=false){
  clearTimeout(tipTimer);tipOwner=b;wornTip.textContent=b.tip;wornTip.hidden=false
  if(brief)tipTimer=setTimeout(()=>hideWorn(b),3800)
}
const worn=Array.from({length:5},()=>{
  const b=btn('',e=>showWorn(b,e.detail>0&&(e.pointerType==='touch'||!b.matches(':hover'))),'worn')
  b.onpointerenter=e=>{if(e.pointerType!=='touch')showWorn(b)}
  b.onpointerleave=()=>hideWorn(b)
  b.onfocus=()=>{if(b.matches(':focus-visible'))showWorn(b)}
  b.onblur=()=>hideWorn(b)
  b.onkeydown=e=>{if(e.key==='Escape')hideWorn(b)}
  return b
})
$('bars').prepend(h('div',{className:'vital',tabIndex:0},h('span',{},'방어력 ',h('b',{id:'armor-value'},'–')),h('div',{id:'armor',className:'bar',role:'img','aria-label':'방어력'})),h('i',{}),h('div',{id:'worn',role:'group','aria-label':'입은 갑옷과 방패의 내구도'},worn,wornTip))
$('hotbar').before(h('div',{id:'hand-magic',hidden:true})) // 손에 든 도구의 인챈트
function paintWorn(gear){
  if(!gear)hideWorn()
  $('worn').hidden=!gear
  if(gear)worn.forEach((b,i)=>{
    const it=gear[i],w=wearOf(it),key=JSON.stringify(it||null)
    b.say=gearNames[i]+' · '+(it?itemName(it.name)+(w?' · 내구도 '+w.long:'')+(magicOf(it).length?' · 인챈트 '+magicOf(it).join(', '):''):i<4?'안 입음':'빈손');putAttr(b,'aria-label',b.say)
    b.tip=b.say.replace(' · 인챈트 ','\n인챈트  ')
    if(tipOwner===b)putText(wornTip,b.tip)
    if(b.itemKey===key)return
    b.itemKey=key;b.classList.toggle('none',!it);b.classList.toggle('low',!!w?.low)
    b.replaceChildren(it?itemImage(it.name):icon(['helmet','chest','leggings','boots','shield'][i],{outline:true}),h('b',{},w?w.text:'–'))
  })
}
function bars(id,name,label,v,low=6){
  const n=Number.isFinite(v)?Math.max(0,Math.min(20,Math.ceil(v))):-1,b=$(id);if(b.n===n)return
  $(id+'-value').textContent=n<0?'– / 20':n+' / 20'
  b.parentElement.title=label+' '+$(id+'-value').textContent
  b.parentElement.classList.toggle('low',n>=0&&n<=low)
  b.n=n;b.setAttribute('aria-label',label+(n<0?' 확인 안 됨':' 20 중 '+n));b.replaceChildren(...Array.from({length:10},(_,i)=>icon(name,{part:n>=i*2+2?1:n===i*2+1?.5:0})))
}
const asks=askBoard({h,btn,send,select:manageRights,reject:rejectRequest,place:$('top')}),homes=houseBoard({h,btn,scene,toast,place:$('top'),
  prepare(){scene.cancelGesture();again=twice();clearTimeout(tapping);clearTimeout(steer);scene.chosen=null},
  ownerAt(){
    const name=state.players?.find(p=>p.owner)?.name||state.owner
    return name&&[...scene.people.values()].find(p=>p.kind==='player'&&!p.gone&&same(p.name)===same(name))?.at
  },
  async send(text){
    if(tape.active||mode==='watch'||!online||!state.connected||Date.now()-liveAt>6500){toast('실시간 연결을 확인해 주세요.');return false}
    try{
      // 모두 모드에서도 이 도면을 보여 준 봇에만 요청합니다.
      if(mode==='remote'&&cur?.v)await cur.v.command('>'+text)
      else await src.command('>'+text,false)
      return true
    }catch(e){toast(e.message||'보내지 못했어요.');return false}
  }
}),board=planBoard({h,btn,send,place:$('top')}),jobs=workBoard({h,btn,send,place:$('top')})
let lastSeq=''
function workSequence(){
  if(watchPage||!['remote','local'].includes(mode))return
  const key='pb.sequence.'+JSON.stringify([mode,slotId||bot.id,state.boxScope||state.worlds?.here||state.realm||''])
  const q=state.sequence
  try{
    if(q&&Array.isArray(q.labels)){
      const raw=JSON.stringify(q)
      if(lastSeq!==key+raw){localStorage.setItem(key,raw);lastSeq=key+raw}
      return q
    }
    const old=JSON.parse(localStorage.getItem(key))
    if(Array.isArray(old?.labels))return {...old,status:'마지막 기록 · '+old.status}
  }catch{return q}
}
function paint(motion=false){
  roadButton.hidden=mode==='watch'||tape.active||!!previewState
  const ok=online&&!!state.connected,here=(state.players||[]).some(p=>p.owner),off=!online?'빠다봇과 연결되지 않았습니다':isOff()?'빠다봇이 꺼져 있습니다. 설정에서 전원을 켜세요':!state.connected?'빠다봇이 아직 렐름에 없습니다':''
  const sw=powerControl,down=online&&isOff(),label=!online?'연결 끊김':down?'꺼짐':'켜짐'
  const cls=!online?'lost':down?'off':ok?'on':'busy';if(sw.className!==cls)sw.className=cls;if(sw.lastChild.textContent!==label){sw.lastChild.textContent=label;sw.setAttribute('aria-label','빠다봇 전원 '+label+(online?down?', 누르면 켭니다':', 누르면 끕니다':''))}
  putAttr(sw,'aria-pressed',online&&!down)
  if($('top').hidden!==down)$('top').hidden=down;document.body.classList.toggle('off',down);document.body.classList.toggle('creative',ok&&state.house?.creative===true);putText($('where').lastChild,mode==='watch'?(phone.matches?'위치 비공개':'비공개'):ok&&live.me?live.me.slice(0,3).map(v=>Math.floor(v+(v%1>.999?.001:0))).join(', '):'확인 중')
  putText($('action'),(mode==='demo'?'연습용 · ':'')+(ok?(live.act||'쉬는 중')+(live.prog?' '+live.prog[1]+'/'+live.prog[2]:''):online?state.state||'렐름 밖에 있음':'응답을 기다리는 중'))
  const noMeter=!ok||!live.prog;if($('meter').hidden!==noMeter)$('meter').hidden=noMeter;if(live.prog)$('meter').firstChild.style.width=Math.min(100,live.prog[1]/live.prog[2]*100)+'%'
  const fresh=ok&&Date.now()-liveAt<6500
  bars('armor','armor','방어력',ok?armorPoints(state.inventory?.gear):NaN,-1)
  bars('health','heart','체력',fresh?live.hp:NaN);bars('food','meat','허기',fresh?live.food:NaN)
  const progress=fresh&&Number.isFinite(live.xp)?Math.round(100*Math.max(0,Math.min(1,live.xp))):null
  const level=fresh&&Number.isFinite(live.level)?live.level:null
  putText($('bag-open'),level>0&&!state.house?.creative?level:'')
  $('xp').firstChild.style.width=(progress??0)+'%'
  const xp=progress===null?'경험치 확인 중':'레벨 '+level+' · '+progress+'%'
  if($('xp').title!==xp){$('xp').title=xp;putAttr($('xp'),'aria-label',xp)}
  if(!motion)paintInventory(ok)
  for(const s of slots){putText(s.count,state.bag?.[s.kind]??0);why(s,off)}
  for(const b of acts)why(b,off||(b.needOwner&&!here?(state.owner||'관리자')+'님이 렐름에 있을 때만 됩니다':''))
  why($('stop'),off);putText(peopleCount,(state.players||[]).length);const hideBoth=!many||mode!=='remote';if(bothButton.hidden!==hideBoth)bothButton.hidden=hideBoth
  if(!motion)jobs.paint(ok?state.works:null,{may:mode!=='watch'})
  if(!motion)board.paint(ok?state.plan:null,{may:mode!=='watch',small:phone.matches})
  const home=ok?houseState(state.house,live.zone,state.ask,live.act):null;homes.paint(home,{may:mode!=='watch'&&!tape.active})
  asks.paint(ok&&state.plan?.state!=='ask'&&!home?.ask&&!((state.house?.numbered||home?.mode==='see')&&/지을까/.test(state.ask?.text))?state.ask:null,{may:mode!=='watch'})
  away(ok)
}
function swapAccount(){
  if(state.connected&&state.build>=2026123004){
    if(state.accountMove)return confirm(state.accountMove+' 계정으로 교체 예약을 취소할까요?')&&send('계정 교체 취소')
    const tag=prompt('바꿀 Xbox 게이머태그를 입력하세요. 지금 하는 일이 끝나면 장비와 짐을 지정 상자에 넣고 로그아웃합니다. 새 Microsoft 로그인이 필요합니다.')
    if(tag===null)return
    if(!/^[\p{L}\p{N} #]{1,32}$/u.test(tag.trim())||tag.trim().toLowerCase()===state.account?.toLowerCase())return toast('다른 계정의 Xbox 게이머태그를 확인해 주세요.')
    return send('계정 교체 '+tag.trim())
  }
  if(confirm('빠다봇이 렐름에서 나가고, 봇의 Microsoft 계정으로 다시 로그인해야 합니다. 봇 전용 계정으로 로그인하세요. 바꿀까요?'))send('로그아웃')}
function why(b,text){if(b.why===text)return;b.why=text;if(text)b.setAttribute('aria-disabled','true');else b.removeAttribute('aria-disabled')}
let card=null
function away(ok){ // 렐름 밖일 때 가운데에 보여 줄 안내
  const down=online&&isOff(),key=ok||$('room').hidden?'':online?(down?'off':'out')+state.state+state.canEnter+state.realm+state.account+JSON.stringify([state.gate,state.worlds]):'dead'+mode
  if(card?.key===key||key&&typing(card))return
  const unfolded=!!card?.querySelector('.gate-fold')?.open;card?.remove();card=null
  const reborn=/다시 태어나는 중/.test(state.state||'') // 죽어서 다시 태어나는 몇 초 동안은 다른 렐름으로 가는 단추를 띄우지 않습니다(빠다씨 지시, 2026-12-29 01:12).
  if(!key)return
  card=h('div',{className:'card',id:'away'},...[down?[...switchCard(state.state||'빠다봇이 꺼져 있습니다',state.realm&&'켜면 “'+state.realm+'”에 들어갑니다.'),state.account&&h('p',{},'지금 봇 계정 · '+state.account),/계정|6015|인증|Xbox/.test(state.state||'')&&btn('봇 계정 바꾸기',swapAccount,'small')]
    :online?[h('p',{},state.state||'렐름 밖에 있습니다'),!reborn&&state.canEnter&&btn('지금 들어가기',()=>send(state.power?'켜기':'들어가'),'go')]
    :mode==='watch'?[h('p',{className:'say'},(many?bot.name+'가':'빠다봇이')+' 쉬는 중입니다'),h('p',{},'빠다봇이 들어오면 이 화면이 저절로 이어집니다.'),held&&!watchPage?btn('조작 화면으로',()=>unpeek(),'small'):h('a',{className:'button small',href:'control.html'},'관리자 로그인')]
    :mode==='local'?[h('p',{className:'say'},'빠다봇 프로그램이 완전히 꺼져 있습니다'),h('p',{},'갑자기 꺼졌다면 30초쯤 뒤 저절로 다시 켜집니다.'),h('p',{},'직접 켜려면 컴퓨터는 바탕화면의 빠다봇 아이콘을, 휴대폰은 홈 화면의 빠다봇 버튼을 누르세요. 켜지면 이 화면이 이어집니다.')]
    :[h('p',{className:'say'},(many?bot.name+'('+bot.phone+')를':'빠다봇이 도는 기기를')+' 찾고 있습니다'),h('p',{},'새 판을 설치하는 중이면 1분쯤 뒤 저절로 이어집니다. 계속 이러면 그 기기가 켜져 있고 인터넷에 연결돼 있는지 확인하세요.'),btn('다시 로그인',()=>{unstay();leave()},'small')],online&&!reborn?gateFold(unfolded||!!state.gate?.want||!!state.gate?.busy):null,down&&['watch','remote'].includes(mode)?pickBot('wide'):null].flat().filter(Boolean))
  card.key=key;$('room').append(card)
}
setInterval(()=>{if(liveAt&&Date.now()-liveAt>=6500){liveAt=0;paint()}},1000)
const tape=recorder({h,btn,scene,toast,onReturn:land=>{
  if(land)scene.setLand(land)
  if(state.connected&&live.me)scene.setLive(together(live),0,Date.now())
  scene.setCrates(crates(state.depot));paint()
}})
const sink={
  status(ok,text){
    online=ok;if(!ok){tape.reset();if(scene)scene.scanUntil=0;boxTool?.reset();survey?.reset();liveAt=0;state={...state,connected:false};if(text)state.state=text;if($('room').hidden){wizKey='';enter()}} // 준비 화면에서 끊겨도 이유를 보여 줍니다.
    paint()
  },
  state(s){
    mergeChat(s.chat)
    const fresh=!state.phase;if(s.skin)scene?.wear(s.skin);state=s;online=true;stale()
    if(!s.connected){tape.reset();if(scene)scene.scanUntil=0;liveAt=0;survey?.reset()}
    if(s.phase==='setup'||s.setup?.login)return wizard(s.setup) // 도는 중에 로그인이 풀려도 여기서 이어서 할 수 있습니다.
    if($('room').hidden)enter()
    const e=s.events?.[0],c=s.history?.find(r=>r.type==='command')
    if(e&&e.time!==lastEvent){
      // 여러 줄이 한꺼번에 와도 봇이 한 말을 놓치지 않습니다. 방금 시킨 말의 대답은 화면 가운데에도 띄웁니다(빠다씨 지시, 2026-12-27 16:44).
      const news=!fresh&&lastEvent?s.events.slice(0,Math.max(1,s.events.findIndex(v=>v.time<=lastEvent)<0?s.events.length:s.events.findIndex(v=>v.time<=lastEvent))).filter(v=>v.say).reverse():[]
      if(news.length){scene?.say('me',news.at(-1).text);if(asked&&Date.now()-asked.at<60000){toast((many?bot.name+' · ':'')+news.slice(-2).map(v=>v.text).join(' '),7000);if(Date.now()-asked.at>1500)asked=null;clearTimeout(askedTimer)}}
      lastEvent=e.time
    }
    if(c&&c.time!==lastTalk){if(!fresh&&lastTalk&&scene)for(const [k,p] of scene.people)if(p.kind==='player'&&p.name===c.name)scene.say(k,c.message);lastTalk=c.time}
    if(s.sequence)workSequence()
    if(s.deathInfo&&s.deathInfo.time!==deathSeen){if(deathSeen!==''&&!fresh)toast('죽었다가 다시 태어났습니다. 설정에서 그 자리의 지도를 볼 수 있습니다');deathSeen=s.deathInfo.time;picture=''}else if(!s.deathInfo&&deathSeen==='')deathSeen=0
    if(scene&&!tape.active){scene.botName=mode!=='demo'&&s.tag||s.name;scene.botRank=many?rankOf(bot.id):slotId?rankOf(slotId):rank(s.tag,s.marks);scene.rank=(n,id)=>id?rankOf(id):rank(n,s.marks);const v=s.inventory;scene.held=v?.hotbar?.[v.selected]?.name||null;scene.gear=v?.gear||null;scene.setCrates(s.connected?crates(s.depot):[])}
    if(!tape.active)redrawBox()
    logs();paint();refresh()
  },
  live(l,gap,at){liveAt=Date.now();live=l;if(state.connected){
    const joined=together(l,!tape.active)
    // PC에서는 별도 녹화기가 기록하므로 브라우저가 매번 지형과 개체를 복사할 필요가 없습니다.
    if(!pcReplay())tape.record(JSON.stringify([mode,slotId||bot.id,state.worlds?.here||state.realm,l.dim]),joined)
    if(!tape.active)scene?.setLive(joined,gap,at)
  }paint(true)},
  look(v){if(v.wide&&tape.active)return;return scene?.learn(v)},
  land(l){if(pcReplay())scene?.setLand(l);else tape.land(l)},
  note(text){toast(text)},speak(text){scene?.say('me',text)},
  death(d){if(/^[A-Za-z0-9+/=]+$/.test(d?.image||'')){picture='data:image/png;base64,'+d.image;refresh(true)}else toast('저장된 사망 지도가 없습니다')}
}
// 지금 몇 명이 보고 있는지. 조작실에만 보이고, 관람실은 자기가 왔다는 것만 알립니다.
let here=null
const crowd=h('p',{id:'crowd',className:'dark',hidden:true,role:'status'})
if(!watchPage)$('top').append(crowd)
function greetHere(){
  if(here||localPanel||mode==='demo')return
  try{here=new Here(()=>mode==='watch'&&!held?'watch':'control',n=>{
    const all=n.control+n.watch;crowd.hidden=!all
    crowd.replaceChildren(h('b',{},all+'명'),' 보는 중',h('small',{},' 조작 '+n.control+' · 관전 '+n.watch));crowd.title='조작실을 연 사람 '+n.control+'명, 관람실에서 보는 사람 '+n.watch+'명'
  })}catch{}
}
function enter(){greetHere();$('gate').hidden=true;$('gate').replaceChildren();if(many||localPanel)$('top').append(botBar);$('room').hidden=false;backdrop(false);if(scene){scene.spin=0;if(groupAvailable()&&savedGroup())scene.groupView();else scene.show(seat);paintGroup();scene.dress(armored)}fit()}

// 옆 판: 사람과 설정 -------------------------------------------------------------
let page=null,pageKey='',remote=null
const num=n=>Number(n||0).toLocaleString('ko-KR')
// 누구나 명령: 관리자가 게임에 있어도 권한 없는 사람의 말을 듣습니다. 설정과 사람 창에 같은 스위치를 둡니다.
let naming=false // 관리자 게이머태그를 넣는 칸을 열었는지. 누구나 명령을 끌 때만 씁니다(빠다씨 지시, 2026-12-27).
const bossRow=()=>{
  const r=state.rights;if(!r||r.named===undefined||mode==='watch'||r.open&&!naming)return null
  if(!naming)return h('div',{className:'setting-line'},h('div',{},h('b',{},'관리자'),h('small',{},r.named?state.owner:'아직 안 넣음')),btn(r.named?'바꾸기':'넣기',()=>{naming=true;refresh(true)},'small'))
  const tag=h('input',{maxLength:32,required:true,autocomplete:'off',autocapitalize:'none',spellcheck:false,'aria-label':'내 게이머태그',placeholder:'내 게이머태그'})
  return h('form',{on:{submit:e=>{e.preventDefault();const v=tag.value.trim();if(!v)return;naming=false;tag.blur();send('관리자 이름 '+v);refresh(true)}}},h('p',{},'누구 말만 들을지 게이머태그를 넣으세요. 저장해 두고 다시 묻지 않습니다.'),tag,h('div',{className:'row'},h('button',{className:'go'},'저장하기'),btn('취소',()=>{naming=false;refresh(true)})))
}
function accessRows(){
  const rows=[{id:bot.id,state,on:online}]
  if(mode==='remote'&&many)for(const [id,f] of feeds)if(id!==bot.id)rows.push({id,state:f.state,on:f.on&&Date.now()-f.got<12000})
  return rows
}
async function accessCommand(world,id,op,name){
  const target=accessRows().find(r=>r.id===id)
  if(!target?.on||target.state?.boxScope!==world||!target.state?.connected||tape.active||!['remote','local'].includes(mode))throw Error()
  const t='>권한선택 '+JSON.stringify({world,id,op,name})
  const ok=id===bot.id?await src.command(t,false):await (await side(id)).command(t)
  if(ok===false)throw Error()
}
function rejectRequest(name){
  const id=bot.id,scope=state.boxScope
  return accessCommand(scope,id,'drop',name).then(()=>toast('요청을 거절했어요.')).catch(()=>toast('접속 상태를 확인하세요.'))
}
function manageRights(name){
  const world=state.boxScope,start=bot.id
  if(!state.accessId||!world||!online||!state.connected||tape.active||!['remote','local'].includes(mode))return toast('최신판 봇의 실시간 조작실에서 설정하세요.')
  chooseAccess(name,{h,btn,toast,world,realm:state.realm||'현재 서버',local:mode==='local',rows:()=>start===bot.id&&state.boxScope===world?accessRows():[],submit:(id,op,tag)=>accessCommand(world,id,op,tag)})
}
const flipOpen=()=>{if(state.rights.open&&state.rights.named===false){naming=true;refresh(true)}else{naming=false;send('누구나 명령 '+(state.rights.open?'끄기':'켜기'))}}
const everyone=()=>state.rights?.open===undefined||mode==='watch'?null:h('div',{className:'setting-line'},h('div',{},h('b',{},'누구나 명령'),h('small',{},state.rights.open?'권한 없어도 시킬 수 있음':'관리자와 권한 받은 사람만')),btn(state.rights.open?'켜짐':'꺼짐',flipOpen,state.rights.open?'go small':'small',{role:'switch','aria-checked':String(state.rights.open),'aria-label':'누구나 명령'}))
// 접속 칸. 옆 판, 꺼져 있을 때의 안내, 로그인하고 렐름을 고르는 화면이 함께 씁니다.
const gateKit=()=>gateForms(state,{h,btn,send,toast,scope:mode==='local'?slotId:bot.id,confirm:t=>confirm(t),busy:()=>!!state.connected&&!!(live.zone||live.prog||live.dig||live.act&&!/^(대기 중|정지 중|산책 중)$/.test(live.act))})
const gateFold=(open=false)=>state.gate&&mode!=='watch'&&mode!=='demo'?h('details',{className:'gate-fold',open},h('summary',{},'초대 링크나 친구 맵으로 바로 들어가기'),...gateKit()):null
const typing=root=>root?.contains(document.activeElement)&&document.activeElement.matches('input')
const pages={
  gate(){return ['자동 접속',...(online?gateKit():[h('p',{},'빠다봇이 도는 기기를 찾는 중입니다. 연결되면 여기에 칸이 나옵니다.')])]},
  depot(){return depotPage(online&&state.connected?state.depot:null,{h,btn,send,itemImage,itemName,may:mode!=='watch',redraw:()=>refresh(true)})},
  people(){
    const f=state.friends,list=state.players||[],name=h('input',{maxLength:32,autocomplete:'off','aria-label':'게이머태그',placeholder:'게이머태그'})
    if(mode==='watch')return ['사람',h('h3',{},'지금 렐름에 있는 사람'),list.length?h('ul',{},list.map(p=>h('li',{},h('span',{},p.name,p.owner&&h('small',{},'관리자'))))):h('p',{},'빠다봇 말고는 아무도 없습니다'),h('p',{},'다른 사람의 이름은 관람실에 보이지 않습니다. 말을 걸면 질문이 GPT로 전송되니 개인 정보는 적지 마세요.')]
    return ['사람',h('h3',{},'지금 렐름에 있는 사람'),list.length?h('ul',{},list.map(p=>h('li',{},h('span',{},p.name,p.owner?h('small',{},'관리자'):p.may&&h('small',{},'명령 가능')),!p.owner&&!p.ally&&state.rights&&btn(p.may?'권한 관리':'명령 권한 주기',()=>manageRights(p.name),'small'+(p.may?'':' go')),f?.can&&btn('친구 추가',()=>send('친추 '+p.name),'small')))):h('p',{},'빠다봇 말고는 아무도 없습니다'),
      state.rights?.asks?.length?h('h3',{},'명령 권한 요청'):null,state.rights?.asks?.length?h('ul',{},state.rights.asks.map(n=>h('li',{},h('span',{},n),btn('봇 선택',()=>manageRights(n),'small go'),btn('거절',()=>rejectRequest(n),'small')))):null,
      ...(state.rights?.list||[]).filter(n=>!list.some(p=>p.name===n)).map(n=>h('div',{className:'setting-line'},h('span',{},n+' · 오프라인'),btn('권한 관리',()=>manageRights(n),'small'))),
      state.connected&&h('p',{},'관리자'+(state.rights?.list?.length?'와 권한을 받은 '+state.rights.list.join(', ')+'님':'')+'의 명령을 먼저 듣습니다. 다른 사람이 게임에서 “'+markOf(bot.id)+'권한 요청”이라고 하면 여기와 채팅으로 물어봅니다.'),
      everyone()&&h('h3',{},'누구 말을 들을까'),everyone(),bossRow(),
      state.rights?.guests!==undefined&&h('h3',{},'내가 게임에 없을 때'),state.rights?.guests!==undefined&&h('div',{className:'setting-line'},h('div',{},h('b',{},'다른 사람 명령 듣기'),h('small',{},'시켜 둔 일을 끝낸 뒤, 게임 안 사람과 로그인한 관전자')),btn(state.rights.guests?'켜짐':'꺼짐',()=>send('나 없을 때 다른 사람 말 '+(state.rights.guests?'듣지 마':'들어')),state.rights.guests?'go small':'small')),
      state.rights?.linked?.length?h('h3',{},'사이트에 연결된 플레이어'):null,state.rights?.linked?.length?h('ul',{},state.rights.linked.map(n=>h('li',{},h('span',{},n),btn('끊기',()=>send(n+' 연결 끊어'),'small')))):null,
      h('h3',{},'친구 추가'),h('p',{},f?.can?'빠다봇의 Xbox 계정으로 친구 요청을 보냅니다. 상대가 수락하면 친구가 됩니다.':'빠다봇이 로그인하면 쓸 수 있습니다.'),
      f?.can&&h('form',{on:{submit:async e=>{e.preventDefault();const v=name.value.trim();if(v&&await send('친추 '+v))name.value=''}}},name,h('button',{className:'go'},'요청')),
      f?.can&&h('h3',{},'받은 친구 요청'),f?.can&&(f.pending?f.pending.length?h('ul',{},f.pending.map(n=>h('li',{},h('span',{},n),btn('수락',()=>send('친추 수락 '+n),'small go')))):h('p',{},'받은 요청이 없습니다'):null),f?.can&&btn(f.pending?'다시 확인':'확인하기',()=>send('친추 목록'),'small'),f?.note&&h('p',{},f.note)]
  },
  guest(){
    const boss=state.owner||'관리자',go=async()=>{try{await leaveForGoogle('',true)}catch{toast('이 브라우저에서는 구글 로그인을 쓸 수 없습니다. 다른 브라우저로 열어 보세요')}}
    if(!line)return ['로그인하고 시키기',h('p',{},(state.open?'지금은 누구나':boss+'님이 게임에 없을 때')+' 빠다봇에게 일을 시킬 수 있어요. 이 서버에서 노는 사람만 돼요.'),btn('Google로 로그인',go,'wide go'),h('p',{},'로그인하면 번호가 나와요. 그 번호를 게임 채팅에 한 번 치면 끝이에요. 구글 주소는 저장하지 않아요.')]
    const out=btn('로그아웃',()=>guestOut(),'wide'),me=line.me
    if(!me)return ['로그인하고 시키기',h('p',{role:'status'},'빠다봇에게 확인하는 중이에요. 빠다봇이 꺼져 있으면 기다려야 해요.'),out]
    if(!me.name)return ['게임 계정 연결',h('p',{},'진짜 플레이어인지 확인할게요. 게임에 들어가서 채팅에 아래 글자를 그대로 쳐 주세요. 10분 안에 치면 돼요.'),h('output',{className:'key'},linkWord(bot)+(me.code||'······')),h('p',{role:'status'},'기다리는 중이에요. 치면 이 화면이 저절로 바뀌어요.'),out]
    return [me.name+'님',h('p',{},(state.open?'지금은 언제든':boss+'님이 게임에 없을 때')+' 시킬 수 있어요. '+boss+'님이 시켜 둔 일이 있으면 그것부터 끝내고 해요.'),h('p',{},'아래 입력창에 “'+markOf(bot.id)+'철 3개 캐와”처럼 써도 돼요. 상자에서 꺼내기, 물건 주기, 설정 바꾸기는 안 돼요.'),h('div',{className:'stack'},['나무 8개 캐와','돌 16개 캐와','농사해','떨어진 거 주워','멈춰'].map(t=>btn(t,()=>send(t)))),out]
  },
  more(){
    const out=['설정']
    const seq=workSequence()
    if(seq)out.push(h('div',{className:'say'},h('b',{},'작업 순서 · '+seq.status),...seq.labels.map((s,i)=>h('div',{style:i===seq.index?'color:#ffdf53':''},(i+1)+'. '+s))))
    const row=(name,hint,action)=>h('div',{className:'setting-line'},h('div',{},h('b',{},name),h('small',{},hint)),action)
    const group=h('div',{className:'setting-list'})
    if(mode!=='watch')group.append(row('봇 전원',isOff()?'눌러서 렐름에 접속':'눌러서 렐름에서 나가기',powerControl))
    if(mode==='remote'&&state.phase)group.append(row('봇의 판',old()?'새로 가르친 말을 못 알아들을 수 있음':'다른 봇과 같은 최신 판',h('b',{style:'text-align:center;color:'+(old()?'#ff8a7a':'#8fd694')},old()?'옛날 판':'최신')))
    // 리플레이는 조작실·건축실과 따로 둔 공개 페이지에서 봅니다(빠다씨 지시, 2026-12-29 03:56). 누구나 볼 수 있고 명령은 못 합니다.
    // /replay/는 녹화 PC의 지난 7일 전체를 중계로 보여 주고, /ppada-replay/는 PC가 꺼져 있어도 열리는 고른 장면 모음입니다.
    if(pcReplay()&&held&&!watchPage&&!previewState){mapAccess();group.append(row('비공개 탐색','녹화 PC에서만 표시 · 조작실 안에서 보려면 로컬 네트워크 접근 허용',h('div',{className:'private-links'},btn('지도 열기',()=>openPrivate(),'small go'),btn('여기서 보기',()=>openPrivate(true),'small'))))}
    group.append(row('리플레이','지난 7일 다시보기 · 녹화 PC가 켜져 있을 때 · 서버 전용 링크 필요',publicReplay('button small go')))
    if(mode!=='watch')group.append(row('고른 장면 모음','PC가 꺼져 있어도 열리는 짧은 공개 녹화',h('a',{className:'button small',href:clipURL(),target:'_blank',rel:'noopener noreferrer'},'장면 모음 ↗')))
    group.append(h('div',{className:'setting-line replay-entry'},pcReplay()
      ?h('a',{className:'button small',href:'http://127.0.0.1:18786/#'+bot.id,target:'_blank',rel:'noopener noreferrer'},'이 PC의 7일 녹화 ↗')
      :btn('이 탭에서 90초 되감기',rewind,'small')))
    paintGroup()
    if(groupAvailable())group.append(row('통합 시야','같은 월드와 차원의 봇을 선으로 잇고 가운데를 따라갑니다.',groupButton))
    group.append(row('시점','눌러서 전환 · V',viewButton),
      row('지도',watchPage?'봇과 사람, 몹의 자리를 위에서 봄':'땅이나 사람 표시를 두 번 눌러 이동',mapButton),
      row('갑옷 보이기','끄면 갑옷 대신 스킨이 보임',armorButton),
      row('접속자',mode==='watch'?'접속 인원 확인':'친구와 명령 권한 관리',peopleControl))
    if(roadEnabled&&mode!=='watch')group.append(row('길 그리기','주변을 읽어 어울리는 길을 추천',btn('길 그리기',sketchRoad,'small go',{id:'b-road'})))
    if(everyone())group.append(...[everyone(),bossRow()].filter(Boolean))
    if(mode!=='watch'&&mode!=='demo'){
      group.append(row('빠다 건축실','건축 도면과 내 도면을 입체로 보고 봇에게 짓게 하기',h('a',{className:'button small',href:'https://ppadaovo.github.io/ppada-build/',target:'_blank',rel:'noopener noreferrer'},'건축실 열기 ↗')),
        row('빠다 건축소','손님이 보는 주문·결제 화면 (체험판)',h('a',{className:'button small',href:'https://ppadaovo.github.io/ppada-shop/',target:'_blank',rel:'noopener noreferrer'},'건축소 열기 ↗')))
    }
    out.push(group)
    if(mode==='watch')return [...out,held&&!watchPage?btn('조작 화면으로 돌아가기',()=>unpeek(),'wide go'):btn('관리자 로그인',()=>location.assign('control.html'),'wide')]
    if(mode==='demo')out.push(btn('내 빠다봇에 연결',()=>leave(),'wide'))
    out.push(h('h3',{},'마지막 사망 지도'))
    if(!state.deathInfo)out.push(h('p',{},'저장된 사망 지도가 없습니다.'))
    else{
      out.push(h('p',{},when(state.deathInfo.time)+(state.deathInfo.action?' · '+state.deathInfo.action:'')))
      if(picture)out.push(h('img',{src:picture,alt:'사망한 자리의 지형 지도'}),h('a',{className:'button small',href:picture,download:'ppadabot-death.png'},'지도 저장'))
      else out.push(btn('지도 보기',()=>src.death(),'small'))
    }
    if(mode!=='demo')out.push(btn('렐름 및 연결 설정',()=>sheet('connection'),'wide'))
    return out
  },
  connection(){
    const out=['렐름 및 연결 설정']
    if(remote){
      out.push(h('h3',{},'다른 기기에서 조작'),h('p',{},remote.on?(remote.relays?'켜져 있습니다. 보고 있는 브라우저 '+remote.viewers+'개':'중계 서버에 연결하는 중입니다'):'다른 기기에서 조작하려면 켜세요.'))
      if(remote.on)out.push(h('p',{},'관리실에서 연결 키를 입력하세요.'),remote.shown?h('output',{className:'key'},remote.key):null)
      out.push(h('div',{className:'row'},btn(remote.on?'끄기':'켜기',()=>setRemote(remote.on?'off':'on'),remote.on?'':'go'),remote.on&&btn(remote.shown?'키 숨기기':'키 보기',()=>{remote.shown=!remote.shown;refresh(true)}),remote.on&&btn('새 키로 바꾸기',()=>{if(confirm('지금 연결된 다른 기기가 모두 끊기고 새 키를 넣어야 합니다. 바꿀까요?'))setRemote('new')})))
      const mail=h('input',{type:'text',inputMode:'email',autocomplete:'off',autocapitalize:'none',spellcheck:false,maxLength:100,required:true,'aria-label':'구글 계정 주소',placeholder:'name@gmail.com'})
      out.push(h('h3',{},'구글 로그인'),remote.google?h('p',{},remote.google+' 계정만 연결 키 없이 들어올 수 있습니다.'):h('p',{},'등록한 계정으로 연결 키 없이 로그인합니다.'),
        remote.google?btn('구글 로그인 끄기',()=>{if(confirm('이제 구글로는 들어올 수 없습니다. 끌까요?'))setGoogle('')}):h('form',{on:{submit:e=>{e.preventDefault();setGoogle(mail.value.trim())}}},mail,h('button',{className:'go'},'켜기')))
    }
    if(mode!=='demo'&&state.phase!=='setup'){
      const w=state.worlds,shut={invite:'초대 전용이라 못 들어감',version:'게임 버전이 다름',full:'자리가 꽉 참',closed:'닫힘'}
      if(w)out.push(h('h3',{},'친구가 연 맵'),h('p',{},w.visit?'지금 친구 맵에 와 있습니다.'+(w.home?' 맵이 닫히면 “'+w.home+'”으로 돌아갑니다.':''):'봇 계정의 친구가 열어 둔 개인 맵에 들어갑니다. 그동안 렐름에서는 나옵니다.'),
        w.list.length?h('ul',{},w.list.map((m,i)=>h('li',{},h('span',{},m.name,h('small',{},m.host+'님 · '+(shut[m.block]||m.n+'/'+m.max+'명'))),!m.block&&btn('들어가기',()=>{if(confirm('하던 일을 멈추고 '+m.host+'님의 “'+m.name+'” 맵으로 갈까요?'))send((i+1)+'번 맵으로 가')},'small go')))):null,
        h('div',{className:'row'},btn('친구 맵 찾기',()=>send('친구 맵')),w.visit&&w.home&&btn('렐름으로 돌아가기',()=>send('렐름으로 돌아가'),'go')))
      out.push(h('h3',{},'렐름과 계정'),state.realm&&h('p',{},'지금 '+(state.worlds?.visit?'들어간 맵은':'고른 렐름은')+' “'+state.realm+'”입니다. '),state.account&&h('p',{},'봇 계정 · '+state.account),h('div',{className:'row'},
        btn('자동 접속 탭 열기',()=>sheet('gate'),'go'),state.power&&btn('다른 렐름 고르기',()=>{if(confirm('하던 일을 멈추고 렐름을 다시 고를까요?'))send('렐름 바꾸기')}),
        state.power&&btn(state.accountMove?'교체 예약 취소 · '+state.accountMove:'봇 계정 바꾸기',swapAccount),
        btn('프로그램 완전히 끄기',()=>{if(confirm('조작실까지 끌까요? 다시 켜려면 빠다봇이 도는 기기에서 직접 켜야 합니다. 렐름에서만 나오게 하려면 전원 버튼을 누르세요.'))send('종료')})))
    }
    return out.filter(Boolean)
  }
}
function sheet(name){page=name;pageKey='';$('sheet').hidden=!name;document.body.classList.toggle('side',!!name);if(name){close();document.body.classList.remove('big');refresh(true);$('sheet').scrollTop=0}fit()}
function refresh(force){
  if(!page)return
  if(!force&&$('sheet').contains(document.activeElement)&&document.activeElement.matches('input'))return
  const key=JSON.stringify([page,page==='depot'&&state.depot,mode,online,state.gate,state.worlds,state.players,state.friends,state.rights,state.access,state.ai,state.deathInfo,state.connected,state.power,state.realm,state.phase,remote,picture.length]);if(key===pageKey&&!force)return
  pageKey=key;const [title,...body]=pages[page](),y=$('sheet').scrollTop,wide=!!$('sheet').querySelector('details[open]')
  $('sheet').replaceChildren(h('header',{},h('div',{className:'back-title'},page!=='more'&&page!=='depot'&&page!=='gate'&&btn('‹ 설정',()=>sheet('more'),'small'),h('h2',{},title)),btn('닫기',()=>sheet(null),'small')),...body.filter(Boolean));const d=$('sheet').querySelector('details');if(d&&wide)d.open=true;$('sheet').scrollTop=y
}
// 녹화한 PC의 별도 창에서만 재생합니다. 사이트는 녹화기 상태나 기록을 읽지 않습니다.
// 이 PC의 개인 도구와 별도 출처를 유지합니다. 조작실은 지도 내용이나 결과를 읽지 않습니다.
let privateView,privateAccess
function mapAccess(){
 if(!privateAccess&&pcReplay()&&held&&!watchPage)navigator.permissions?.query({name:'local-network-access'}).then(p=>{privateAccess=p}).catch(()=>{})
}
function endPrivate(){privateView?.remove();privateView=null}
function openPrivate(embed=false){
 if(!pcReplay()||!held||watchPage||previewState)return
 endPrivate()
 const href='http://127.0.0.1:18791/'
 if(embed!==true&&privateAccess?.state!=='granted'){window.open(href,'_blank','noopener,noreferrer');return}
 const panel=privateView=h('dialog',{className:'private-view','aria-label':'비공개 탐색'},
  h('div',{},h('b',{},'비공개 탐색'),h('a',{href,rel:'noopener noreferrer',target:'_blank'},'이 PC에서 따로 열기 ↗'),btn('닫기',endPrivate,'small')),
  h('iframe',{title:'개인 탐색 지도',referrerPolicy:'no-referrer',src:href}))
 panel.addEventListener('close',endPrivate,{once:true})
 document.body.append(panel);panel.showModal()
}
const pcReplay=()=>mode==='remote'&&/Windows/i.test(navigator.userAgent)
const replayBot=()=>{const id=Number(localPanel?slotId:bot.id);return [1,2,3,4,5,6].includes(id)?id:1}
// 공개 7일 리플레이(녹화 PC 중계). 조작실·건축실과 별개 폴더입니다.
const replayURL=()=>'https://ppadaovo.github.io/replay/#'+replayBot()
// 고른 장면 모음(정적 파일). PC가 꺼져 있어도 열립니다.
const clipURL=()=>'https://ppadaovo.github.io/ppada-replay/#'+replayBot()
function publicReplay(className='button'){
  return h('a',{className,href:replayURL(),target:'_blank',rel:'noopener noreferrer'},'리플레이 ↗')
}
function rewind(){sheet(null);close();tape.start()}
if(!watchPage)$('b-more').before(btn('리플레이',()=>window.open(replayURL(),'_blank','noopener,noreferrer'),'',{id:'b-replay',title:'서버별 리플레이를 새 창에서 열기'}))
$('b-more').onclick=()=>sheet(page?'': 'more')
$('menu').prepend(btn('창고',()=>sheet(page==='depot'?'':'depot'),'',{id:'b-depot',title:'들고 다니는 짐과 봇 상자'}))
if(!watchPage)$('menu').prepend(btn('자동 접속',()=>sheet(page==='gate'?'':'gate'),'',{id:'b-gate',title:'렐름 초대 링크, 친구 추가, 친구 맵'}))
if(watchPage)$('msg').maxLength=60
let setGoogle=()=>{},setRemote=()=>{},setAi=()=>{}

// 뒤에서 돌아가는 연습용 세계 ------------------------------------------------------
function wipe(keepWorld=false){scene?.penSession?.close();tape.reset();if(!scene)return;scene.spot=scene.sourceLand=null;if(!keepWorld)scene.memoryScope(null);scene.separate([]);boxTool?.reset();survey?.reset();scene.cancelGesture();scene.endDraft();scene.mapAt=null;scene.mapTool='';scene.noWide();scene.scanUntil=0;scene.setCrates([]);scene.land=null;scene.solid.n=scene.fluid.n=0;scene.others([]);scene.setZone(null);scene.people.clear();for(const l of scene.labels.values())l.remove();scene.labels.clear();scene.focus=null}
let show=null
function backdrop(on){
  if(!on){if(show){show.stop();show=null;wipe();src?.reload?.()}return} // 연습용 지형을 치우고 진짜 지형을 처음부터 받습니다.
  if(show||!scene)return
  // 다른 봇이 보고 있는 땅이 있으면 그것을 뒤에 보여 줍니다. 없을 때만 연습용 세계입니다.
  const f=many&&[...feeds.values()].find(f=>f!==cur&&f.on&&f.land&&f.live?.me)
  if(f){wipe();for(const v of f.looks.values())scene.learn(v);scene.setLand(f.land);const go=()=>{if(f.live)scene.setLive(f.live,500)},t=setInterval(go,500);go();scene.show('top');show={stop(){clearInterval(t)}};return}
  const s={status(){},state(){},live:(l,g)=>scene.setLive(l,g),look(){},land:l=>scene.setLand(l)};scene.people.clear();for(const l of scene.labels.values())l.remove();scene.labels.clear()
  show=new Demo(s);show.stop();scene.show('top');scene.spin=0
}
// 처음 준비: 로그인, 렐름, 관리자 --------------------------------------------------
let wizKey=''
// 준비 화면에서도 왼쪽 위의 봇 단추를 그대로 둡니다. 로그인 전인 봇을 골랐다가 다른 봇으로 못 돌아갔습니다(빠다씨, 2027-01-02 20:26: “다른 봇들 선택도 못하게 하고 그러면 어떡해”). 되돌리지 마세요.
const gateCard=(...kids)=>$('gate').replaceChildren(...(many&&feeds.size||localPanel?[botBar]:[]),...kids)
function wizard(w){
  if(bag.open)bag.close()
  $('room').hidden=true;$('gate').hidden=false;backdrop(true);sheet(null);document.body.classList.toggle('off',w?.power==='off')
  const note=!watchPage&&mode!=='watch'&&assignmentNote(localPanel?slotId:bot.id,state,w)
  const key=JSON.stringify([w,state.gate,state.worlds,note]);if(key===wizKey||wizKey&&typing($('gate').querySelector('.gate-fold')))return
  const unfolded=!!$('gate').querySelector('.gate-fold')?.open,same=wizKey&&JSON.parse(wizKey)[0]?.n===w?.n;wizKey=key
  if(!w)return gateCard(h('div',{className:'card'},h('p',{},'준비하는 중입니다')))
  const accountHint=note&&h('p',{className:'note'},note)
  if(w.power==='off')return gateCard(h('div',{className:'card',id:'away'},...switchCard(w.title,w.text),accountHint,!!w.more?.length&&h('div',{className:'more'},w.more.map(o=>btn(o.label,()=>send(o.value),'small'))),gateFold(unfolded)||''))
  const hint=h('p',{className:'warn'}),answer=async v=>{for(const b of $('gate').querySelectorAll('.card button'))b.disabled=true;try{await src.answer(w.n,v)}catch(e){hint.textContent=e.message;for(const b of $('gate').querySelectorAll('.card button'))b.disabled=false}}
  const kids=[w.step&&h('ol',{className:'steps','aria-label':w.step[1]+'단계 중 '+w.step[0]+'단계'},Array.from({length:w.step[1]},(_,i)=>h('li',{className:i<w.step[0]?'done':''}))),h('h1',{},w.title||'잠시만요'),w.text&&h('p',{},w.text)]
  if(accountHint)kids.splice(2,0,accountHint)
  if(w.login){
    const copy=btn('코드 복사',async()=>{try{await navigator.clipboard.writeText(w.login.code);copy.textContent='복사했습니다'}catch{copy.textContent='길게 눌러 복사하세요'}})
    kids.push(h('div',{className:'code'},w.login.code),h('p',{},'페이지가 코드를 물으면 위 코드를 넣으세요. 끝나면 저절로 다음으로 넘어갑니다. '+new Date(w.login.until).toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'})+'까지 쓸 수 있습니다.'),
      h('div',{className:'more'},h('a',{className:'button go',href:w.login.url,target:'_blank',rel:'noopener noreferrer'},'로그인 페이지 열기'),copy))
  }
  for(const n of w.notes||[])kids.push(h('p',{className:'note'},n))
  if(w.input){const i=h('input',{type:w.input.secret?'password':'text',maxLength:w.input.max||100,placeholder:w.input.placeholder||'',autocomplete:'off',required:true});kids.push(h('form',{className:'stack',on:{submit:e=>{e.preventDefault();if(i.value.trim())answer(i.value.trim())}}},h('label',{},w.input.label,i),h('button',{className:'go'},w.input.button||'다음')));if(!same)setTimeout(()=>i.focus(),50)}
  if(w.options)kids.push(h('div',{className:'stack'},w.options.map(o=>btn([h('span',{},o.label,o.hint&&h('small',{},o.hint))],()=>answer(o.value),'pick '+(o.main?'go':'')))))
  // 그만두면 꺼진 채로 기다리므로, 그만두기가 있는 화면에는 끄기를 따로 두지 않습니다.
  const more=(w.more||[]).map(o=>btn(o.label,()=>answer(o.value),'small'));if(state.power&&!w.more?.some(o=>o.value==='0'))more.push(btn([icon('power'),h('span',{},'끄기')],flip,'small'))
  if(more.length)kids.push(h('div',{className:'more'},more))
  // 여기서 링크나 이름을 넣으면 남은 질문은 건너뛰고 바로 들어갑니다.
  const fold=gateFold(unfolded||!!state.gate?.note||!!state.gate?.want);if(fold){fold.append(h('p',{},'여기에 넣으면 로그인을 이 휴대폰에 저장하고, 다음부터 묻지 않고 바로 들어갑니다.'));kids.push(fold)}
  kids.push(hint);gateCard(h('div',{className:'card'},...kids.filter(Boolean)))
}
// 연결 방식 세 가지 --------------------------------------------------------------
async function unlockLocal(){
  let key
  const fromLink=localHash.test(location.hash)
  if(fromLink){
    key=location.hash.slice(1)
    history.replaceState(null,'',location.pathname+location.search)
  }else{
    let session=null
    try{session=sessionStorage.getItem(localSession)}catch{}
    key=await recoverPanelKey({session})
  }
  if(key){
    try{sessionStorage.setItem(localSession,key)}catch{}
    return local(key,fromLink)
  }
  $('gate').hidden=false
  $('gate').replaceChildren(h('div',{className:'card'},h('h1',{},'빠다봇 조작실'),
    h('p',{},'빠다봇을 실행한 창에 표시된 조작실 접속 링크를 열어 주세요.')))
}
function local(key,fromLink){ // 빠다봇이 도는 기기에서 연 화면
  mode='local'
  let stopSharing
  const headers={'X-Miner':key},get=async p=>{
    const r=await fetch(p,{headers,signal:limit(4000)})
    if(r.status===403){
      stopSharing?.()
      try{sessionStorage.removeItem(localSession)}catch{}
      location.replace(location.pathname+location.search)
    }
    if(!r.ok)throw Error()
    return r.json()
  }
  const post=async(p,body,fail,wait=6000)=>{let r;try{r=await fetch(p,{method:'POST',headers,body,signal:limit(wait)})}catch{throw Error('빠다봇 프로그램이 응답하지 않습니다')}if(!r.ok)throw Error((await r.json().catch(()=>({}))).why||fail);return r.json()}
  let version=-1,at=0,misses=0
  let saving=false,saved='',warned=false
  const syncMemory=async()=>{
    if(saving)return
    saving=true
    try{
      let m=await get('/memory')
      if(!m)return
      if(!m.ready)m=await post('/memory',JSON.stringify({box:m.box,session:m.session,data:JSON.parse(localStorage.getItem(m.box)||'null')}),'경험 복구 실패')
      if(m?.ready&&saved!==m.session+':'+m.revision){
        localStorage.setItem(m.box,JSON.stringify(m.data))
        saved=m.session+':'+m.revision
      }
    }catch{if(!warned){warned=true;toast('이 브라우저에 학습 기록을 저장하지 못했어요')}}
    finally{saving=false}
  }
  syncMemory();setInterval(()=>{if(!document.hidden)syncMemory()},1600)
  setInterval(()=>{if(document.hidden)syncMemory()},15000)
  document.addEventListener('visibilitychange',syncMemory)
  const poll=async()=>{
    try{
      const snapshot=await get('/state')
      if(!stopSharing){
        stopSharing=sharePanelKey(key)
        if(fromLink)rememberPanelKey(key).catch(()=>{})
      }
      sink.state(snapshot);misses=0
    }catch{if(++misses>1)sink.status(false,'프로그램 꺼짐')}
  }
  src={reserve:t=>post("/reserve",t,"예비 인증 준비 실패"),beside:n=>get('/beside?n='+n),photo:v=>post("/photo",JSON.stringify(v),"사진 요청 실패",15000),archive:id=>get('/archive?before='+encodeURIComponent(id)),restoreChat:v=>post('/archive',JSON.stringify(v),'채팅 복구 실패'),command:t=>post('/command',t,'빠다봇이 받지 못했습니다').then(()=>{setTimeout(poll,120);setTimeout(poll,600)}),answer:(n,v)=>post('/answer',JSON.stringify([n,v]),'받지 못했습니다').then(()=>setTimeout(poll,100)),death:()=>get('/death').then(sink.death).catch(()=>toast('불러오지 못했습니다')),reload(){version=-1}}
  poll();setInterval(()=>{if(!document.hidden)poll()},1000)
  const met=new Set() // 이미 받은 스킨
  const beat=async()=>{
    if(!document.hidden&&state.connected)try{const r=await get('/live?v='+version),now=performance.now();if(r.world){version=r.v;sink.land(await unpack(r.world))}if(r.live){sink.live(r.live,now-at);for(const e of r.live.e||[])if(e[10]&&!met.has(e[10])){met.add(e[10]);get('/look?id='+e[10]).then(v=>sink.look(v.look),()=>met.delete(e[10]))}for(const g of [r.live?.zone?.g?.id,r.live?.far])if(g&&!met.has(g)){met.add(g);get('/look?id='+g).then(v=>v.look?sink.look(v.look):met.delete(g),()=>met.delete(g))}}at=now}catch{}
    setTimeout(beat,document.hidden?1200:scene?.budget?.light?500:400)
  };beat()
  const show=async()=>{try{const r=await get('/remote');if(r){remote={...r,shown:remote?.shown};refresh()}}catch{}}
  setGoogle=async mail=>{try{const r=await post('/google',mail,'구글 로그인을 바꾸지 못했습니다');remote={...r,shown:remote?.shown};refresh(true);toast(r.google?'이제 '+r.google+' 계정으로 들어올 수 있습니다':'구글 로그인을 껐습니다')}catch(e){toast(e.message)}}
  setRemote=async what=>{try{const r=await post('/remote',what,'원격 설정을 바꾸지 못했습니다');remote={...r,shown:what!=='off'};refresh(true)}catch(e){toast(e.message)}}
  setAi=async key=>{
    if(key!=='off')toast('키로 쓸 수 있는 무료 모델을 확인하는 중입니다')
    try{await post('/ai',key,'AI를 켜지 못했습니다',40000);toast(key==='off'?'AI 잡담을 껐습니다':'AI 잡담을 켰습니다');document.activeElement?.blur();await poll();refresh(true)}catch(e){toast(e.message)}
  }
  show();setInterval(()=>{if(!document.hidden&&page==='connection')show()},2500)
}
// 봇마다 화면 소식을 따로 받아 둡니다. 보고 있지 않은 봇의 지형과 상태도 갖고 있다가, 단추를 누르면 기다리지 않고 바로 바꿔 그립니다(빠다씨 지시, 2026-12-27).
const feeds=new Map();let cur=null
const stopFeeds=()=>{for(const f of feeds.values())f.stop?.();feeds.clear();cur=null;sides.forEach(s=>s.shut())}
// 렐름이 같아도 맵을 새로 갈면 다른 곳입니다. 봇이 보내는 맵 표식을 붙여 예전 땅과 섞이지 않게 합니다(빠다씨, 2027-01-01 22:38).
function mapOf(s){return /^[a-f0-9]{8}$/.test(s?.map||'')?'#'+s.map:''}
function feed(b){
  const f={b,on:null,text:'',looks:new Map()},mine=()=>cur===f;feeds.set(b.id,f)
  f.sink={
    status(ok,text){f.on=ok;f.text=text;if(mine())return sink.status(ok,text)},
    state(s){if(f.state&&(f.state.worlds?.here||f.state.realm)+mapOf(f.state)!==(s.worlds?.here||s.realm)+mapOf(s)){f.gen=(f.gen||0)+1;f.land=f.live=f.wide=null;if(mine())wipe()}
      if(s.skin)f.skin=s.skin;f.state=s;f.on=true;if(mine())return sink.state(s)},
    live(l,gap,at){if(f.live&&f.live.dim!==l.dim){f.wide=f.land=null;if(mine())wipe()}f.live=l;f.at=at;f.got=Date.now();if(mine())return sink.live(l,gap,at)},
    look(v){if(v.wide){f.wide=v;if(mine())return sink.look(v);return}f.looks.delete(v.id);f.looks.set(v.id,v);if(f.looks.size>40)f.looks.delete(f.looks.keys().next().value);if(mine())return sink.look(v)},
    land(l){f.land=l;if(mine())return sink.land(l)},
    note(t){if(mine())sink.note(t)},speak(t){if(mine())sink.speak(t)},death(d){if(mine())return sink.death(d)}
  }
  return f
}
// 같은 월드에 있는 다른 봇이 보는 땅과 사람, 동물까지 한 화면에 합칩니다(빠다씨 지시, 2026-12-27 19:30). 렐름 이름이 같고 서로의 접속자 명단에 있어야 같은 월드로 봅니다. 관람실은 봇마다 좌표를 다르게 숨겨 보내서 합치지 않습니다.
const same=n=>String(n||'').replace(/\s+/g,'').toLowerCase(),lastId=new Map()
const sees=(a,b)=>!!a?.players?.some(p=>same(p.name)===same(b.tag))
const sameWorld=(s,l,f,now=Date.now())=>!!(f.on&&f.live?.me&&l?.me&&now-f.got<12000&&s?.connected&&f.state?.connected&&(!mapOf(s)||!mapOf(f.state)||mapOf(s)===mapOf(f.state))&&(s.worlds?.here&&f.state.worlds?.here?s.worlds.here===f.state.worlds.here:s.realm&&s.realm===f.state.realm&&(sees(s,f.state)||sees(f.state,s)))&&(f.live.dim||'overworld')===(l.dim||'overworld'))
function seenScope(l){
  const id=state.worlds?.here||state.boxScope
  return (mode==='remote'||mode==='local')&&state.connected&&id&&l?.me&&!watchPage?
    JSON.stringify([mode,id+mapOf(state),l.dim||'overworld']):null
}
function mapScope(l){
  return mode==='watch'||!l?null:JSON.stringify([mode,(state.worlds?.here||state.realm||bot.id)+mapOf(state),l.dim||'overworld'])
}
function together(l,draw=true){
  if(!scene)return l
  const list=mode==='remote'&&many&&cur?[...feeds.values()].filter(f=>f!==cur&&sameWorld(state,l,f)&&!trailOnly(f.land,f.live.me,f.live.dim)):[];const peers=list.map(f=>({id:f.b.id,dim:f.live.dim,land:f.land,wide:f.wide||null,me:f.live.me}))
  const apart=mode==='remote'&&many&&cur?[...feeds.values()].filter(f=>f!==cur&&f.on&&f.live?.me&&f.land&&f.state?.connected&&Date.now()-f.got<12000&&!list.includes(f)).map(f=>({
    id:f.b.id,dim:f.live.dim,me:f.live.me,land:f.land,wide:f.live.far&&f.live.far===f.wide?.id?f.wide:null,scope:[(f.state.worlds?.here||f.state.realm)+mapOf(f.state),f.live.dim].join('/'),
    why:f.live.dim!==l.dim?'다른 차원':f.state.worlds?.here!==state.worlds?.here?'다른 월드':'별도 시야'
  })):[]
  const wide=cur?.wide||null // 새 땅을 받는 동안에도 받아 둔 땅을 그대로 보여 줍니다. 전에는 번호가 바뀔 때마다 지워서 땅이 사라졌다 나타났습니다(빠다씨, 2026-12-29 01:43). 월드나 차원이 바뀌면 f.wide가 비워집니다. 되돌리지 마세요.
  const world=mapScope(l)
  if(draw){
    scene.memoryScope(world,seenScope(l))
    if(scene.wideRequest&&!wide)scene.noWide()
    if(wide&&scene.wideRequest!==wide.id)scene.spread(wide)
    scene.others(peers)
    scene.pickBot=null
    scene.onTagPick=watchPage||mode!=='remote'?null:id=>{
      const target=bots.find(b=>b.id===id)
      if(!target||tape.active||!online||$('view').classList.contains('box-aim'))return
      if(scene.group){scene.show(seat);saveGroup(false)}
      swap(target)
    }
    scene.numbers=new Map([[state.tag,bot.id],...list.map(f=>[f.state.tag,f.b.id])])
    scene.separate(apart)
  }
  l={...l,team:{peers,wide,apart}}
  if(!list.length)return l
  const e=(l.e||[]).slice(),ids=new Set(e.map(v=>v[0])),names=new Set([same(state.tag)]);for(const v of e)if(v[1]==='player'){names.add(same(v[2]));lastId.set(same(v[2]),v[0])}
  const put=(v,k)=>{if(ids.has(v[0]))v=[k+':'+v[0],...v.slice(1)];ids.add(v[0]);e.push(v)}
  for(const f of list)for(const v of f.live.e||[])if(v[1]==='player'&&!lastId.has(same(v[2])))lastId.set(same(v[2]),v[0])
  for(const f of list){
    f.told??=new Set();for(const v of f.looks.values())if(!f.told.has(v.id)){f.told.add(v.id);scene.learn(v)}
    const n=same(f.state.tag),m=f.live.me
    const observed=e.find(v=>v[1]==='player'&&same(v[2])===n)
    if(observed&&m[6])e[e.indexOf(observed)]=[...observed.slice(0,12),m[6]]
    if(!names.has(n)){ // 멀리 있어서 내 봇에게는 안 보이는 다른 봇
      names.add(n);const g=f.state.inventory,skin='bot'+f.b.id;if(f.skin&&!f.told.has(skin)){f.told.add(skin);scene.learn({...f.skin,id:skin})}
      put([lastId.get(n)??skin,'player',f.state.tag,m[0],m[1],m[2],m[3],m[5]||0,m[3],m[4],f.skin?skin:0,g?[g.hotbar?.[g.selected],g.gear?.[4],...(g.gear||[]).slice(0,4)].map(v=>v?.name||'').join():0,m[6]],f.b.id)
    }
    for(const v of f.live.e||[]){
      if(v[1]==='player'){const k=same(v[2]);if(names.has(k))continue;names.add(k)}
      else if(e.some(q=>q[1]===v[1]&&q[2]===v[2]&&Math.hypot(q[3]-v[3],q[4]-v[4],q[5]-v[5])<(q[0]===v[0]?14:1.6)))continue // 두 봇이 함께 보는 동물
      put(v,f.b.id)
    }
  }
  return {...l,e}
}
// 받아 둔 것을 한꺼번에 화면에 옮깁니다.
function replay(f){
  if(cur!==f)tape.reset()
  cur=f;src=f.src;if(f.state)sink.state({...f.state,...(f.skin&&{skin:f.skin})});if(f.on!==true)sink.status(false,f.text||undefined)
  scene?.memoryScope(mapScope(f.live),seenScope(f.live));scene?.noWide();for(const v of f.looks.values())sink.look(v);if(f.land)sink.land(f.land);if(f.wide)sink.look(f.wide);if(f.live&&f.on&&Date.now()-f.got<6000)sink.live(f.live,500,f.at)
}
async function swap(b){
  if(b.id===bot.id)return
  // 아직 연결한 적 없는 봇을 누르면 보던 봇의 화면을 닫지 않고, 먼저 할 일을 알려 줍니다. 전에는 로그인 창으로 넘어가서 보던 봇까지 사라진 것처럼 보였습니다(빠다씨, 2026-12-27 11:14).
  if(mode==='remote'&&feeds.size&&!feeds.has(b.id)&&!await stayed(b.id).catch(()=>null))return hinted()?quietly(b):firstTime(b)
  if(!choose(b.id))return toast('이 브라우저는 고른 봇을 기억하지 못합니다. 시크릿 창이면 일반 창에서 열어 주세요')
  let f=feeds.get(b.id);if(!f&&mode==='remote'&&feeds.size){const keys=await stayed(b.id).catch(()=>null);if(keys)f=feeds.get(b.id)||remoteFeed(b,keys)}
  if(!f||!previewState&&mode==='watch'&&held&&!await stayed(b.id).catch(()=>null))return location.reload() // 아직 로그인한 적 없는 봇이면 로그인 화면으로 갑니다.
  const at=page;cur=null;src=null;wizKey='';backdrop(false);blank(true);bot=b;if(f.keys)held={keys:f.keys};else if(held)held={keys:await stayed(b.id)}
  paintBots();$('msg').placeholder=example();if(mode==='watch'){line?.stop();line=null;if(watchPage)guestBack();guestPaint()}
  replay(f);if($('room').hidden&&!state.setup)enter();if(at&&at!=='guest')sheet(at)
}
// 같은 휴대폰의 다른 봇 조작실로 이 화면이 직접 넘어갑니다.
async function reserveLogin(){
  if(!src?.reserve)return toast('기본 봇의 로컬 조작실에서 열어 주세요.')
  const box=h('dialog',{className:'spare-login'}),line=h('p'),code=h('strong'),buttons=h('div')
  const link=h('a',{href:'https://www.microsoft.com/link',target:'_blank',rel:'noopener noreferrer'},'Microsoft 로그인 열기')
  box.append(h('h3',{},'끊겼을 때만 이 폰에서 실행'),h('p',{},'예비로 맡을 봇을 고르세요. 로그인 후에도 평소에는 게임에 접속하지 않아요.'),buttons,line,code,link,btn('닫기',()=>box.close()))
  document.body.append(box)
  box.addEventListener('close',()=>box.remove())
  box.showModal()
  async function show(t=''){
    if(!box.open)return
    buttons.replaceChildren();link.hidden=true;code.textContent=''
    try{
      const s=await src.reserve(t)
      if(!box.open)return
      line.textContent=s.text||'이 폰에만 예비 로그인을 저장합니다.'
      if(s.busy){
        if(s.code){code.textContent=s.code+'  ';link.hidden=false}
        setTimeout(()=>show(),2400)
      }else for(const n of [1,2,3,4,5,6].filter(n=>n!==slotId&&!beside.map(Number).includes(n))){
        const saved=s.ready.includes(n)
        buttons.append(btn(n+'호'+(saved?' · 저장됨':''),()=>{if(!saved||confirm(n+'호 예비 로그인을 다시 설정할까요?'))show(String(n))},'small'))
      }
    }catch(e){line.textContent=e.message}
  }
  show()
}
async function goBeside(n){
  toast(n+'호 조작실로 가는 중이에요');for(let i=0;i<50;i++){const r=await src?.beside?.(n).catch(()=>null);if(r?.url)return location.assign(r.url);if(i===2)toast(n+'호가 꺼져 있어서 켜는 중이에요. 1분쯤 걸려요');await new Promise(v=>setTimeout(v,2000))}
  toast(n+'호가 켜지지 않았어요. Termux에 ppadabot '+n+'호라고 쳐 보세요')
}
let held=null // 관전자 화면을 보는 동안 간직하는 내 연결
function connect(keys){ // 다른 곳에서 연 화면
  held={keys};mode='remote';state={};cur=null;const f=remoteFeed(bot,keys);src=f.src;enter();cur=f;if(!many)return
  // 다른 봇의 화면도 미리 받아 둡니다. 로그인한 적이 있는 봇만 됩니다.
  for(const b of bots)if(b!==bot)stayed(b.id).then(k=>{if(k&&mode==='remote'&&!feeds.has(b.id))remoteFeed(b,k)}).catch(()=>{})
}
function remoteFeed(b,keys){
  const f=feed(b);f.keys=keys;let at=0
  const v=f.v=new Viewer(keys,{onstatus:f.sink.status,onstate:f.sink.state,ondeath:f.sink.death,onlook:f.sink.look,onlive:(l,made)=>{const now=performance.now();f.sink.live(l,now-at,made);at=now},onworld:async w=>{const gen=f.gen,L=await unpack(w);if(gen===f.gen)f.sink.land(L)}})
  const back=()=>{if(!document.hidden)v.pulse()};document.addEventListener('visibilitychange',back)
  f.src={photo:photo=>v.ask({t:"photo",photo}),archive:id=>v.archive(id),command:(t,typed)=>many?route(v,t,typed):v.command(t),answer:(n,x)=>v.answer(n,x),reload(){v.have={...v.have,w:-1}},death:()=>v.death().catch(e=>toast(e.message)),stop:stopFeeds};f.stop=()=>{document.removeEventListener('visibilitychange',back);v.stop()};return f
}
// 봇이 서로 다른 월드에 있어도 보고 있는 봇 말고 다른 봇에게도 시킬 수 있습니다. 다른 봇과의 연결은 시킬 때만 잠깐 엽니다.
const sides=new Map(),nameOf=id=>bots.find(b=>b.id===id)?.name
let both=false // 켜면 시키는 말이 두 봇에게 함께 갑니다.
const OWN=/^[.>＞]*\s*(?:가방칸|이동\s|여기|집|채굴장|계정 교체|로그아웃|종료|켜기|끄기|켜|꺼|들어가|나가|렐름|친구\s*맵|친추|학습)|권한|연결\s*끊|누구나|아무나/ // 그 봇에게만 맞는 말
async function side(id){
  const f=feeds.get(id);if(f?.v?.live)return f.v // 화면을 받아 두던 연결을 그대로 씁니다.
  let s=sides.get(id)
  if(!s){
    const keys=await stayed(id);if(!keys)throw Error(nameOf(id)+'에는 아직 들어간 적이 없습니다. '+nameOf(id)+' 단추를 눌러 한 번 로그인해 주세요')
    s={v:new Viewer(keys,{}),shut(){clearTimeout(s.timer);s.v.stop();sides.delete(id)}};sides.set(id,s)
  }
  clearTimeout(s.timer);s.timer=setTimeout(()=>s.shut(),25000)
  for(let i=0;i<90&&!s.v.live;i++){if(s.v.stopped)break;await new Promise(r=>setTimeout(r,100))}
  if(!s.v.live){s.shut();throw Error(nameOf(id)+'가 응답하지 않습니다. 켜져 있는지 확인하세요')}
  return s.v
}
async function route(v,t,typed){
  if(/^>(?:권한선택|상자규칙) /.test(t))return v.command(t)
  if(state.ask?.petition&&/^[.>＞!！<＜%％&＆]?\s*(?:응|예|네|승인|좋아|그래|아니|거절)\s*$/.test(t))return v.command(t)
  let c=typed?called(t,state.ironQuestion):null;if(both&&!c?.named&&!/^[.>＞]?도면(?:이동|확정) /.test(t)&&!OWN.test(t)&&!t.startsWith('>상자영역 ')&&!t.startsWith('>>'))c={ids:bots.map(b=>b.id),text:c?.text||t} // “둘 다”를 켜 두면 점과 >를 가리지 않고 둘 다에게 보냅니다.
  if(c&&/권한|누구나\s*명령|아무나\s*명령/.test(c.text)){
    if(c.ids.length!==1||c.ids[0]!==bot.id)throw Error('접속자 메뉴에서 같은 서버의 봇을 선택하세요.')
    return v.command(c.text)
  }
  if(c?.ids.length>1&&housing(c.text))c={ids:[c.ids.includes(bot.id)?bot.id:c.ids[0]],text:'.'+c.ids.length+'대로 '+c.text.replace(/^\s*[.>＞!！<＜%％&＆]\s*/,''),named:true}
  if(!c)return v.command(t)
  const done=await Promise.allSettled(c.ids.map(async id=>(id===bot.id?v:await side(id)).command(c.text))),bad=done.map((r,i)=>r.status==='rejected'?[c.ids[i],r.reason.message]:null).filter(Boolean)
  if(bad.length===done.length)throw Error(bad[0][1])
  const ok=c.ids.filter(id=>!bad.some(b=>b[0]===id));if(bad.length||!ok.includes(bot.id)||ok.length>1)toast((ok.length===bots.length&&ok.length>1?ALL:ok.map(nameOf).join())+'에게 시켰어요'+(bad.length?'. '+bad[0][1]:''))
}
function watch(){
  mode='watch';state={};cur=null
  for(const b of many?bots:[bot]){const f=feed(b),w=new Spectator(f.sink,unpack,b);f.src={command:(t,typed)=>w.command(t,typed,line),archive:async()=>null,answer(){},death(){},stop:stopFeeds};f.stop=()=>w.stop()}
  const f=feeds.get(bot.id);src=f.src;enter();cur=f
  if(watchPage)guestBack().then(()=>{if(location.hash==='#login'){history.replaceState(null,'','#watch');sheet('guest')}})
  guestPaint()
}
const guestBack=()=>guestStayed().then(v=>{if(v?.doors.includes(bot.door))guestOpen({...v,door:bot.door})})
// 관람실 로그인. 구글로 로그인하고 게임 채팅에 번호를 치면, 관리자가 게임에 없을 때 명령할 수 있습니다.
let line=null
const guestButton=btn('로그인',()=>sheet(page==='guest'?'':'guest'),'go',{id:'b-guest',title:'로그인하고 빠다봇에게 시키기'})
if(watchPage)$('b-more').before(guestButton)
function guestPaint(){
  if(mode!=='watch')return
  guestButton.textContent=line?.me?.name||(line?'연결하기':'로그인');guestButton.classList.toggle('go',!line?.me?.name)
  $('msg').placeholder=line?.me?.name?markOf(bot.id)+'나무 8개 캐와 또는 말 걸기':'말 걸기 또는 '+markOf(bot.id)+'인사해 줘';if(page==='guest')refresh(true)
}
function guestOpen(v){
  line?.stop();let was=null
  line=new GuestLine(v,{onme:me=>{const tag=JSON.stringify(me);if(tag===was)return;if(was&&me.name)toast(me.name+'님, 연결됐어요. 이제 시킬 수 있어요');was=tag;guestPaint()},ongone:async()=>{line=null;const rest=v.doors.filter(d=>d!==v.door);await (rest.length?guestStay(v.pair,rest).catch(()=>{}):guestLeave());guestPaint();toast('로그인이 풀렸어요. 다시 로그인해 주세요')}});guestPaint()
}
async function guestOut(){const l=line;line=null;await l?.ask({do:'bye'},3000).catch(()=>{});l?.stop();await guestLeave();guestPaint()}
function demo(){mode='demo';state={};backdrop(false);scene?.people.clear();const d=new Demo(sink);src={command:t=>d.command(t),inventory:t=>d.inventoryCommand(t),answer(){},death(){},stop:()=>d.stop()};enter();toast('핫바를 눌러 가방을 열어 보세요')}
// 관전자 화면 보기. 관리자가 아닌 사람이 서버별 관람실에서 보는 것을 같은 연결로 받아 그대로 그립니다. 명령은 보내지 않습니다.
function clearView(){endPrivate();scene?.memoryScope(null);src?.stop?.();src=null;blank()}
function blank(keepWorld=false){chatRows=[];chatSession='';chatMore=false;$('log').replaceChildren();document.body.classList.remove('off');state={};live={};online=false;lastEvent=lastTalk=logKey='';deathSeen='';picture='';sheet(null);close();wipe(keepWorld)}
const peekButton=btn('관전자 화면',()=>peek(),'',{id:'b-peek',title:'관리자가 아닌 사람이 보는 화면 보기'})
const peekBar=h('div',{id:'peek',className:'dark',hidden:true,role:'status'},h('b',{},'다른 사람이 보는 화면'),btn('조작 화면으로',()=>unpeek(),'go small'))
// 관리자 미리보기는 로그인한 봇의 현재 연결을 유지한다. 공유 주소에서는 별도의 월드 권한을 확인한다.
let previewState=null
const feedTabs=h('div',{className:'previewSeats',role:'group','aria-label':'관람할 봇'})
const previewLog=btn('채팅·행동',()=>{
 const open=document.body.classList.toggle('peekLog');previewLog.setAttribute('aria-expanded',String(open))
},'small')
peekBar.replaceChildren(feedTabs,previewLog,btn('조작 화면으로',()=>unpeek(),'small go'))
function listPreview(){
 if(!previewState)return
 const list=many?bots:[bot],key=list.map(b=>[b.id,b.id===bot.id,!!feeds.get(b.id)?.on]).join()
 if(previewState.key===key)return
 previewState.key=key
 feedTabs.replaceChildren(...list.map(b=>{
   const known=b.id===bot.id||!!feeds.get(b.id)?.on
   const node=btn(b.id+'호',async()=>{
     if(b.id!==bot.id&&feeds.get(b.id)?.on){await swap(b);listPreview()}
   },'small',{'aria-pressed':String(b.id===bot.id)})
   node.disabled=!known;node.title=known?b.name:'연결 대기';return node
 }))
}
function peek(){endPrivate();
 if(previewState)return
 if(tape.active)return toast('실시간 화면으로 돌아간 뒤 열어 주세요.')
 close();sheet('')
 previewState={mode,tab,armor:scene?.armor}
 mode='watch';document.body.classList.add('peek');peekBar.hidden=false;peekButton.hidden=true
 scene?.dress(false)
 $('tabs').children[1].click()
 previewLog.setAttribute('aria-expanded','false')
 listPreview();previewState.timer=setInterval(listPreview,1000)
}
function unpeek(){
 if(!previewState)return
 clearInterval(previewState.timer)
 const prev=previewState;previewState=null
 mode=prev.mode;peekBar.hidden=true;peekButton.hidden=false
 document.body.classList.remove('peek','peekLog')
 scene?.dress(prev.armor)
 ;[...$('tabs').children].find(x=>x.textContent===prev.tab)?.click()
 paintBots();paint()
}
window.addEventListener('keydown',e=>{
 if(!previewState)return
 if(e.key==='Escape'){unpeek();e.preventDefault()}
 if(e.key!=='Tab'&&!peekBar.contains(e.target)&&!$('tabs').contains(e.target))e.stopImmediatePropagation()
},true)
const example=()=>many||localPanel&&slotId?markOf(bot.id)+'나무 3개 캐와':'.나무 3개 캐와 또는 >상태'
$('msg').placeholder=example()
if(!watchPage){$('b-more').before(peekButton);$('room').append(peekBar)}
function leave(){endPrivate();if(previewState)unpeek();held=null;peekBar.hidden=true;peekButton.hidden=false;document.body.classList.remove('peek');chatRows=[];chatSession='';chatMore=false;$('log').replaceChildren();document.body.classList.remove('off');src?.stop?.();src=null;state={};live={};online=false;mode='';lastEvent=lastTalk=logKey='';deathSeen='';picture='';sheet(null);close();wipe();lock()}

// 연결 키는 암호로 잠가 이 브라우저에만 둡니다 ---------------------------------------
const BOX='ppadabot.box',te=new TextEncoder(),b64=b=>btoa(String.fromCharCode(...b)),un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),rand=n=>crypto.getRandomValues(new Uint8Array(n))
const stored=()=>{try{return JSON.parse(localStorage.getItem(BOX))}catch{return null}},forget=()=>{try{localStorage.removeItem(BOX)}catch{}}
const lockKey=async(pass,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},await crypto.subtle.importKey('raw',te.encode(pass.normalize('NFC')),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
const HINT='ppadabot.mail',hinted=()=>{try{return localStorage.getItem(HINT)||''}catch{return ''}},remember=mail=>{try{mail?localStorage.setItem(HINT,mail):localStorage.removeItem(HINT)}catch{}}
const idOf=door=>bots.find(b=>b.door===door)?.id||1
// 봇 고르기. 조작실과 관람실 안에서는 바로 바꾸고, 로그인 화면에서는 화면을 새로 엽니다.
const botCaption=b=>h('span',{},h('span',{className:'bot-mark'},'('+markOf(b.id)+') '),b.name)
function pickBot(cls=''){
  if(!many)return null
  return h('div',{className:'bots '+cls,role:'group','aria-label':'봇 고르기'},...bots.map(b=>btn(botCaption(b),()=>swap(b),b.id===bot.id?'on':'',{title:b.name+' · '+b.phone,'aria-pressed':String(b.id===bot.id)})),...soon.map(b=>btn(botCaption(b),()=>toast(b.name+'는 아직 '+b.phone+'에 깔리지 않았어요. 다 깔면 여기서 바로 열려요'),'soon',{title:b.name+' · '+b.phone+' · 설치 전'})))
}
const ALL=bots.length>2?'모두':'둘 다',bothButton=btn(ALL,()=>{both=!both;bothButton.classList.toggle('on',both);bothButton.setAttribute('aria-pressed',String(both));toast(both?'이제 시키는 말이 '+(bots.length>2?'봇 '+bots.length+'대':'1호와 2호')+' 모두에게 가요. 화면은 '+bot.name+'예요':'이제 '+bot.name+'에게만 시켜요')},'',{id:'b-both',title:'시키는 말을 '+(bots.length>2?'모든':'두')+' 봇에게 함께 보내기','aria-pressed':'false',hidden:true})
if(scene)scene.onLeaveGroup=()=>saveGroup(false)
function groupAvailable(){return many&&(mode==='remote'||mode==='demo')}
function groupKey(){return mode==='demo'?'pb.demoGroup':'pb.group'}
function savedGroup(){try{return localStorage.getItem(groupKey())==='on'}catch{return false}}
function saveGroup(on){try{localStorage.setItem(groupKey(),on?'on':'off')}catch{}paintGroup()}
function paintGroup(){
  const active=!!scene?.group
  fit()
  groupButton.textContent=active?'켜짐':'꺼짐'
  groupButton.setAttribute('aria-pressed',String(active))
  viewButton.textContent=active?VIEWS.top:VIEWS[seat]
}
const groupButton=btn('꺼짐',()=>{
  if(!scene||scene.draft)return toast('도면 편집을 마치고 사용해 주세요')
  if(scene.group)scene.show(seat)
  else scene.groupView()
  saveGroup(!!scene.group)
  toast(scene.group?'봇들의 가운데를 따라갑니다':'선택한 봇을 따라갑니다')
},'small',{id:'b-group','aria-label':'통합 시야','aria-pressed':'false'})
const botBar=h('div',{className:'botbar'}),paintBots=()=>{
  if(many){const bar=pickBot();bar.append(bothButton);botBar.replaceChildren(bar)}
  else if(localPanel){
    const ids=[...new Set([slotId,...beside.map(Number)])].filter(Boolean).sort((a,b)=>a-b)
    botBar.replaceChildren(h('div',{className:'bots local-bots',role:'group','aria-label':'봇 고르기'},...ids.map(n=>btn(n+'호',()=>{if(n!==slotId)goBeside(n)},n===slotId?'on':'',{'aria-pressed':String(n===slotId)})),h('a',{className:'button small',href:'https://ppadaovo.github.io/ppadabot/control.html',target:'_blank',rel:'noreferrer noopener'},'전체 조작실'),...([1,2,4].includes(slotId)?[btn('예비 로그인',reserveLogin,'small')]:[])))
  }
}
if(many||localPanel){paintBots();$('top').append(botBar)}
// 창을 띄우지 않고 로그인을 이어 갑니다(빠다씨 지시, 2026-12-28 09:44: “자동으로 로그인 되게 해. 안 될 때는 이런 거 띄우지 말고”). 안 되면 들어갈 수 있는 봇으로 돌아오고 짧게만 알립니다.
const QUIET='ppadabot.quiet',NOTE='ppadabot.note',jot=(k,v)=>{try{v===undefined?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch{}},peeked=k=>{try{return sessionStorage.getItem(k)||''}catch{return ''}}
async function quietly(b){
  const was=bot.id;if(Date.now()-Number(peeked(QUIET+b.id)||0)<60000)return toast(b.name+'가 답하지 않아요. '+b.phone+'에서 빠다봇을 켜고, 그 휴대폰 조작실의 설정 → 렐름 및 연결 설정 → 구글 로그인에 내 계정을 넣어 주세요')
  jot(QUIET+b.id,Date.now());toast(b.name+'에 로그인하는 중이에요');if(!choose(b.id))return
  try{await leaveForGoogle(hinted(),false,true)}catch{choose(was);toast('이 브라우저에서는 구글 로그인을 쓸 수 없습니다')}
}
// 로그인이 이어져 있는 봇으로 엽니다. 하나도 없으면 false
async function openAny(note=''){
  const list=await stayedBots(),b=list.find(b=>b.id===bot.id)||list[0];if(!b)return false
  if(b.id!==bot.id){if(!choose(b.id))return false;if(note)jot(NOTE,note);location.replace('control.html');return true}
  connect(await stayed(b.id));if(note)setTimeout(()=>toast(note,9000),600);return true
}
// 처음 연결하는 봇에게 필요한 일
const howTo=b=>h('div',{style:'display:grid;gap:10px'},h('p',{},b.name+'를 처음 쓰려면 '+b.phone+'에서 한 번 등록해야 해요.'),h('ol',{style:'display:grid;gap:8px'},h('li',{},'① '+b.phone+'의 '+b.name+' 조작실에서 봇 계정으로 로그인하고 렐름을 고르기. 안 열려 있으면 '+(b.id===3?'Termux에 ppadabot '+b.name+'라고 치면':'Termux 아이콘을 누르면')+' 열려요'),h('li',{},'② 그 조작실의 설정 → 렐름 및 연결 설정 → 구글 로그인에 내 구글 계정 넣기'),h('li',{},'③ 여기서 Google로 로그인')))
function firstTime(b){
  const shut=()=>{$('gate').hidden=true;$('gate').replaceChildren()};$('gate').hidden=false
  $('gate').replaceChildren(h('div',{className:'card'},h('h1',{},b.name+' 연결하기'),howTo(b),btn('Google로 로그인',()=>{choose(b.id);leaveForGoogle(hinted()).catch(()=>{choose(bot.id);toast('이 브라우저에서는 구글 로그인을 쓸 수 없습니다')})},'go'),btn(bot.name+' 화면으로 돌아가기',shut)))
}
// 구글로 들어가기. 다른 방법은 접어 둡니다.
function googleGate(why='',back=[]){
  $('room').hidden=true;$('gate').hidden=false;backdrop(true) // 로그인한 적 없는 봇을 골랐을 때도 이 창이 보여야 합니다. 빠지면 빈 화면만 남아 돌아갈 단추도 없습니다.
  const hint=h('p',{className:'warn',role:'alert'},why),mail=hinted(),go=async m=>{hint.textContent='';try{await leaveForGoogle(m)}catch{hint.textContent='이 브라우저에서는 구글 로그인을 쓸 수 없습니다. 다른 브라우저로 열어 보세요'}}
  $('gate').replaceChildren(h('div',{className:'card'},h('h1',{},'빠다봇 조작실'),pickBot('wide'),back.length?howTo(bot):hint,
    ...back.map(b=>btn(b.name+' 조작실 열기',()=>{choose(b.id);location.reload()},'go')),btn('Google로 로그인',()=>go(mail),back.length?'':'go'),back.length>0&&hint,mail&&h('div',{className:'more'},btn('다른 계정',()=>go(''),'small')),h('a',{className:'button',href:'watch.html#watch'},'서버별 관람실'),publicReplay(),h('a',{className:'button',href:clipURL()},'고른 장면 모음 ↗')))
}
async function googleBack(hash){
  $('room').hidden=true;$('gate').hidden=false;backdrop(true)
  $('gate').replaceChildren(h('div',{className:'card'},h('h1',{},'빠다봇 조작실'),h('p',{role:'status'},'빠다봇이 구글 계정을 확인하는 중입니다')))
  try{const trip=await backFromGoogle(hash)
    if(trip.guest){try{const got=await knockAll(trip,{doors});await guestStay(trip.pair,[...got.keys()]);if(!got.has(bot.door))choose(idOf([...got.keys()][0]));return location.replace('watch.html#login')}catch(e){if(!/관리자 계정/.test(e.message))throw Object.assign(e,{guest:true})}} // 관리자가 관람실에서 로그인했으면 돌려보내지 않고, 방금 받은 증명서로 조작실을 엽니다.
    // 켜져 있는 봇 모두의 연결을 받아 두면 다음부터는 다시 로그인하지 않고 봇을 바꿀 수 있습니다.
    const kept=new Map(),got=await knockAll({...trip,guest:false},{doors,on:async(d,key)=>{const keys=await derive(key);kept.set(d,keys);await stay(keys,idOf(d))}});remember(emailOf(trip.token))
    if(kept.has(bot.door))return connect(kept.get(bot.door))
    // 고른 봇만 답이 없으면 까닭을 알려 줍니다. 말없이 다른 봇으로 넘어가면 로그인이 안 된 것처럼 보입니다.
    if(await openAny(bot.name+'가 답하지 않아요. '+bot.phone+'에서 빠다봇을 켜고, 그 휴대폰 조작실의 설정 → 렐름 및 연결 설정 → 구글 로그인에 내 계정을 넣어 주세요'))return
    const other=bots.find(b=>got.has(b.door)),go=id=>{choose(id);location.replace('control.html')}
    $('gate').replaceChildren(h('div',{className:'card'},h('h1',{},'로그인은 됐어요'),h('p',{className:'warn',role:'alert'},bot.name+'('+bot.phone+')만 답이 없어요. 그 휴대폰에서 빠다봇을 켜고, 휴대폰 조작실의 설정 → 렐름 및 연결 설정 → 구글 로그인에 같은 구글 계정을 넣은 다음 다시 로그인해 주세요.'),
      btn(other.name+' 조작실 열기',()=>go(other.id),'go'),btn(bot.name+' 다시 로그인',()=>leaveForGoogle(hinted()).catch(()=>toast('이 브라우저에서는 구글 로그인을 쓸 수 없습니다'))),h('a',{className:'button',href:'watch.html#watch'},'서버별 관람실')))}
  catch(e){if(e.guest)return $('gate').replaceChildren(h('div',{className:'card'},h('h1',{},'관람실 로그인'),h('p',{className:'warn',role:'alert'},e.message),btn('다시 로그인',()=>leaveForGoogle('',true),'go'),h('a',{className:'button',href:'watch.html#watch'},'관람실로 돌아가기')))
    if(/이 구글 계정은/.test(e.message))remember('')
    if(await openAny(e.quiet&&/받아 주지/.test(e.message)?bot.name+'는 구글 로그인을 한 번 더 해야 열려요':e.message))return
    googleGate(e.quiet?'':e.message)}
}
function lock(){
  $('room').hidden=true;$('gate').hidden=false;backdrop(true)
  const watch=h('a',{className:'button go',href:'watch.html#watch'},'서버별 관람실')
  const hint=h('p',{className:'warn',role:'alert'}),box=stored()
  if(!crypto.subtle)return $('gate').replaceChildren(h('div',{className:'card'},h('h1',{},'빠다봇 조작실'),h('p',{},'이 브라우저에서는 안전한 연결을 만들 수 없습니다.')))
  if(doors.length)return googleGate() // 아래 연결 키 화면은 구글 로그인을 받을 기기가 없을 때만 나옵니다.
  if(box){
    const pass=h('input',{type:'password',autocomplete:'current-password',required:true})
    const f=h('form',{className:'card',on:{submit:async e=>{e.preventDefault();hint.textContent='';try{const key=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(box.iv)},await lockKey(pass.value,un(box.salt)),un(box.data)));connect(await derive(key))}catch{hint.textContent='암호가 맞지 않습니다';pass.select()}}}},
      h('h1',{},'빠다봇 조작실'),h('label',{},'암호',pass),hint,h('button',{className:'go'},'열기'),h('div',{className:'more'},btn('저장한 연결 지우기',()=>{if(confirm('다시 쓰려면 연결 키가 필요합니다. 지울까요?')){forget();lock()}},'small')))
    f.append(watch,publicReplay());$('gate').replaceChildren(f);pass.focus();return
  }
  const key=h('input',{autocomplete:'off',autocapitalize:'characters',spellcheck:false,maxLength:40,placeholder:'XXXXX-XXXXX-XXXXX-XXXXX-XXXXX',required:true}),pass=h('input',{type:'password',autocomplete:'new-password',minLength:10,required:true}),keep=h('input',{type:'checkbox',checked:true})
  const passBox=h('label',{},'다음에 열 때 쓸 암호 (10자 이상)',pass);keep.onchange=()=>{passBox.hidden=!keep.checked;pass.required=keep.checked}
  $('gate').replaceChildren(h('form',{className:'card',on:{submit:async e=>{
    e.preventDefault();hint.textContent='';const k=readKey(key.value)
    if(!k)return hint.textContent='연결 키가 맞지 않습니다. 25자를 다시 확인하세요'
    if(keep.checked)try{const salt=rand(16),iv=rand(12),data=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await lockKey(pass.value,salt),te.encode(k)));localStorage.setItem(BOX,JSON.stringify({salt:b64(salt),iv:b64(iv),data:b64(data)}))}catch{return hint.textContent='이 브라우저에 저장하지 못했습니다. 저장 표시를 끄고 다시 해 보세요'}
    connect(await derive(k))
  }}},h('h1',{},'빠다봇 조작실'),watch,publicReplay(),h('p',{},'직접 조작하려면 빠다봇이 실행 중인 기기의 설정에서 연결 키를 확인하세요.'),h('label',{},'연결 키',key),h('label',{className:'tick'},keep,'이 브라우저에 암호로 잠가 저장'),passBox,hint,h('button',{className:'go'},'연결')))
}
const stayedBots=async()=>{const has=await Promise.all(bots.map(b=>stayed(b.id)));return bots.filter((b,i)=>has[i])},anyStayed=async()=>(await stayedBots()).length>0
if(top===self){
  // 조작실에 들어와 있는 브라우저는 주소만 열어도 조작실로 갑니다. 관람실 버튼으로 왔을 때는 그대로 둡니다.
  if(watchPage){
    if(location.hash==='#demo'||location.hash==='#admin')location.replace('control.html'+location.hash)
    else if(location.hash==='#login')watch()
    else (location.hash?Promise.resolve(false):anyStayed()).then(k=>k?location.replace('control.html'):location.replace('/replay/'+(location.hash.startsWith('#room=')?location.hash:'')))
  }else if(localPanel){
    addEventListener('hashchange',()=>{if(localHash.test(location.hash))location.reload()})
    unlockLocal()
  }else if(fromGoogle(location.hash)){const hash=location.hash;history.replaceState(null,'',location.pathname);googleBack(hash)}
  else if(location.hash==='#demo')demo()
  else openAny(peeked(NOTE)).then(ok=>{
    jot(NOTE);if(ok)return
    if(doors.length&&hinted()&&!peeked(QUIET)){jot(QUIET,1);return leaveForGoogle(hinted(),false,true).catch(lock)} // 전에 로그인한 적이 있으면 창 없이 한 번 다녀옵니다.
    lock()
  })
}
