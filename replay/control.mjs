const items='흙 돌 조약돌 나무 석탄 철 감자 당근 밀 횃불'
const groups=[
 ['채팅',['채팅으로 명령하기','']],
 ['기본',['상태 확인','상태'],['좌표 이동','@로 와'],['아이템 줍기','주워'],['낚시','낚시해']],
 ['채집 · 장비',['채굴','* #개 캐줘','나무 철 석탄 돌 다이아',64],['철 보급','철 보급해'],['철 갑옷 만들기','철 갑옷 만들어 입어']],
 ['땅 · 블록',['블록 놓기','* #개 놔','흙 돌 조약돌 판자',64],['다리 놓기','앞으로 #칸 다리 놔줘','',32],['평지화','반경 #칸 평지화해','',32],['구덩이 메우기','* 메워','돌 흙'],['횃불 설치','주변 #칸 횃불 깔아줘','',32]],
 ['농사',['작물 심기','* 심어','감자 밀 당근'],['기존 밭 돌보기','기존 밭만 계속 돌봐']],
 ['상자',['상자 정리','상자 정리해'],['가방 비우기','보관 상자에 넣어'],['상자에 넣기','상자에 * 넣어',items],['상자에서 꺼내기','상자에서 * #개 꺼내',items,64]]
]
// 자연스러운 표현도 메뉴에서 사용하는 한 가지 작업으로 바꾼다. 권한 확인은 PC와 봇에서 별도로 수행한다.
const shortcuts=new Map([
 ['상태확인','상태'],['뭐해','상태'],['지금뭐해','상태'],['멈춰','멈춰'],['멈춰줘','멈춰'],['정지','멈춰'],['그만','멈춰'],
 ['아이템줍기','주워'],['아이템주워','주워'],['주워줘','주워'],['낚시','낚시해'],['낚시해줘','낚시해'],
 ['상자정리','상자 정리해'],['상자정리해줘','상자 정리해'],['가방비워','보관 상자에 넣어'],['가방비워줘','보관 상자에 넣어'],
 ['기존밭돌봐','기존 밭만 계속 돌봐'],['밭돌봐줘','기존 밭만 계속 돌봐']
])
const presets=new Map()
for(const [, ...rows] of groups)for(const [,pattern,materials,max] of rows){
 if(!pattern||pattern.includes('@'))continue
 for(const material of materials?.split(' ')||[''])for(let n=1;n<=(max||1);n++){
   const t=format(pattern,material,n)
   presets.set(t.replaceAll(' ',''),t)
 }
}
function format(pattern,material,n){
 return pattern.replace('* 메워',material==='흙'?'흙으로 메워':'돌로 메워').replace('*',material).replace('#',n)
}
export function chatCommand(input){
 const clean=input.trim().replace(/^[.>＞!]\s*/,'').replace(/[.!?。]+$/,'').trim()
 const pos=clean.match(/^(-?\d{1,7})[,\s]+(-?\d{1,3})[,\s]+(-?\d{1,7})\s*(?:[으]?로\s*)?(?:와|가|이동)(?:\s*줘)?$/)
 if(pos&&+pos[2]>=-64&&+pos[2]<=320)return pos.slice(1).map(Number).join(' ')+'로 와'
 const s=clean.replace(/\s+/g,'')
 if(shortcuts.has(s))return shortcuts.get(s)
 if(presets.has(s))return presets.get(s)
 const normalized=s.replace(/(개캐|심어|넣어|꺼내|메워|해|놔|깔아)줘$/,'$1')
   .replace(/^(나무|돌|철|석탄|다이아)(\d+)(?:개)?(?:캐|채굴해?)$/,'$1$2개캐줘')
   .replace(/^(?:반경)?(\d+)칸평지화(?:해)?$/,'반경$1칸평지화해')
   .replace(/^(?:앞으로)?(\d+)칸다리(?:놔|만들어줘|만들어|놓기)$/,'앞으로$1칸다리놔줘')
   .replace(/^(?:주변)?(\d+)칸횃불깔아$/,'주변$1칸횃불깔아줘')
 return presets.get(normalized)||''
}
export function controller(ask){
 const $=id=>document.getElementById(id)
 const kind=$('kind'),item=$('taskItem'),qty=$('qty'),result=$('result'),coords=[...$('coords').children],tasks=[]
 const chat=$('commandText'),byChat=()=>kind.value==='0'
 let active=null,busy=false,composing=false
 for(const [name,...rows] of groups){
   const g=document.createElement('optgroup');g.label=name
   for(const row of rows)g.append(new Option(row[0],tasks.push(row)-1))
   kind.append(g)
 }
 function text(){
   if(byChat())return chatCommand(chat.value)
   return format(tasks[kind.value][1],item.value,qty.value).replace('@',coords.map(e=>e.value).join(' '))
 }
 function preview(){
   if(busy)return
   if(byChat()){
     const task=text()
     result.textContent=task?'보낼 명령 · '+task:'예시 · 상태 / 상자 정리해 줘 / 반경 8칸 평지화해'
   }else result.textContent='명령 · '+text()
 }
 function update(){
   const [,pattern,items,max]=tasks[kind.value]
   $('sendTask').textContent=byChat()?'전송':'실행'
   chat.required=byChat()
   item.hidden=!items
   item.replaceChildren(...(items?items.split(' ').map(x=>new Option(x,x)):[]))
   $('amount').hidden=qty.disabled=!max;qty.required=!!max;qty.max=max||64
   qty.value=Math.min(max||64,Number(qty.value)||8)
   $('unit').textContent=pattern.includes('반경')?'칸 반경':max===32?'칸':'개'
   $('coords').hidden=!pattern.includes('@')
   for(const e of coords){e.disabled=$('coords').hidden;e.required=!e.disabled}
   preview()
 }
 function show(context){
   if(context&&context.bot===active?.bot&&context.session===active.session)return
   active=context;$('control').hidden=!active
   if(active){
     $('target').textContent=active.bot+'호 조작'
     kind.value='0';chat.value='';coords.forEach(e=>e.value='');update()
   }
 }
 function choose(label){
   const i=tasks.findIndex(t=>t[0]===label)
   if(i<0||!active||busy)return
   kind.value=String(i);chat.value='';update()
   if(!item.hidden)item.focus()
 }
 async function run(task,typed=false,promptText=task){
   if(!active||busy)return
   if(!task){
     result.textContent='지원하지 않는 명령이에요. 메뉴에서 작업과 수량을 고르면 명령 예시가 보여요.'
     chat.focus()
     return
   }
   const ctx=active
   if(task!=='상태'&&task!=='멈춰'&&!confirm(ctx.bot+'호에게 “'+promptText+'” 작업을 시킬까요?'))return
   busy=true
   const fields=[...$('task').querySelectorAll('button,select,input')].filter(e=>!e.disabled)
   fields.forEach(e=>e.disabled=true)
   try{
     let approval
     for(let i=0;i<3&&ctx===active;i++){
       result.textContent=ctx.bot+'호에 전달 중…'
       const reply=await ask('task',{bot:ctx.bot,task:{text:task,session:ctx.session,confirm:approval}},{timeout:14000})
       if(active!==ctx)return
       if(typed)chat.value=''
       result.textContent=reply.message||'응답을 확인할 수 없어요.'
       if(!reply.confirm||!confirm(reply.message))break
       approval=reply.confirm
     }
   }catch(e){if(active===ctx)result.textContent=e.message+' · 다시 보내기 전에 봇 상태를 확인하세요.'}
   finally{busy=false;fields.forEach(e=>e.disabled=false);if(ctx!==active)update();else if(typed&&matchMedia('(pointer:fine)').matches)chat.focus({preventScroll:true})}
 }
 kind.onchange=()=>{chat.value='';update();if(byChat())chat.focus()}
 chat.oncompositionstart=()=>{composing=true}
 chat.oncompositionend=()=>{composing=false}
 $('task').oninput=e=>{
   if(e.target===chat&&!byChat()){kind.value='0';update()}
   else preview()
 }
 $('task').onsubmit=e=>{e.preventDefault();if(!composing)run(text(),byChat())}
 $('stopTask').onclick=()=>run('멈춰')
 update()
 return {show,choose,run}
}
