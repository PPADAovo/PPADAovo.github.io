'use strict'
const $=id=>document.getElementById(id)
const local=location.origin==='http://127.0.0.1:18786'
const offline=location.protocol==='file:'
const root='https://ppadaovo.github.io/'
const icons={
 control:'M4 7h16l2 11-3 1-4-4H9l-4 4-3-1z M6 11h4 M8 9v4 M15 12h.1 M18 10h.1',
 view:'M2 12Q12-3 22 12Q12 27 2 12z M15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
 film:'M3 4h18v16H3z M10 9l5 3-5 3z M6 4v16 M18 4v16',
 build:'M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7',
 shop:'M3 10l2-6h14l2 6M3 10q3 5 6 0 3 5 6 0 3 5 6 0 M5 13v7h14v-7 M10 20v-5h4v5',
 admin:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5z M8 11l3 3 5-6',
 local:'M2 4h20v13H2z M12 17v4 M7 21h10',
 copy:'M8 8h12v13H8z M4 16V3h12',open:'M5 19L19 5M6 5h13v13'
}
function icon(id){
 const ns='http://www.w3.org/2000/svg',n=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path')
 n.setAttribute('viewBox','0 0 24 24');n.setAttribute('aria-hidden','true');p.setAttribute('d',icons[id]);n.append(p);return n
}
function el(tag,text='',cls=''){const n=document.createElement(tag);n.className=cls;n.textContent=text;return n}
let pick='전체',rooms=[],noticeTimer
const categories=['전체','서버별','다시보기','건축','관리']
for(const name of categories){
 const b=el('button',name)
 b.onclick=()=>{pick=name;render()}
 $('filters').append(b)
}
$('search').oninput=render
function note(text){
 $('notice').hidden=false;$('notice').textContent=text
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('notice').hidden=true,3500)
}
function card(g,name,role,desc,href,kind,art,open='열기',copy=href){
 const n=el('article','','card '+kind),line=el('div','','line'),tile=el('span','','tile'),a=el('a',open),actions=el('div','','actions')
 tile.append(icon(art));line.append(tile,el('h3',name),el('span',role,'badge'))
 a.href=href;a.target='_blank';a.rel='noopener noreferrer';a.append(icon('open'));actions.append(a)
 if(copy){
   const b=el('button',kind==='control'||kind==='view'?'초대 링크 복사':'링크 복사')
   b.append(icon('copy'))
   b.onclick=async()=>{
     try{await navigator.clipboard.writeText(copy);note(name+' 링크를 복사했습니다.')}
     catch{prompt('복사할 주소',copy)}
   }
   actions.append(b)
 }
 n.append(line,el('p',desc),actions)
 g.append(n)
}
function render(){
 const q=$('search').value.replace(/\s/g,'').toLowerCase()
 const sections=[]
 for(const b of $('filters').children)b.setAttribute('aria-pressed',String(b.textContent===pick))
 function group(category,title,caption){
   const s=el('section'),head=el('div','','sectionTitle'),g=el('div','','grid')
   head.append(el('h2',title),el('small',caption));s.append(head,g)
   sections.push({category,s,g});return g
 }
 const special=offline||local
 $('context').textContent=special?'내 PC 전용':'서비스 안내'
 $('intro').textContent=special?'내가 쓸 화면은 바로 열고, 공유할 때는 알맞은 권한의 링크를 고르세요.':'내 봇은 전체 조작실에서, 초대받은 서버는 초대 링크로 여세요.'
 const admin=group('관리','내 봇 조작','')
 card(admin,'빠다봇 전체 조작실','운영자용','1~6호를 조작하고 평지화 구역을 설정합니다. 로그인한 계정으로 바로 연결되며 초대 링크는 필요 없습니다.',root+'ppadabot/control.html?v=da36bec21a1d','owner','control','전체 조작실 열기')
 if(special)card(admin,'서버별 링크 관리','녹화 PC 사용자','초대 링크를 복사하거나 재발급합니다. 조작만 끄거나 서버 공유를 중지할 수 있습니다.','http://127.0.0.1:18786/rooms.html','local','admin','관리 열기',null)
 const groupRoom=group('서버별',special?'서버 전용 화면':'초대받은 서버',special?'조작과 관람은 권한이 달라요':'서버 운영자가 보내 준 링크로 입장하세요')
 const task='채굴·농사·창고·영역 작업을 명령합니다. 해당 서버의 봇만 조작할 수 있습니다. 렐름 초대 링크(realms.gg)를 넣고 구글로 로그인한 뒤, 게임 채팅으로 내 마크 계정을 확인하면 됩니다.'
 const view='봇을 바꿔가며 실시간 화면과 7일 기록을 봅니다. 채팅·행동 기록은 접혀 있고 명령은 보낼 수 없습니다.'
 if(offline){
   card(groupRoom,'헤니서버 조작실','조작 초대자',task,'헤니서버-조작실.html','control','control','조작실 열기',null)
   card(groupRoom,'헤니서버 관람실','관람 초대자',view,'헤니서버-관람실.html','view','view','관람실 열기',null)
 }else if(local&&rooms.length){
   for(const r of rooms){
     if(r.controlLink)card(groupRoom,r.title+' 조작실','조작 초대자',task,r.controlLink,'control','control','조작실 열기',r.controlLink)
     card(groupRoom,r.title+' 관람실','관람 초대자',view,'room.html#'+r.link.split('#')[1],'view','view','관람실 열기',r.link)
   }
 }else{
   card(groupRoom,'서버 조작실','조작 초대자',task,root+'replay/','control','control','초대 링크 입력',null)
   card(groupRoom,'서버 관람실','관람 초대자',view,root+'replay/','view','view','초대 링크 입력',null)
 }
 const replay=group('다시보기','다시보기','공개 장면과 전체 기록 구분')
 card(replay,'고른 장면 모음','누구나','공개된 작업 장면을 골라 시점과 재생 속도를 바꿔 봅니다. 로그인 없이 열립니다.',root+'ppada-replay/','','film')
 if(special)card(replay,'전체 녹화 기록','녹화 PC 사용자','모든 서버의 최근 7일 기록을 시간별로 확인합니다. 녹화 PC에서만 열립니다.','http://127.0.0.1:18786/','local','local','기록 열기',null)
 const build=group('건축','건축 서비스','일반 조작 링크와 별도 이용')
 card(build,'빠다 건축소','주문 고객','건축 상품과 주문 방법을 확인하는 곳입니다. 유료 건축을 맡길 때 이용하세요.',root+'ppada-shop/','build','shop')
 card(build,'빠다 건축실','도면 작업자','건축 도면을 열고 층별 블록과 필요한 재료를 살펴봅니다. 주문이나 봇 조작 권한은 별도입니다.',root+'ppada-build/','build','build')
 const out=$('groups');out.replaceChildren()
 for(const {category,s,g} of sections){
   if(pick!=='전체'&&pick!==category)continue
   for(const n of [...g.children])if(!n.textContent.replace(/\s/g,'').toLowerCase().includes(q))n.remove()
   if(g.children.length)out.append(s)
 }
 $('empty').hidden=!!out.children.length
}
render()
if(local)fetch('/manage',{headers:{'X-PB-Replay':'1'},cache:'no-store'}).then(r=>r.json()).then(rows=>{
 rooms=rows.filter(r=>!r.removed&&r.link&&(r.online.length||r.controlLink)).sort((a,b)=>Number(!!b.controlLink)-Number(!!a.controlLink))
 render()
}).catch(()=>note('초대 링크를 불러오지 못했어요. 새로고침해 주세요.'))
