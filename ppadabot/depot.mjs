// 창고. 빠다봇이 늘 들고 다닐 짐, 봇 상자마다 든 것, 일할 때 어느 상자로 가는지를 보여 줍니다.
const num=n=>Number(n||0).toLocaleString('ko-KR')
const ago=t=>{if(!t)return '아직 안 열어 봄';const m=Math.floor((Date.now()-t)/60000);return m<1?'방금 확인':m<60?m+'분 전 확인':m<1440?Math.floor(m/60)+'시간 전 확인':Math.floor(m/1440)+'일 전 확인'}
// 3D 지도에 테두리와 이름표로 표시할 상자. AI 전용 상자와 액자를 건 종류별 정리 상자입니다.
export function crates(d){
  const ai=(d?.ai||(d?.boxes||[]).filter(b=>b.keep&&b.at)).map(b=>({at:b.at,...(b.two&&{two:b.two}),...(b.only&&{only:b.only}),ai:true})),has=new Set(ai.flatMap(b=>[b.at.join(),b.two?[b.two[0],b.at[1],b.two[1]].join():'']))
  return [...ai,...(d?.hung||[]).filter(b=>!has.has(b.at.join())).map(b=>({at:b.at,...(b.two&&{two:b.two}),only:b.only}))]
}
// 지도에서 누른 상자의 속. 봇마다 열어 본 때가 다르므로 여러 봇의 목록(list) 가운데 가장 나중에 본 것을 씁니다(빠다씨 지시, 2026-12-28 11:52: “상자를 클릭해서 무슨 재료가 있는지 확인할 수 있게 해줘”).
export function crateAt(list,at){
  const on=b=>b?.at&&b.at[1]===at[1]&&(b.at[0]===at[0]&&b.at[2]===at[2]||b.two&&b.two[0]===at[0]&&b.two[1]===at[2]);let out=null
  for(const d of list)for(const [l,ai] of [[d?.ai,true],[d?.boxes,null],[d?.hung,false]])for(const b of l||[])if(on(b)){
    out??={at:b.at,seen:0,items:null,used:null};if(ai??b.keep)out.ai=true;out.two??=b.two;out.only??=b.only;out.word??=b.word;out.size??=b.size
    if(b.items&&(b.seen||0)>=out.seen)Object.assign(out,{items:b.items,seen:b.seen||0,used:b.used??out.used,size:b.size||out.size})
  }
  return out
}
export function cratePop(c,{h,btn,itemImage,itemName,go,check}){
  const big=isBig(c),pic=n=>{const i=h('i',{});try{const v=itemImage(n);if(v)i.append(v)}catch{}return i}
  return [h('h2',{},h('span',{className:'box-size'+(big?' big':'')},big?'큰 상자':'작은 상자'),' '+(c.ai?'AI 전용':'종류별 정리')+(c.only?' · '+(c.word||itemName(c.only))+'만':'')),
    h('p',{},(c.used===null||c.used===undefined?'':c.used+' / '+(big?54:27)+'칸 · ')+ago(c.seen)),
    c.items?.length?h('ul',{className:'crate-in'},c.items.map(([n,k,said])=>h('li',{title:said||itemName(n)},pic(n),h('span',{},said||itemName(n)),h('b',{},num(k))))):h('p',{},c.items?'비어 있습니다.':'봇이 아직 열어 보지 않아 속을 모릅니다.'),
    h('div',{className:'row'},go&&btn('이 상자로 이동',go,'small go'),check&&btn('상자 다시 확인',check,'small'))]
}
// 큰 상자는 파란색 “큰”, 작은 상자는 갈색 “작은” 표로 가립니다. 목록은 크기별로 골라 볼 수 있습니다(빠다씨 지시, 2026-12-28: “큰 상자 작은 상자 구분도 안 돼 있고”).
const isBig=b=>!!b.two||b.size===54
let only='' // '' 모두, 'big', 'small'
export function depotPage(d,{h,btn,send,itemImage,itemName,may,redraw=()=>{}}){
  const mark=b=>h('span',{className:'box-size'+(isBig(b)?' big':'')},isBig(b)?'큰 상자':'작은 상자')
  const out=['창고'];if(!d)return [...out,h('p',{},'빠다봇이 렐름에 들어오면 창고 목록이 보입니다.')]
  const lack=d.kit.filter(([,have,need])=>have<need).length
  out.push(h('h3',{},'늘 들고 다니는 짐'),h('ul',{className:'kit'},d.kit.map(([name,have,need])=>h('li',{className:have<need?'lack':''},h('span',{},name),h('b',{},num(Math.min(have,9999))+' / '+need))),h('li',{className:d.free<d.need?'lack':''},h('span',{},'빈칸'),h('b',{},d.free+' / '+d.need))),
    h('p',{},lack?'모자란 것은 한가할 때 봇 상자에서 꺼내거나 만들어서 채웁니다.':'다 챙겼습니다. 나머지는 정해 준 보관 상자에 넣습니다.'))
  const why=d.kit.filter(v=>v[1]<v[2]&&v[3]);if(why.length)out.push(h('ul',{className:'why'},why.map(([name,,,v])=>h('li',{},h('b',{},name),' ',v))))
  if(may)out.push(h('div',{className:'row'},btn('짐 정리하기',()=>send('가방 정리해'),'small go'),btn('상자 정리하기',()=>send(d.hung?.length?'주변 상자에 있는 거 다 정리해':'상자 정리해'),'small'),btn('상자 다시 확인',()=>send('상자 확인해'),'small')))
  out.push(h('h3',{},'어떤 일을 할 때 어디로'),h('div',{className:'jobs'},d.jobs.map(j=>h('div',{className:'job'},h('b',{},j.name),j.at&&h('small',{},'일터 '+j.at.join(', ')),
    ...j.need.map(([name,n,at])=>h('p',{className:n?'':'none'},h('span',{},name),h('span',{},n?at.map(i=>i+'번').join(', ')+' 상자 · '+num(n)+'개':'상자에 없음')))))))
  const pic=n=>{const i=h('i',{});try{const v=itemImage(n);if(v)i.append(v)}catch{}return i}
  out.push(h('h3',{},'종류별 정리 상자 '+(d.hung?.length||0)+'개'),h('p',{},d.hung?.length?'액자에 걸린 물건만 넣는 상자입니다. 지도에는 하늘색 테두리로 보입니다.':'상자 앞에 액자를 걸고 물건을 넣어 두면 그 물건만 넣는 상자로 씁니다.'))
  if(d.hung?.length)out.push(h('ul',{className:'hung'},d.hung.map(b=>h('li',{title:'X '+b.at[0]+', Y '+b.at[1]+', Z '+b.at[2]},pic(b.only),h('span',{},b.word||itemName(b.only)),h('small',{className:'box-size'+(isBig(b)?' big':'')},isBig(b)?'큰':'작은'),h('b',{},b.have===null||b.have===undefined?'확인 전':num(b.have)+'개')))))
  out.push(h('h3',{},'봇 상자 '+d.boxes.length+'개'),d.boxes.some(b=>b.keep)&&h('p',{},'AI 전용 상자는 지도에 노란색 테두리로 보입니다.'))
  if(!d.boxes.length)out.push(h('p',{},'아직 상자가 없습니다. 게임에서 상자를 보면서 “.이 상자를 보관 상자로 지정해”라고 하면 거기에만 넣습니다.'))
  const big=d.boxes.filter(isBig).length;if(d.boxes.length)out.push(h('div',{className:'sizes',role:'group','aria-label':'상자 크기 고르기'},[['','전체 '+d.boxes.length],['big','큰 상자 '+big],['small','작은 상자 '+(d.boxes.length-big)]].map(([k,t])=>btn(t,()=>{only=k;redraw()},only===k?'on go':'',{'aria-pressed':String(only===k)}))))
  if(only&&d.boxes.length&&!d.boxes.some(b=>isBig(b)===(only==='big')))out.push(h('p',{},only==='big'?'큰 상자가 없습니다.':'작은 상자가 없습니다.'))
  d.boxes.forEach((b,i)=>(!only||isBig(b)===(only==='big'))&&out.push(h('section',{className:'crate'+(isBig(b)?' big':'')},h('header',{},h('b',{},mark(b),i+1+'번'+(b.keep?' AI 전용':'')+(b.only?' · '+(b.word||itemName(b.only))+'만':b.role?' · '+b.role:'')),h('span',{},b.used===null?'':b.used+' / '+b.size+'칸')),
    h('small',{},[b.at&&'X '+b.at[0]+', Y '+b.at[1]+', Z '+b.at[2],ago(b.seen)].filter(Boolean).join(' · ')),
    b.items&&(b.items.length?h('ul',{},b.items.map(([n,c,said])=>{const pic=h('i',{});try{const v=itemImage(n);if(v)pic.append(v)}catch{}return h('li',{title:said||itemName(n)},pic,h('span',{},said||itemName(n)),h('b',{},num(c)))})):h('p',{},'비어 있음')))))
  if(d.dump&&may)out.push(h('p',{},'쓰레기 버리는 자리 · '+d.dump.join(', ')))
  return out.filter(Boolean)
}
