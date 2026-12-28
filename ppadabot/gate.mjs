// 접속 탭의 화면 조각. 렐름 초대 링크, 친구 추가, 친구 맵, 받은 초대, 갈 수 있는 곳을 한곳에 둡니다(빠다씨 지시, 2026-12-28).
// 옆 판에도, 꺼져 있을 때의 안내에도, 로그인하거나 렐름을 고르는 화면에도 같은 칸이 나옵니다. 넣기만 하면 나머지는 봇이 합니다(gate.js).
const LINK=/^(?:https?:\/\/)?realms\.gg\/([A-Za-z0-9_-]{6,64})\/?$/i,CODE=/^[A-Za-z0-9_-]{6,64}$/
const typed={link:'',tag:''} // 화면을 다시 그려도 쓰던 글자를 잃지 않게 합니다.
export const links=text=>{const all=String(text).split(/[\s,]+/).filter(Boolean).map(t=>t.match(LINK)?.[1]||(CODE.test(t)&&!/^https?$/i.test(t)?t:null));return all.length&&all.every(Boolean)?[...new Set(all)]:null}
const shut={invite:'초대 전용이라 못 들어감',version:'게임 버전이 다름',full:'자리가 꽉 참',closed:'닫힘',expired:'기간 끝남'}
export function gateForms(s,{h,btn,send,toast,confirm=()=>true,busy=false}){
  const g=s.gate,out=[]
  if(!g)return [h('p',{className:'gate-note bad'},'이 봇에는 아직 새 판이 안 깔려서 링크로 바로 들어가기를 못 씁니다. 휴대폰에 새 판을 깔면 여기에 칸이 생깁니다.')]
  const go=async(text,done)=>{if(busy&&!confirm('하던 일을 멈추고 옮길까요?'))return;if(await send(text))done?.()}
  if(g.want)out.push(h('div',{className:'gate-note on'},h('span',{},'“'+g.want.name+'”'+(g.want.kind==='friend'?'님의 맵이':'이')+' 열리기를 기다리는 중'),btn('그만',()=>send('접속 취소'),'small')))
  if(g.busy)out.push(h('p',{className:'gate-note on',role:'status'},s.setup?.login?'넣어 둔 곳을 기억하고 있습니다. 위의 로그인만 끝나면 저절로 들어갑니다.':'가입하고 들어가는 중입니다. 누를 것은 없습니다.'))
  else if(g.note)out.push(h('p',{className:'gate-note',role:'status'},g.note))
  const link=h('input',{className:'gate-link',value:typed.link,maxLength:240,autocomplete:'off',autocapitalize:'none',spellcheck:false,enterkeyhint:'go','aria-label':'렐름 초대 링크',placeholder:'https://realms.gg/…',on:{input:e=>{typed.link=e.target.value}}})
  const join=async only=>{
    const list=links(link.value);if(!list)return toast('realms.gg 초대 링크를 그대로 붙여 넣어 주세요')
    const text='초대 코드 '+list.join(' ')+(only?' 가입만':'');if(text.length>95)return toast('한 번에 네 개까지만 넣어 주세요')
    const done=()=>{typed.link=link.value='';link.blur()};if(only){if(await send(text))done()}else await go(text,done)
  }
  out.push(h('h3',{},'렐름 초대 링크'),h('form',{className:'gate-form',on:{submit:e=>{e.preventDefault();join(false)}}},link,h('div',{className:'row'},h('button',{className:'go'},'가입하고 들어가기'),btn('가입만',()=>join(true)))),h('p',{},'링크를 여러 개 띄어 넣으면 모두 가입하고 첫 번째로 들어갑니다.'))
  const tag=h('input',{className:'gate-tag',value:typed.tag,maxLength:32,autocomplete:'off',autocapitalize:'none',spellcheck:false,'aria-label':'친구 게이머태그',placeholder:'게이머태그',on:{input:e=>{typed.tag=e.target.value}}}),name=()=>tag.value.trim(),clear=()=>{typed.tag=tag.value='';tag.blur()}
  out.push(h('h3',{},'친구 추가와 친구 맵'),h('form',{className:'gate-form',on:{submit:e=>{e.preventDefault();if(name())go(name()+' 맵 열리면 들어가',clear)}}},tag,h('div',{className:'row'},h('button',{className:'go'},'맵 열리면 들어가기'),s.friends?.can&&btn('친구 추가만',()=>name()&&send('친추 '+name()).then(ok=>ok&&clear())))),
    h('p',{},'친구가 아니면 요청까지 알아서 보냅니다. 상대가 받아 주고 맵을 열면 저절로 들어갑니다.'))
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
