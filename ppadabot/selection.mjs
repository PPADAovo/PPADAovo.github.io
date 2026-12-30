import {groups,options,title,searchItems,normalize,manual} from './box-policy.mjs?v=cff462e041'

function modal({h,btn},heading,context,extra=''){
  document.querySelector('dialog.select-panel')?.close()
  const box=h('dialog',{className:'select-panel '+extra,'aria-label':heading})
  const area=h('div',{className:'choose-body'}),note=h('p',{className:'choose-note',role:'status'}),save=btn('저장',()=>{},'go')
  const quit=()=>box.close()
  box.append(h('header',{},h('div',{},h('small',{},context),h('h2',{},heading)),btn('×',quit,'small',{'aria-label':'닫기'})),area,note,h('footer',{},btn('취소',quit),save))
  box.onkeydown=e=>e.stopPropagation()
  box.addEventListener('close',()=>box.remove())
  document.body.append(box)
  return {box,area,note,save,quit}
}
const toggle=(set,k)=>set.has(k)?set.delete(k):set.add(k)
export function chooseItems(v,ui){
  const {h,btn,itemImage,submit,toast}=ui
  const {box,area,note,save,quit}=modal(ui,'보관할 아이템',v.at.map((x,i)=>'XYZ'[i]+' '+x).join('  ·  '),'item-dialog')
  const initial=v.rule,items=new Set(initial?.items||[]),cats=new Set(initial?.groups||[])
  let mode=manual(initial)?initial.mode:'pick',shown=48
  const make=()=>normalize({mode,items:[...items],groups:[...cats]})
  const tabs=h('div',{className:'choose-tabs'}),filter=h('div',{className:'choose-groups'}),selected=h('div',{className:'chosen-list'}),count=h('span',{}),results=h('div',{className:'item-results'}),summary=h('p',{className:'choose-sub'})
  const search=h('input',{type:'search',placeholder:'아이템 이름 검색 · 철, 다이아, redstone',autocomplete:'off',spellcheck:false,'aria-label':'아이템 검색'})
  const reset=btn('선택 비우기',()=>{items.clear();cats.clear();paint()},'small')
  const picker=h('div',{className:'item-picker'},search,filter,h('div',{className:'chosen-head'},count,reset),selected,results)
  const option=(label,on,fn)=>btn(label,fn,'small'+(on?' on':''),{'aria-pressed':String(on)})
  const picture=id=>{const wrap=h('i',{});try{const icon=itemImage(id);if(icon)wrap.append(icon)}catch{}return wrap}
  function list(){
    const hits=searchItems(search.value),nodes=[]
    for(const {id,label,group} of hits.slice(0,shown)){
      const covered=cats.has(group),active=covered||items.has(id)
      const b=option('',active,()=>{
        if(covered)return
        if(!items.has(id)&&items.size>=32){note.textContent='개별 품목은 32종까지 고를 수 있어요. 분류 전체도 선택할 수 있어요.';return}
        toggle(items,id);paint()
        results.querySelector('[data-item="'+id+'"]')?.focus({preventScroll:true})
      })
      b.dataset.item=id;b.title=label+' · '+id;b.disabled=covered
      b.append(picture(id),h('span',{},label),h('b',{'aria-hidden':'true'},active?'✓':'+'))
      nodes.push(b)
    }
    if(!hits.length)nodes.push(h('p',{},'검색 결과가 없어요. 다른 이름을 입력해 보세요.'))
    if(hits.length>shown)nodes.push(btn('더 보기 · '+shown+' / '+hits.length,()=>{shown+=48;list()},'small more'))
    const top=results.scrollTop
    results.replaceChildren(...nodes);results.scrollTop=top
  }
  function paint(){
    tabs.replaceChildren(...[['pick','선택한 것만'],['all','모두 허용'],['auto','자동 분류']].map(([key,t])=>option(t,mode===key,()=>{mode=key;paint()})))
    picker.hidden=mode!=='pick'
    summary.textContent=mode==='auto'?'직접 설정을 해제하고 기존 전용 품목과 액자 표시를 다시 따릅니다.':mode==='all'?'액자와 관계없이 모든 품목을 넣을 수 있어요.':'분류를 누르면 해당 품목을 모두 선택해요. 개별 아이템도 함께 고를 수 있어요.'
    save.textContent=!v.ai&&mode!=='auto'?'AI 상자로 지정하고 저장':'저장'
    save.disabled=!make()
    note.textContent=mode==='pick'&&!make()?'분류나 아이템을 하나 이상 선택하세요.':'저장해도 이미 든 물건과 액자는 그대로예요.'
    if(mode!=='pick')return
    filter.replaceChildren(...groups.map(g=>option((cats.has(g)?'✓ ':'')+g,cats.has(g),()=>{
      toggle(cats,g);paint()
    })))
    const ids=[...items].filter(n=>!cats.has(options.get(n)?.group))
    count.textContent='분류 '+cats.size+'개  ·  개별 '+ids.length+'종'
    selected.replaceChildren(...ids.map(n=>btn(title(n)+' ×',()=>{items.delete(n);paint()},'small',{'aria-label':title(n)+' 선택 해제'})))
    selected.hidden=!ids.length
    list()
  }
  search.oninput=()=>{shown=48;results.scrollTop=0;list()}
  search.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();results.querySelector('button:not(:disabled)')?.click();search.focus()}}
  save.onclick=async()=>{
    const rule=make();if(!rule||save.disabled)return
    save.disabled=true;note.textContent='저장 중…'
    try{await submit(rule);quit();toast('보관 품목을 저장했어요.')}
    catch(e){save.disabled=false;note.textContent=e.message||'저장하지 못했어요. 상자를 다시 확인하세요.'}
  }
  area.append(tabs,summary,picker);paint();box.showModal()
  return box
}
export function candidates(rows,world,name){
  if(!world)return []
  return rows.flatMap(({id,state:s,on})=>{
    if(!on||!s?.connected||s.accessId!==id||s.boxScope!==world||!s.rights)return []
    const p=s.players?.find(p=>p.name===name)
    if(p?.owner||p?.ally||s.tag===name||s.owner===name)return []
    const granted=s.rights.list?.includes(name)||!!p?.may
    if(!granted&&!p?.verified)return []
    return [{id,granted,open:s.rights.open,away:s.rights.guests,here:!!p?.verified,tag:s.tag||''}]
  }).sort((a,b)=>a.id-b.id)
}
export function chooseAccess(name,ui){
  const {h,btn,world,rows,submit,toast}=ui
  const {box,area,note,save,quit}=modal(ui,'명령 권한 설정',ui.realm+'  ·  '+name+'님','access-dialog')
  const candidatesNow=candidates(rows(),world,name)
  const changed=new Map(),list=h('div',{className:'bot-checks'})
  const update=()=>{
    save.disabled=!changed.size
    const grant=[...changed].filter(([,on])=>on).length
    note.textContent=changed.size?'부여 '+grant+'대  ·  회수 '+(changed.size-grant)+'대':candidatesNow.length?'체크를 해제하면 기존 권한을 회수합니다.':'이 서버에서 접속자 확인을 마친 봇이 없어요.'
  }
  area.append(h('p',{className:'choose-sub'},'같은 서버에서 연결된 봇만 표시합니다. 권한을 줄 봇을 체크하세요.'),list)
  for(const b of candidatesNow){
    const check=h('input',{type:'checkbox',checked:b.granted,'aria-label':b.id+'호'})
    const old=b.granted?'권한 있음':'권한 없음',status=h('small',{},old)
    check.onchange=()=>{status.textContent=check.checked===b.granted?old:check.checked?'부여 예정':'회수 예정';if(check.checked===b.granted)changed.delete(b.id);else changed.set(b.id,check.checked);update()}
    list.append(h('label',{},check,h('span',{},b.id+'호',h('small',{},b.tag)),status))
  }
  if(candidatesNow.some(b=>b.open||b.away))area.append(h('p',{className:'choose-sub'},'‘누구나 명령’과 ‘관리자가 없을 때’의 손님 명령은 별도 설정입니다.'))
  if(ui.local)area.append(h('a',{className:'button small',href:'https://ppadaovo.github.io/ppadabot/control.html',rel:'noopener noreferrer',target:'_blank'},'전체 조작실에서 여러 봇 선택'))
  save.textContent='변경 적용'
  save.onclick=async()=>{
    if(!changed.size||save.disabled)return
    save.disabled=true
    const jobs=[...changed];list.querySelectorAll('input').forEach(v=>v.disabled=true)
    const failures=[]
    await Promise.all(jobs.map(async([id,allow])=>{
      const c=candidates(rows(),world,name).find(v=>v.id===id)
      try{
        if(!c||allow&&!c.here)throw Error()
        if(c.granted!==allow)await submit(id,allow?'grant':'revoke',name)
      }catch{failures.push(id)}
    }))
    if(!failures.length){quit();toast(name+'님 명령 권한을 변경했어요.');return}
    note.textContent=failures.map(n=>n+'호').join(', ')+' 적용을 확인하지 못했어요. 닫고 접속 상태를 확인하세요.'
  }
  update();box.showModal()
  return box
}
