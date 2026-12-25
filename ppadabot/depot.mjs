// 창고. 빠다봇이 늘 들고 다닐 짐, 봇 상자마다 든 것, 일할 때 어느 상자로 가는지를 보여 줍니다.
const num=n=>Number(n||0).toLocaleString('ko-KR')
const ago=t=>{if(!t)return '아직 안 열어 봄';const m=Math.floor((Date.now()-t)/60000);return m<1?'방금 확인':m<60?m+'분 전 확인':m<1440?Math.floor(m/60)+'시간 전 확인':Math.floor(m/1440)+'일 전 확인'}
export function depotPage(d,{h,btn,send,itemImage,itemName,may}){
  const out=['창고'];if(!d)return [...out,h('p',{},'빠다봇이 렐름에 들어오면 창고 목록이 보입니다.')]
  const lack=d.kit.filter(([,have,need])=>have<need).length
  out.push(h('h3',{},'늘 들고 다니는 짐'),h('ul',{className:'kit'},d.kit.map(([name,have,need])=>h('li',{className:have<need?'lack':''},h('span',{},name),h('b',{},num(Math.min(have,9999))+' / '+need))),h('li',{className:d.free<d.need?'lack':''},h('span',{},'빈칸'),h('b',{},d.free+' / '+d.need))),
    h('p',{},lack?'모자란 것은 한가할 때 봇 상자에서 꺼내거나 만들어서 채웁니다.':'다 챙겼습니다. 나머지는 정해 준 보관 상자에 넣습니다.'))
  const why=d.kit.filter(v=>v[1]<v[2]&&v[3]);if(why.length)out.push(h('ul',{className:'why'},why.map(([name,,,v])=>h('li',{},h('b',{},name),' ',v))))
  if(may)out.push(h('div',{className:'row'},btn('짐 정리하기',()=>send('가방 정리해'),'small go'),btn('상자 정리하기',()=>send('상자 정리해'),'small'),btn('상자 다시 확인',()=>send('상자 확인해'),'small')))
  out.push(h('h3',{},'어떤 일을 할 때 어디로'),h('div',{className:'jobs'},d.jobs.map(j=>h('div',{className:'job'},h('b',{},j.name),j.at&&h('small',{},'일터 '+j.at.join(', ')),
    ...j.need.map(([name,n,at])=>h('p',{className:n?'':'none'},h('span',{},name),h('span',{},n?at.map(i=>i+'번').join(', ')+' 상자 · '+num(n)+'개':'상자에 없음')))))))
  out.push(h('h3',{},'봇 상자 '+d.boxes.length+'개'))
  if(!d.boxes.length)out.push(h('p',{},'아직 상자가 없습니다. 게임에서 상자를 보면서 “.이 상자를 보관 상자로 지정해”라고 하면 거기에만 넣습니다.'))
  d.boxes.forEach((b,i)=>out.push(h('section',{className:'crate'},h('header',{},h('b',{},i+1+'번 '+(b.keep?'보관 상자 · ':'')+(b.role||'상자')),h('span',{},b.used===null?'':b.used+' / '+b.size+'칸')),
    h('small',{},[b.at&&'X '+b.at[0]+', Y '+b.at[1]+', Z '+b.at[2],ago(b.seen)].filter(Boolean).join(' · ')),
    b.items&&(b.items.length?h('ul',{},b.items.map(([n,c,said])=>{const pic=h('i',{});try{const v=itemImage(n);if(v)pic.append(v)}catch{}return h('li',{title:said||itemName(n)},pic,h('span',{},said||itemName(n)),h('b',{},num(c)))})):h('p',{},'비어 있음')))))
  if(d.dump&&may)out.push(h('p',{},'쓰레기 버리는 자리 · '+d.dump.join(', ')))
  return out
}
