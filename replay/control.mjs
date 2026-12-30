const items='흙 돌 조약돌 나무 석탄 철 감자 당근 밀 횃불'
const groups=[
 ['기본',['상태 확인','상태'],['좌표 이동','@로 와'],['아이템 줍기','주워'],['낚시','낚시해']],
 ['채집 · 장비',['채굴','* #개 캐줘','나무 철 석탄 돌 다이아',64],['철 보급','철 보급해'],['철 갑옷 만들기','철 갑옷 만들어 입어']],
 ['땅 · 블록',['블록 놓기','* #개 놔','흙 돌 조약돌 판자',64],['다리 놓기','앞으로 #칸 다리 놔줘','',32],['평지화','반경 #칸 평지화해','',32],['구덩이 메우기','* 메워','돌 흙'],['횃불 설치','주변 #칸 횃불 깔아줘','',32]],
 ['농사',['작물 심기','* 심어','감자 밀 당근'],['기존 밭 돌보기','기존 밭만 계속 돌봐']],
 ['상자',['상자 정리','상자 정리해'],['가방 비우기','보관 상자에 넣어'],['상자에 넣기','상자에 * 넣어',items],['상자에서 꺼내기','상자에서 * #개 꺼내',items,64]]
]
export function controller(ask){
 const $=id=>document.getElementById(id)
 const kind=$('kind'),item=$('taskItem'),qty=$('qty'),result=$('result'),coords=[...$('coords').children],tasks=[]
 let active=null,busy=false
 const narrow=matchMedia('(max-width:810px)')
 function compact(){
   if(active&&narrow.matches){
     for(const [id,panel] of [['info','roster'],['talk','events']]){
       $(panel).hidden=true;$(id).setAttribute('aria-pressed','false')
     }
   }
 }
 narrow.addEventListener('change',compact)
 for(const [name,...rows] of groups){
   const g=document.createElement('optgroup');g.label=name
   for(const row of rows)g.append(new Option(row[0],tasks.push(row)-1))
   kind.append(g)
 }
 function text(){
   return tasks[kind.value][1].replace('* 메워',item.value==='흙'?'흙으로 메워':'돌로 메워').replace('*',item.value).replace('#',qty.value).replace('@',coords.map(e=>e.value).join(' '))
 }
 function preview(){
   if(!busy)result.textContent=kind.value==='0'?'상태 확인을 실행하면 이 봇의 현재 작업을 확인합니다.':'명령 · '+text()
 }
 function update(){
   const [,pattern,items,max]=tasks[kind.value]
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
     compact()
     $('target').textContent=active.bot+'호 조작'
     kind.value='0';coords.forEach(e=>e.value='');update()
   }
 }
 async function run(task){
   if(!active||busy)return
   const ctx=active
   if(task!=='상태'&&task!=='멈춰'&&!confirm(ctx.bot+'호에게 “'+task+'” 작업을 시킬까요?'))return
   busy=true
   const fields=[...$('task').querySelectorAll('button,select,input')].filter(e=>!e.disabled)
   fields.forEach(e=>e.disabled=true)
   try{
     let approval
     for(let i=0;i<3&&ctx===active;i++){
       result.textContent=ctx.bot+'호에 전달 중…'
       const reply=await ask('task',{bot:ctx.bot,task:{text:task,session:ctx.session,confirm:approval}},{timeout:14000})
       if(active!==ctx)return
       result.textContent=reply.message||'응답을 확인할 수 없어요.'
       if(!reply.confirm||!confirm(reply.message))break
       approval=reply.confirm
     }
   }catch(e){if(active===ctx)result.textContent=e.message+' · 다시 보내기 전에 봇 상태를 확인하세요.'}
   finally{busy=false;fields.forEach(e=>e.disabled=false);if(ctx!==active)update()}
 }
 kind.onchange=update
 $('task').oninput=preview
 $('task').onsubmit=e=>{e.preventDefault();run(text())}
 $('stopTask').onclick=()=>run('멈춰')
 update()
 return {show}
}
