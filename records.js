// 수상 · 자격증 · 이수증: 항목마다 {title:'이름', org:'주최·발급 기관', date:'날짜'} 형태로 적는다. 기관과 날짜는 이름 아래 한 줄에 함께 나온다.
// img 를 적으면 뱃지 그림이 이름 앞에 붙는다.
// 세 목록이 각각 뉴스 속보 자막처럼 왼쪽으로 흐른다. 비어 있는 목록은 "등록 예정"으로 표시된다.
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
const tickers=[];
function renderTicker(list,target,kind,still){const box=document.querySelector(target);if(!box)return;
  const label=document.createElement('span');label.className='tk-label';label.textContent=kind;
  const view=document.createElement('div');view.className='tk-view';const track=document.createElement('div');track.className='tk-track';view.append(track);box.append(label,view);
  const items=list.length?list:[{title:kind+' 등록 예정'}];if(items.some(r=>r.img))box.classList.add('has-badge');
  const one=hidden=>items.map(r=>{const s=document.createElement('span');s.className='tk-item';if(hidden)s.setAttribute('aria-hidden','true');if(r.img){const g=document.createElement('img');g.src=r.img;g.alt='';g.width=g.height=100;s.append(g)}const x=document.createElement('span');x.className='tk-text';const b=document.createElement('b');b.textContent=r.title;x.append(b);const sub=[r.org,r.date].filter(Boolean).join(' · ');if(sub){const o=document.createElement('i');o.textContent=sub;x.append(o)}s.append(x);return s});
  if(still){box.classList.add('still');track.append(...one(false));return}tickers.push({view,track,one});}
// 묶음 하나가 띠보다 길어질 때까지 되풀이해 채우고, 그 전체를 한 번 더 붙여 끊김 없이 돈다. 속도는 초당 70px
function fitTickers(){tickers.forEach(t=>{t.track.replaceChildren(...t.one(false));const w=t.view.clientWidth;let n=1;while(t.track.scrollWidth<w&&n++<14)t.track.append(...t.one(true));
  const half=t.track.scrollWidth;[...t.track.children].forEach(c=>{const d=c.cloneNode(true);d.setAttribute('aria-hidden','true');t.track.append(d)});t.track.style.setProperty('--tk',Math.max(12,half/70)+'s')})}
renderTicker(awards,'#awardList','수상',true);renderTicker(certs,'#certList','자격증',true);   // 수상·자격증은 멈춰 있고 이수증만 흐른다
renderTicker(courses,'#courseList','이수증');
fitTickers();let tkW=innerWidth;addEventListener('resize',()=>{if(innerWidth!==tkW){tkW=innerWidth;fitTickers()}});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitTickers);
// 메뉴: 지금 보고 있는 구역의 메뉴를 강조한다.
const navLinks=[...document.querySelectorAll('.navlinks a')],navSections=navLinks.map(a=>document.querySelector(a.getAttribute('href')));
function markNav(){const line=window.innerHeight*.35;let current=0;navSections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=line)current=i});if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2&&navSections[navSections.length-1].getBoundingClientRect().top<window.innerHeight)current=Math.max(current,navSections.findLastIndex(s=>s.getBoundingClientRect().top<window.innerHeight*.8));navLinks.forEach((a,i)=>{if(i===current)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',markNav,{passive:true});window.addEventListener('resize',markNav);markNav();
// 스크롤해서 구역이 화면에 들어오면 나타난다.
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.records,.about').forEach(s=>{s.classList.add('reveal');io.observe(s)})}
