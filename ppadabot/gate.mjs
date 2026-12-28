// 접속 탭의 화면 조각. 렐름 초대 링크, 친구 추가, 친구 맵, 받은 초대, 갈 수 있는 곳을 한곳에 둡니다(빠다씨 지시, 2026-12-28).
// 옆 판에도, 꺼져 있을 때의 안내에도, 로그인하거나 렐름을 고르는 화면에도 같은 칸이 나옵니다. 넣기만 하면 나머지는 봇이 합니다(gate.js).
const LINK=/^(?:https?:\/\/)?realms\.gg\/([A-Za-z0-9_-]{6,64})\/?$/i,CODE=/^[A-Za-z0-9_-]{6,64}$/
const drafts=new Map() // 다른 봇으로 옮겨도 입력 중인 값이 섞이지 않습니다.
export const links=text=>{const all=String(text).split(/[\s,]+/).filter(Boolean).map(t=>t.match(LINK)?.[1]||(CODE.test(t)&&!/^https?$/i.test(t)?t:null));return all.length&&all.every(Boolean)?[...new Set(all)]:null}
const shut={invite:'초대 전용이라 못 들어감',version:'게임 버전이 다름',full:'자리가 꽉 참',closed:'닫힘',expired:'기간 끝남'}
export function gateForms(s,{h,btn,send,toast,confirm=()=>true,busy=false,scope=0}){
  if(!drafts.has(scope))drafts.set(scope,{link:'',tag:'',friend:'',pending:false})
  const typed=drafts.get(scope)
  const submit=async(text,done,move=true)=>{
    if(typed.pending)return toast('먼저 넣은 요청을 처리하고 있어요')
    if(move&&(typeof busy==='function'?busy():busy)&&!confirm('하던 일을 멈추고 옮길까요?'))return
    typed.pending=true
    try{if(await send(text))done?.()}finally{typed.pending=false}
  }
  // 붙여 넣기만 자동 제출합니다. 한글 조합이나 키 입력 도중에는 Enter를 기다립니다.
  const field=(key,attrs,accept)=>h('input',{...attrs,'data-entry':scope+'-'+key,value:typed[key],autocomplete:'off',autocapitalize:'none',spellcheck:false,enterkeyhint:'go',on:{
    input:e=>{typed[key]=e.target.value},
    paste:e=>{
      if(!e.isTrusted||!e.clipboardData)return
      const raw=e.clipboardData.getData('text/plain').trim(),el=e.target
      if(key!=='link'&&/[\r\n]/.test(raw)){e.preventDefault();return toast('게이머태그를 하나씩 넣어 주세요')}
      const v=raw.replace(/[\r\n]+/g,' ')
      if(!v||v.length>attrs.maxLength||el.value&&(el.selectionStart!==0||el.selectionEnd!==el.value.length))return
      e.preventDefault();typed[key]=el.value=v;accept()
    }
  }})
  const clear=(el,key)=>{const original=el.value;return ()=>{
    if(typed[key]!==original)return
    typed[key]=el.value=''
    el.blur()
    for(const current of globalThis.document?.querySelectorAll?.('[data-entry="'+scope+'-'+key+'"]')||[])if(current.value===original)current.value=''
  }}
  const g=s.gate,out=[]
  if(!g)return [h('p',{className:'gate-note bad'},'이 봇에는 아직 새 판이 안 깔려서 링크로 바로 들어가기를 못 씁니다. 휴대폰에 새 판을 깔면 여기에 칸이 생깁니다.')]
  const go=submit
  if(g.want)out.push(h('div',{className:'gate-note on'},h('span',{},'“'+g.want.name+'”'+(g.want.kind==='friend'?'님의 맵이':'이')+' 열리기를 기다리는 중'),btn('그만',()=>send('접속 취소'),'small')))
  if(g.busy)out.push(h('p',{className:'gate-note on',role:'status'},s.setup?.login?'넣어 둔 곳을 기억하고 있습니다. 위의 로그인만 끝나면 저절로 들어갑니다.':'가입하고 들어가는 중입니다. 누를 것은 없습니다.'))
  else if(g.note)out.push(h('p',{className:'gate-note',role:'status'},g.note))
  out.push(h('p',{},'붙여 넣으면 바로 실행합니다. 직접 입력할 때는 Enter를 누르세요.'))
  const link=field('link',{className:'gate-link',maxLength:240,'aria-label':'렐름 초대 링크',placeholder:'렐름 초대 링크 또는 코드'},()=>join(typed.only))
  const onlyBox=h('input',{type:'checkbox',checked:!!typed.only,on:{change:e=>{typed.only=e.target.checked}}})
  const join=async only=>{
    const list=links(link.value);if(!list)return toast('realms.gg 초대 링크를 그대로 붙여 넣어 주세요')
    const text='초대 코드 '+list.join(' ')+(only?' 가입만':'');if(list.length>4||text.length>95)return toast('한 번에 네 개까지만 넣어 주세요')
    await submit(text,clear(link,'link'),!only)
  }
  out.push(h('h3',{},'렐름 초대 링크'),h('label',{},onlyBox,' 가입만 하고 이동하지 않기'),h('form',{className:'gate-form',on:{submit:e=>{e.preventDefault();join(typed.only)}}},link,h('div',{className:'row'},h('button',{className:'go'},'초대 처리하기'))),h('p',{},'링크를 여러 개 띄어 넣으면 모두 가입하고 첫 번째로 들어갑니다.'))
  function friendForm(only){
    const key=only?'friend':'tag',title=only?'친구 추가만':'친구 맵 자동 입장'
    const run=()=>{
      const name=tag.value.trim()
      if(!/^[\p{L}\p{M}\p{N} _-]+(?:#\d{1,5})?$/u.test(name))return toast('친구의 게이머태그를 확인해 주세요')
      return submit(only?'친추 '+name:name+' 맵 열리면 들어가',clear(tag,key),!only)
    }
    const tag=field(key,{className:'gate-tag',maxLength:32,'aria-label':title+' 게이머태그',placeholder:'게이머태그'},run)
    out.push(h('h3',{},title),h('form',{className:'gate-form',on:{submit:e=>{e.preventDefault();run()}}},tag,h('button',{className:'go'},only?'친구 요청 보내기':'맵 열리면 들어가기')))
  }
  friendForm(false)
  out.push(h('p',{},'친구가 아니면 요청을 보내고 수락 후 맵이 열리면 들어갑니다.'))
  if(s.friends?.can)friendForm(true)
  const w=s.worlds
  if(w){
    if(w.list.length)out.push(h('ul',{},w.list.map((m,i)=>h('li',{},h('span',{},m.name,h('small',{},m.host+'님 · '+(shut[m.block]||m.n+'/'+m.max+'명'))),!m.block&&(w.here===m.key?h('small',{},'지금 여기'):btn('들어가기',()=>go('월드 이동 '+m.key),'small go'))))))
    out.push(h('div',{className:'row'},btn('지금 열린 맵 찾기',()=>send('친구 맵'),'small'),w.visit&&w.home&&btn('렐름으로 돌아가기',()=>send('렐름으로 돌아가'),'small go')))
  }
  if(s.friends?.pending?.length)out.push(h('h3',{},'받은 친구 요청'),h('ul',{},s.friends.pending.map(n=>h('li',{},h('span',{},n),btn('받기',()=>send('친추 수락 '+n),'small go')))))
  out.push(h('h3',{},'받은 렐름 초대'),g.invites?.length?h('ul',{},g.invites.map(i=>h('li',{},h('span',{},i.name,h('small',{},i.owner+'님의 렐름')),btn('받고 들어가기',()=>go('초대 수락 '+i.id),'small go')))):g.invites?h('p',{},'받은 초대가 없습니다'):null,h('div',{className:'row'},btn(g.invites?'다시 확인':'확인하기',()=>send('받은 초대'),'small')))
  if(w?.realms)out.push(h('h3',{},'갈 수 있는 렐름'),w.realms.length?h('ul',{},w.realms.map(r=>h('li',{},h('span',{},r.name,h('small',{},[r.owner&&r.owner+'님',shut[r.block]].filter(Boolean).join(' · '))),w.here===r.key?h('small',{},'지금 여기'):!r.block&&btn('들어가기',()=>go('월드 이동 '+r.key),'small go')))):null,h('div',{className:'row'},btn('목록 새로 읽기',()=>send('월드 목록'),'small')))
  return out.filter(Boolean)
}
