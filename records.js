// 수상 · 자격증 · 이수증: 항목마다 {title:'이름', org:'주최·발급 기관', date:'날짜'} 형태로 적는다. 기관과 날짜는 이름 아래 한 줄에 함께 나온다.
// img 를 적으면 뱃지 그림이 이름 앞에 붙는다.
// 세 목록은 층별 전시대에 선다: 앞에서부터 이수증 · 자격증 · 수상 순으로 판이 가로 일직선으로 줄지어 서고, 판에 마우스를 올리거나 누르면 그 판이 솟아오르며 아래에 내용이 적힌다. 비어 있는 목록은 "등록 예정" 판 한 장으로 표시된다.
const awards=[
{title:"지역기업 발굴 및 가치창출 프로그램 명칭 공모전 최우수상 · 수상작 '찾아보기UP'",org:'청주대학교 대학혁신사업단',date:'2023-04-24'}
];
const certs=[
{img:'images/badges/adobe-premiere.png',title:'Adobe Certified Professional in Digital Video Using Adobe Premiere Pro',org:'Adobe',date:'2028-10-29 만료'}
];
const courses=[
{img:'images/badges/ibm-ai-certificate.png',title:'IBM SkillsBuild Artificial Intelligence Certificate',org:'IBM SkillsBuild',date:'2026-11-30'},
{img:'images/badges/ai-fundamentals.png',title:'AI Fundamentals: Foundations for Understanding AI',org:'IBM SkillsBuild',date:'2026-11-29'},
{img:'images/badges/responsible-ai.png',title:'Responsible AI and Risk Management',org:'IBM SkillsBuild',date:'2026-11-29'},
{img:'images/badges/ai-efficiencies.png',title:'AI Efficiencies and Governance',org:'IBM SkillsBuild',date:'2026-11-30'},
{img:'images/badges/enterprise-ai.png',title:'Enterprise AI Business Solutions',org:'IBM SkillsBuild',date:'2026-11-30'},
{img:'images/badges/human-ai.png',title:'Human-AI Collaborative Planning',org:'IBM SkillsBuild',date:'2026-11-30'}
];
// 층별 전시대: 판 한 장이 항목 하나. 층(종류) 사이는 넓게, 같은 층 안은 촘촘하게 세우고 뒤로 갈수록 판이 커진다.
(function(){const box=document.querySelector('#strata');if(!box)return;
  const layers=[{kind:'이수증',key:'course',list:courses,w:300,h:190},{kind:'자격증',key:'cert',list:certs,w:340,h:216},{kind:'수상',key:'award',list:awards,w:380,h:242}];   // 앞 → 뒤
  const GAP=66,BETWEEN=132;   // 같은 층 판 사이, 층과 층 사이 거리(px)
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  const stage=el('div','st-stage'),scene=el('div','st-scene'),cap=el('div','st-cap');cap.setAttribute('aria-live','polite');stage.append(scene);box.append(stage,cap);
  const plates=[];let z=0;
  layers.forEach((L,li)=>{const items=L.list.length?L.list:[{title:L.kind+' 등록 예정'}];if(li)z-=BETWEEN;
    items.forEach((r,i)=>{if(i)z-=GAP;const sub=[r.org,r.date].filter(Boolean).join(' · ');
      const p=el('button','st-plate st-'+L.key);p.type='button';p.style.setProperty('--w',L.w+'px');p.style.setProperty('--h',L.h+'px');p.setAttribute('aria-label',[L.kind,r.title,sub].filter(Boolean).join(', '));
      const face=el('span','st-face'),head=el('span','st-head');head.append(el('b','',L.kind),el('i','',items.length>1?String(i+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0'):''));
      if(r.img){const g=el('img','st-badge');g.src=r.img;g.alt='';g.width=g.height=100;face.append(g)}
      face.append(head,el('span','st-title',r.title));if(sub)face.append(el('span','st-sub',sub));
      p.append(face,el('span','st-top'),el('span','st-side'));p._z=z;p._d={kind:L.kind,key:L.key,title:r.title,sub};plates.push(p);scene.append(p)})});
  // 판을 가로 일직선으로 세운다: 밑변 왼쪽 끝이 한 줄에 놓이고, 앞(왼쪽) 판이 뒤 판을 가린다. 판 면만 사선으로 눕혀 보인다(.st-plate 의 matrix)
  const last=plates[plates.length-1];plates.forEach((p,i)=>{p.style.setProperty('--x',-p._z+'px');p.style.zIndex=plates.length-i});
  const TW=-z+parseFloat(last.style.getPropertyValue('--w'))*.62+8;scene.style.setProperty('--tw',TW+'px');
  const chip=el('span','st-chip'),ct=el('b'),cs=el('i');cap.append(chip,ct,cs);
  function pick(p){plates.forEach(q=>q.classList.toggle('on',q===p));box.classList.add('picked');chip.textContent=p._d.kind;chip.className='st-chip st-'+p._d.key;ct.textContent=p._d.title;cs.textContent=p._d.sub}
  plates.forEach(p=>{p.addEventListener('focus',()=>pick(p));p.addEventListener('click',()=>pick(p))});
  // 마우스: 판이 솟으면 그 아래 판이 커서 밑에 드러나므로, 커서가 실제로 움직였고 앞선 움직임이 끝난 뒤에만 바꾼다(가만히 둔 커서 밑에서 판이 번갈아 튀는 것을 막는다)
  let lx=-1,ly=-1,lt=0;scene.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||(e.clientX===lx&&e.clientY===ly))return;lx=e.clientX;ly=e.clientY;const p=e.target.closest('.st-plate'),now=performance.now();if(!p||p.classList.contains('on')||now-lt<450)return;lt=now;pick(p)});
  pick(plates[plates.length-1]);   // 처음에는 맨 뒤(수상) 판이 올라와 있다
  // 무대 폭에 맞춰 전시대 전체 크기를 줄이거나 키운다
  function fit(){const s=Math.max(.3,Math.min(1.05,stage.clientWidth/(TW+16)));box.style.setProperty('--s',s)}
  fit();if('ResizeObserver' in window)new ResizeObserver(fit).observe(stage);else addEventListener('resize',fit)})();
// 메뉴: 지금 보고 있는 구역의 메뉴를 강조한다.
const navLinks=[...document.querySelectorAll('.navlinks a')],navSections=navLinks.map(a=>document.querySelector(a.getAttribute('href')));
function markNav(){const line=window.innerHeight*.35;let current=0;navSections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=line)current=i});if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2&&navSections[navSections.length-1].getBoundingClientRect().top<window.innerHeight)current=Math.max(current,navSections.findLastIndex(s=>s.getBoundingClientRect().top<window.innerHeight*.8));navLinks.forEach((a,i)=>{if(i===current)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',markNav,{passive:true});window.addEventListener('resize',markNav);markNav();
// 스크롤해서 구역이 화면에 들어오면 나타난다.
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.records,.about').forEach(s=>{s.classList.add('reveal');io.observe(s)})}
