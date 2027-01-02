// 창고. 빠다봇이 늘 들고 다닐 짐, 봇 상자마다 든 것, 일할 때 어느 상자로 가는지를 보여 줍니다.
import {manual,description,title as itemTitle} from './box-policy.mjs?v=23f34771bb'
const num=n=>Number(n||0).toLocaleString('ko-KR')
const ago=t=>{if(!t)return '아직 안 열어 봄';const m=Math.floor((Date.now()-t)/60000);return m<1?'방금 확인':m<60?m+'분 전 확인':m<1440?Math.floor(m/60)+'시간 전 확인':Math.floor(m/1440)+'일 전 확인'}
// 3D 지도에 테두리와 이름표로 표시할 상자. AI 전용 상자와 액자를 건 종류별 정리 상자입니다.
export function crates(d){
  const ai=(d?.ai||(d?.boxes||[]).filter(b=>b.keep&&b.at)).map(b=>({at:b.at,...(b.two&&{two:b.two}),...(b.only&&{only:b.only}),ai:true})),has=new Set(ai.flatMap(b=>[b.at.join(),b.two?[b.two[0],b.at[1],b.two[1]].join():'']))
  const list=[...ai,...(d?.hung||[]).filter(b=>!has.has(b.at.join())).map(b=>({at:b.at,...(b.two&&{two:b.two}),only:b.only}))]
  // 표지판을 읽고 기억한 주인. 테두리와 함께 이름표를 띄웁니다(빠다씨 지시, 2026-12-29 01:33).
  for(const o of d?.owned||[]){const c=list.find(c=>same(c,o.at)||same(o,c.at));if(c)c.who=o.who;else list.push({at:o.at,...(o.two&&{two:o.two}),who:o.who})}
  return list
}
// 지도에서 누른 상자의 카드. d는 창고 소식, at은 누른 칸입니다. 큰 상자는 두 칸 가운데 어느 쪽을 눌러도 같은 상자입니다.
const same=(b,at)=>!!b&&b.at[1]===at[1]&&(b.at[0]===at[0]&&b.at[2]===at[2]||!!b.two&&b.two[0]===at[0]&&b.two[1]===at[2])
const chestViewKey='ppada.chestView'
let chestView='grid'
try{if(localStorage.getItem(chestViewKey)==='list')chestView='list'}catch{}

// 지도 위 같은 카드 안에서만 전환합니다. 상자를 열거나 물건을 옮기는 명령은 보내지 않습니다.
function chestContents(v,list,{h,btn,itemImage,itemName}){
  if(!v.items)return list
  const size=isBig(v)?54:27,exact=Array.isArray(v.slots)&&v.slots.every(([i])=>Number.isInteger(i)&&i>=0&&i<size),labels=new Map(v.items.map(([n,,word])=>[n,word||itemName(n)]))
  const entries=exact?v.slots:v.items.map(([n,count],i)=>[i,n,count])
  const cells=Array.from({length:size},()=>h('span',{className:'chest-slot','aria-hidden':'true'}))
  const hint=!v.items.length?'비어 있습니다.':exact?'아이템을 가리키거나 눌러 보세요.':'품목별 합계 · 칸 위치 미확인'
  const info=h('div',{className:'chest-info'},hint)
  for(const [i,n,count] of entries){
    if(!cells[i])continue
    const word=(labels.get(n)||itemName(n))+' × '+num(count)
    const detail=exact?(i+1)+'번 칸 · '+word:'합계 · '+word
    const show=()=>{info.textContent=detail},reset=()=>{info.textContent=hint}
    const cell=h('span',{className:'chest-slot filled',tabIndex:0,role:'img','aria-label':detail,
      on:{mouseenter:show,mouseleave:reset,focus:show,blur:reset,click:show}})
    try{const image=itemImage(n);if(image)cell.append(image)}catch{}
    if(!cell.childElementCount)cell.append((labels.get(n)||n).slice(0,1))
    if(count>1)cell.append(h('b',{className:count>=1000?'many':count>=100?'hundreds':''},String(count)))
    cells[i]=cell
  }
  const grid=h('div',{className:'chest-panel'},h('div',{className:'chest-grid'},cells),info)
  const inventory=btn('인벤토리',()=>select('grid'),'small'),summary=btn('목록',()=>select('list'),'small')
  const body=h('div',{className:'chest-body'+(size===54?' large':'')},grid,list)
  function render(){
    const show=chestView==='grid'
    inventory.setAttribute('aria-pressed',String(show))
    summary.setAttribute('aria-pressed',String(!show))
    grid.style.visibility=show?'visible':'hidden'
    list.hidden=show
  }
  function select(mode){
    chestView=mode
    try{localStorage.setItem(chestViewKey,mode)}catch{}
    render()
  }
  render()
  return h('div',{className:'chest-views'},h('div',{className:'chest-switch',role:'group','aria-label':'상자 보기 방식'},inventory,summary),body)
}

export function boxCard(d,at,{seen,h,btn,send,close,itemImage,itemName,go,edit}){
  // 봇이 답하기 전에는 목록에 있던 것을 먼저 보여 주고, 다른 봇이 나중에 열어 봤으면 그 봇이 본 것을 씁니다.
  let v=d?.look&&same(d.look,at)?d.look:null;const spot=at.join(' ')
  if(seen?.items&&(!v||!v.gone&&(seen.seen||0)>(v.seen||0)))v={may:true,...v,...(!v&&{at,ai:!!seen.ai,only:seen.only,word:seen.word,tidy:!!(seen.only||seen.ai&&seen.items.length),kind:seen.only?seen.word||itemName(seen.only):seen.items.length===1?itemName(seen.items[0][0]):''}),items:seen.items,slots:seen.slots,size:seen.size||v?.size||27,two:seen.two||v?.two,seen:seen.seen,used:seen.used??null}
  if(v?.gone)return [h('p',{},'그 자리에 상자가 없습니다.')]
  if(!v)return [h('h2',{},'상자'),h('p',{role:'status'},'무슨 상자인지 확인하는 중입니다')]
  const kind=v.kind&&v.kind!=='빈 상자'?v.kind+' 상자':v.items&&!v.items.length?'빈 상자':'상자',marks=[isBig(v)?'큰 상자':'작은 상자',v.ai&&'AI 전용',v.crop&&'농작물용',v.framed&&'액자 걸림',v.no&&'쓰지 말라고 한 상자'].filter(Boolean)
  const out=[h('h2',{},kind),h('p',{className:'box-marks'},marks.join(' · '))]
  if(manual(v.rule)){
    out[0]=h('h2',{},v.rule.mode==='all'?'보관 상자':'품목 지정 상자')
    out.push(h('p',{className:'box-tidy'},description(v.rule)),h('p',{},'직접 고른 설정이 액자보다 우선합니다.'))
  }else if(v.tidy||v.only)out.push(h('p',{className:'box-tidy'},v.only?(v.framed?'액자 또는 전용 설정 · ':'전용 설정 · ')+(v.word||itemName(v.only))+'만 넣습니다.':'봇이 정리하는 상자입니다.'))
  const last=(seen?.lastPut?.at||0)>(v.lastPut?.at||0)?seen.lastPut:v.lastPut
  if(last)out.push(h('p',{className:'box-marks'},'최근 봇 입고 · '+(last.by?last.by+'호':last.tag)+' · '+ago(last.at).replace(' 확인',''),h('br',{}),last.items.map(([n,k])=>itemTitle(n)+' × '+num(k)).join(', ')))
  if(v.owner)out.push(h('p',{className:'box-owner'},'주인: '+v.owner))
  if(v.sign)out.push(h('p',{},'표지판: '+v.sign))
  if(edit&&v.editable===false)out.push(h('p',{},'보호된 상자이거나 현재 위치에서 확인할 수 없습니다.'))
  if(v.items)out.push(chestContents(v,v.items.length?h('ul',{className:'box-items'},v.items.map(([n,c,said])=>{const pic=h('i',{});try{const e=itemImage(n);if(e)pic.append(e)}catch{}return h('li',{title:said||itemName(n)},pic,h('span',{},said||itemName(n)),h('b',{},num(c)))})):h('p',{},'비어 있습니다.'),{h,btn,itemImage,itemName}),h('p',{},(v.used==null?'':v.used+' / '+(isBig(v)?54:27)+'칸 · ')+ago(v.seen)))
  else out.push(h('p',{},v.may?'아직 안 열어 봐서 무엇이 들었는지 모릅니다.':'주인이 있는 상자라 봇이 마음대로 열지 않습니다.'))
  out.push(h('div',{className:'stack'},edit&&v.editable&&btn('보관 품목 선택',()=>edit(v),'go'),v.ai?btn('AI 전용 풀기',()=>send('상자 해제 '+spot)):btn('AI 전용으로 지정',()=>send('상자 지정 '+spot),'go'),v.may&&btn(v.items?'다시 열어 보고 확인':'열어 보고 확인',()=>send('상자 열기 '+spot)),go&&btn('이쪽으로 가기',()=>{close();go()})))
  return out.filter(Boolean)
}
// 지도에서 누른 상자의 속. 봇마다 열어 본 때가 다르므로 여러 봇의 목록(list) 가운데 가장 나중에 본 것을 씁니다(빠다씨 지시, 2026-12-28 11:52: “상자를 클릭해서 무슨 재료가 있는지 확인할 수 있게 해줘”).
export function crateAt(list,at){
  const on=b=>b?.at&&b.at[1]===at[1]&&(b.at[0]===at[0]&&b.at[2]===at[2]||b.two&&b.two[0]===at[0]&&b.two[1]===at[2]);let out=null
  for(const d of list)for(const [l,ai] of [[d?.ai,true],[d?.boxes,null],[d?.hung,false],[d?.owned,null]])for(const b of l||[])if(on(b)){
    out??={at:b.at,seen:0,items:null,used:null};if((b.lastPut?.at||0)>(out.lastPut?.at||0))out.lastPut=b.lastPut;if(ai??b.keep)out.ai=true;out.two??=b.two;out.who??=b.who;out.only??=b.only;out.word??=b.word;out.size??=b.size
    if(b.items&&(b.seen||0)>=out.seen)Object.assign(out,{items:b.items,slots:b.slots,seen:b.seen||0,used:b.used??out.used,size:b.size||out.size})
  }
  return out
}
export function cratePop(c,{h,btn,itemImage,itemName,go,check}){
  const big=isBig(c),pic=n=>{const i=h('i',{});try{const v=itemImage(n);if(v)i.append(v)}catch{}return i}
  return [h('h2',{},h('span',{className:'box-size'+(big?' big':'')},big?'큰 상자':'작은 상자'),' '+(c.ai?'AI 전용':c.only?'종류별 정리':c.who?c.who+'님 상자':'상자')+(c.only?' · '+(c.word||itemName(c.only))+'만':'')),
    c.who&&(c.ai||c.only)&&h('p',{className:'box-owner'},'주인: '+c.who),
    h('p',{},(c.used===null||c.used===undefined?'':c.used+' / '+(big?54:27)+'칸 · ')+ago(c.seen)),
    chestContents(c,c.items?.length?h('ul',{className:'crate-in'},c.items.map(([n,k,said])=>h('li',{title:said||itemName(n)},pic(n),h('span',{},said||itemName(n)),h('b',{},num(k))))):h('p',{},c.items?'비어 있습니다.':'봇이 아직 열어 보지 않아 속을 모릅니다.'),{h,btn,itemImage,itemName}),
    h('div',{className:'row'},go&&btn('이 상자로 이동',go,'small go'),check&&btn('상자 다시 확인',check,'small'))].filter(Boolean)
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
  d.boxes.forEach((b,i)=>(!only||isBig(b)===(only==='big'))&&out.push(h('section',{className:'crate'+(isBig(b)?' big':'')},h('header',{},h('b',{},mark(b),i+1+'번'+(b.keep?' AI 전용':'')+(manual(b.rule)?' · '+description(b.rule):b.only?' · '+(b.word||itemName(b.only))+'만':b.role?' · '+b.role:'')),h('span',{},b.used===null?'':b.used+' / '+b.size+'칸')),
    h('small',{},[b.at&&'X '+b.at[0]+', Y '+b.at[1]+', Z '+b.at[2],ago(b.seen)].filter(Boolean).join(' · ')),
    b.items&&(b.items.length?h('ul',{},b.items.map(([n,c,said])=>{const pic=h('i',{});try{const v=itemImage(n);if(v)pic.append(v)}catch{}return h('li',{title:said||itemName(n)},pic,h('span',{},said||itemName(n)),h('b',{},num(c)))})):h('p',{},'비어 있음')))))
  if(d.dump&&may)out.push(h('p',{},'쓰레기 버리는 자리 · '+d.dump.join(', ')))
  return out.filter(Boolean)
}
