// 큰 땅 작업의 계획판. 봇이 보내는 계획표를 위에서 내려다본 구역 지도와 진행 막대로 보여 줍니다.
const num=n=>Number(n||0).toLocaleString('ko-KR')
const span=s=>s<90?'1분쯤':s<3600?Math.max(1,Math.round(s/60))+'분쯤':Math.floor(s/3600+.09)+'시간'+(s<36000&&s%3600>=600&&s%3600<3276?' '+Math.round(s%3600/600)*10+'분':'')+'쯤'
const NAMES={ask:'확인 대기',on:'작업 중',rest:'잠시 쉬는 중',stop:'멈춤',tidy:'흙 정리 중',done:'완료'}
const LOOK=['wait','now','done','fail']
export function planBoard({h,btn,send,place}){
  const box=h('section',{id:'plan',className:'dark',hidden:true,'aria-label':'작업 계획'});place.append(box)
  let key='',open=null,shown=null
  const tileName=(t,i)=>i+1+'구역 '+['대기','작업 중','완료','못 함'][t[4]]+' '+(t[5]&&!t[2]?'가서 셀 예정':num(t[3])+'/'+num(t[2])+'칸')
  function map(p){
    const cols=Math.max(...p.tiles.map(t=>t[0]))+1,rows=Math.max(...p.tiles.map(t=>t[1]))+1,grid=h('div',{className:'plan-map',role:'img','aria-label':'구역 '+p.tiles.length+'곳 가운데 '+p.count+'곳 완료'})
    grid.style.gridTemplateColumns='repeat('+cols+',var(--t))';grid.style.gridTemplateRows='repeat('+rows+',var(--t))'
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
    const wide=open??!small,k=JSON.stringify([p,may,wide]);if(k===key)return;key=k
    const pct=p.state==='done'?100:p.pct,left=Math.max(0,p.total-p.done),row=(a,b)=>[h('dt',{},a),h('dd',{},b)]
    const toggle=h('button',{type:'button',className:'plan-head','aria-expanded':String(wide),title:wide?'계획 접기':'계획 펼치기',on:{click:()=>{open=!wide;paint(...shown)}}},h('b',{},p.title),h('span',{className:'plan-state is-'+p.state},NAMES[p.state]||''),h('span',{className:'plan-pct'},pct+'%'))
    const bar=h('div',{className:'plan-bar',role:'progressbar','aria-valuemin':0,'aria-valuemax':100,'aria-valuenow':pct,'aria-label':'진행'},h('i',{}));bar.firstChild.style.width=pct+'%'
    const sum=h('p',{className:'plan-sum'},p.state==='ask'?'약 '+num(p.total)+'칸 · '+span(p.eta)+' 걸려요':p.state==='done'||p.state==='tidy'?num(p.done)+'칸 끝':num(p.done)+' / '+num(p.total)+'칸 · '+span(p.eta)+' 남음')
    const more=wide?[map(p),h('dl',{},
      row('구역',p.count+' / '+p.tiles.length),
      left&&p.state!=='ask'?row('남은 양',num(left)+'칸'):null,
      p.box?row('범위','X '+p.box[0]+'~'+p.box[1]+', Z '+p.box[2]+'~'+p.box[3]):null,
      p.box?row('높이','Y '+p.Y+(p.title==='땅 평평하게'?'에 맞춤':' 위로')):null,
      p.pits?row('메운 구덩이',p.pits+'군데'):null,
      p.stored?row('상자에 넣음',num(p.stored)+'개'):null,
      p.crates?.length?row('상자 자리',p.crates.at(-1).join(', ')):null),p.why?h('p',{className:'plan-why'},p.why):null]:[]
    box.replaceChildren(...[toggle,bar,sum,...more.flat(),acts(p,may)].filter(Boolean))
  }
  return {paint}
}
