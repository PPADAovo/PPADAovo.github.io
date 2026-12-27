import {zoneMap,TINT} from './area.mjs?v=f5e1dcc773'
// 봇이 물어본 것을 화면에서 바로 대답하는 상자(빠다씨 지시, 2026-12-26). 계획을 세우고 묻는 것은 계획판의 시작·취소로 답합니다.
export function askBoard({h,btn,send,place}){
  const box=h('section',{id:'ask',className:'dark',hidden:true,role:'status','aria-label':'빠다봇의 질문'});place.append(box);let key='',sent=''
  function paint(q,{may=false}={}){
    const id=q?q.at+q.text:'';if(!may||!q||sent===id){box.hidden=true;key='';return}
    if(key===id){box.hidden=false;return}key=id;box.hidden=false
    const say=text=>async()=>{sent=id;box.hidden=true;await send(text)}
    box.replaceChildren(h('p',{},q.text,q.alt&&h('span',{className:'alt'},' '+q.alt)),h('div',{className:'plan-acts'},btn(q.yes,say('응'),'small go'),btn(q.no,say('아니'),'small')))
  }
  return {paint}
}
// 큰 땅 작업의 계획판. 봇이 보내는 계획표를 위에서 내려다본 구역 지도와 진행 막대로 보여 줍니다.
const num=n=>Number(n||0).toLocaleString('ko-KR')
const span=s=>s<90?'1분쯤':s<3600?Math.max(1,Math.round(s/60))+'분쯤':Math.floor(s/3600+.09)+'시간'+(s<36000&&s%3600>=600&&s%3600<3276?' '+Math.round(s%3600/600)*10+'분':'')+'쯤'
const NAMES={ask:'확인 대기',on:'작업 중',rest:'잠시 쉬는 중',stop:'멈춤',tidy:'흙 정리 중',done:'완료'}
const KEEP='ppada-plan-fold'
const LOOK=['wait','now','done','fail','mate']
export function planBoard({h,btn,send,place}){
  const box=h('section',{id:'plan',className:'dark',hidden:true,'aria-label':'작업 계획'});place.append(box)
  // 상자는 통째로 접을 수 있습니다. 접으면 제목과 퍼센트만 남고, 접어 둔 것은 이 브라우저가 기억합니다(빠다씨 지시, 2026-12-26).
  let key='',open=null,shown=null,shut=false;try{shut=localStorage.getItem(KEEP)==='1'}catch{}
  const fold=v=>{shut=v;try{localStorage.setItem(KEEP,v?'1':'0')}catch{}paint(...shown);box.querySelector('.plan-head')?.focus({preventScroll:true})}
  const tileName=(t,i)=>i+1+'구역 '+['대기','작업 중','완료','못 함','다른 봇이 하는 중'][t[4]]+' '+(t[5]&&!t[2]?'가서 셀 예정':num(t[3])+'/'+num(t[2])+'칸')
  // 원은 마인크래프트 원 도안처럼 블록 하나를 점 하나로 찍습니다. 파는 칸과 똑같은 모양입니다(빠다씨 지시, 2026-12-27 16:50: “원 그리는 사이트 있잖아 그거처럼”).
  function dots(p){
    const {r,g,s}=p.zones,own=zoneMap(r,g),W=2*r+1,k=Math.max(1,Math.min(12,Math.floor(720/W))),c=h('canvas',{className:'plan-dots',role:'img','aria-label':'반경 '+r+'칸 원, 구역 '+s.length+'곳 가운데 '+[...s].filter(v=>v==='2').length+'곳 완료'}),q=c.getContext('2d');c.width=c.height=W*k
    const ink=(a,m)=>'rgb('+a.map(v=>Math.round(v*m)).join()+')',tone=[[132,138,150],...TINT.slice(1)]
    for(let z=0;z<W;z++)for(let x=0;x<W;x++){const i=own[x+z*W];if(i<0)continue
      const edge=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const X=x+a,Z=z+b;return X<0||Z<0||X>=W||Z>=W||own[X+Z*W]!==i});q.fillStyle=ink(tone[+s[i]]||tone[0],(edge?.72:1)-((x+z)&1?.07:0));q.fillRect(x*k,z*k,k,k)}
    return c
  }
  function map(p){
    if(p.zones)return dots(p)
    const cols=Math.max(...p.tiles.map(t=>t[0]))+1,rows=Math.max(...p.tiles.map(t=>t[1]))+1,grid=h('div',{className:'plan-map',role:'img','aria-label':'구역 '+p.tiles.length+'곳 가운데 '+p.count+'곳 완료'})
    grid.style.gridTemplateColumns='repeat('+cols+',var(--t))';grid.style.gridTemplateRows='repeat('+rows+',var(--t))'
    if(p.round){const [x,z,r]=p.round.map(v=>'calc(var(--t)*'+v.toFixed(3)+')');grid.classList.add('round');grid.style.clipPath='circle('+r+' at '+x+' '+z+')'} // 반경으로 시킨 땅은 네모 계단이 아니라 원으로 보입니다(빠다씨 지시, 2026-12-27: “이건 원이 아니잖아”).
    p.tiles.forEach((t,i)=>{const c=h('span',{className:LOOK[t[4]]+(t[5]?' far':''),title:tileName(t,i)},h('i',{}));c.style.gridColumn=t[0]+1;c.style.gridRow=t[1]+1;c.firstChild.style.height=(t[4]===2?100:t[2]?Math.min(100,t[3]/t[2]*100):0)+'%';grid.append(c)})
    return grid
  }
  function acts(p,may){
    if(!may)return null
    const say=text=>async e=>{e.currentTarget.disabled=true;await send(text)}
    if(p.state==='ask')return h('div',{className:'plan-acts'},btn('시작',say('응'),'small go'),btn('취소',say('아니'),'small'))
    if(p.state==='stop')return h('div',{className:'plan-acts'},btn('이어서 하기',say('이어서 해'),'small go'))
    if(p.state==='on'||p.state==='rest'||p.state==='tidy')return h('div',{className:'plan-acts'},btn('멈추기',say('멈춰'),'small'))
    return null
  }
  function paint(p,{may=false,small=false}={}){
    shown=[p,{may,small}];box.hidden=!p?.tiles?.length;if(box.hidden){key='';return}
    const wide=open??!small,folded=shut&&p.state!=='ask',k=JSON.stringify(folded?[p.title,p.state,p.pct,p.tail,may]:[p,may,wide]);if(k===key)return;key=k
    const pct=p.state==='done'?100:p.pct,left=Math.max(0,p.total-p.done),row=(a,b)=>[h('dt',{},a),h('dd',{},b)]
    const toggle=h('button',{type:'button',className:'plan-head','aria-expanded':String(!folded),title:folded?'작업 상자 펼치기':'작업 상자 접기',on:{click:()=>fold(!folded)}},h('b',{},p.title),!folded&&h('span',{className:'plan-state is-'+p.state},NAMES[p.state]||''),h('span',{className:'plan-pct'},pct+'%'),p.state!=='ask'&&h('span',{className:'plan-mark','aria-hidden':'true'},folded?'▼':'▲'))
    box.classList.toggle('folded',folded);if(folded)return box.replaceChildren(toggle)
    const bar=h('div',{className:'plan-bar',role:'progressbar','aria-valuemin':0,'aria-valuemax':100,'aria-valuenow':pct,'aria-label':'진행'},h('i',{}));bar.firstChild.style.width=pct+'%'
    const sum=h('p',{className:'plan-sum'},p.state==='ask'?'약 '+num(p.total)+'칸 · '+span(p.eta)+' 걸려요':p.state==='done'||p.state==='tidy'?num(p.done)+'칸 끝':p.tail?'마무리 · '+p.tail:num(p.done)+' / '+num(p.total)+'칸 · '+span(p.eta)+' 남음')
    const detail=h('button',{type:'button',className:'plan-more','aria-expanded':String(wide),on:{click:()=>{open=!wide;paint(...shown)}}},wide?'구역 지도 접기':'구역 지도 보기')
    const more=wide?[map(p),h('dl',{},
      row('구역',p.count+' / '+(p.n||p.tiles.length)),
      left&&p.state!=='ask'?row('남은 양',num(left)+'칸'):null,
      p.box?row('범위','X '+p.box[0]+'~'+p.box[1]+', Z '+p.box[2]+'~'+p.box[3]):null,
      p.box?row('높이','Y '+p.Y+(p.title==='땅 평평하게'?'에 맞춤':' 위로')):null,
      p.pits?row('메운 구덩이',p.pits+'군데'):null,
      p.stored?row('상자에 넣음',num(p.stored)+'개'):null,
      p.crates?.length?row('상자 자리',p.crates.at(-1).join(', ')):null),p.why?h('p',{className:'plan-why'},p.why):null]:[]
    box.replaceChildren(...[toggle,bar,sum,detail,...more.flat(),acts(p,may)].filter(Boolean))
  }
  return {paint}
}
