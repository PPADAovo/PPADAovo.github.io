// 항목마다 title, org, date를 적고, 필요하면 배지(img), 짧은 제목(headline), 부연 설명(description)을 추가합니다.
const awards = [{
  title: "지역기업 발굴 및 가치창출 프로그램 명칭 공모전 최우수상 · 수상작 '찾아보기UP'",
  headline: '최우수상 · 찾아보기UP',
  description: '지역기업 발굴 및 가치창출 프로그램 명칭 공모전',
  org: '청주대학교 대학혁신사업단', date: '2023-04-24', img: 'images/badges/award.svg'
}];
const certs = [{
  title: 'Adobe Certified Professional in Digital Video Using Adobe Premiere Pro',
  headline: 'Adobe Certified Professional',
  description: 'in Digital Video Using Adobe Premiere Pro',
  org: 'Adobe', date: '2028-10-29 만료', img: 'images/badges/adobe-premiere.png'
}];
const courses = [
  {img:'images/badges/ibm-ai-certificate.png',title:'IBM SkillsBuild Artificial Intelligence Certificate',org:'IBM SkillsBuild',date:'2026-11-30'},
  {img:'images/badges/ai-fundamentals.png',title:'AI Fundamentals: Foundations for Understanding AI',org:'IBM SkillsBuild',date:'2026-11-29'},
  {img:'images/badges/responsible-ai.png',title:'Responsible AI and Risk Management',org:'IBM SkillsBuild',date:'2026-11-29'},
  {img:'images/badges/ai-efficiencies.png',title:'AI Efficiencies and Governance',org:'IBM SkillsBuild',date:'2026-11-30'},
  {img:'images/badges/enterprise-ai.png',title:'Enterprise AI Business Solutions',org:'IBM SkillsBuild',date:'2026-11-30'},
  {img:'images/badges/human-ai.png',title:'Human-AI Collaborative Planning',org:'IBM SkillsBuild',date:'2026-11-30'}
];

(function () {
  const root = document.getElementById('credentials');
  if (!root) return;

  function el(tag, text) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  }

  function entry(item) {
    const row = el('article');
    row.className = 'credential';
    if (item.img) {
      const badge = el('img');
      badge.alt = '';
      badge.width = badge.height = 46;
      badge.addEventListener('error', () => badge.remove(), {once:true});
      badge.src = item.img;
      row.append(badge);
    }
    const heading = el('h4', item.headline || item.title);
    if (item.headline) heading.title = item.title;
    row.append(heading);
    if (item.description) row.append(el('p', item.description));
    const meta = el('small');
    if (item.org) meta.append(el('span', item.org));
    if (item.date) meta.append(el('span', item.date));
    if (meta.childElementCount) row.append(meta);
    return row;
  }

  function group(name, items) {
    const section = el('div');
    section.className = 'credential-group';
    const body = el('div');
    body.append(entry(items[0] || {title:'등록 예정'}));
    if (items.length > 1) {
      const more = el('details');
      const toggle = el('summary');
      toggle.append(el('span', name + ' ' + (items.length - 1) + '건 더 보기'), el('span', name + ' 접기'));
      more.append(toggle, ...items.slice(1).map(entry));
      body.append(more);
    }
    section.append(el('h3',name),body);
    root.append(section);
  }
  group('수상', awards);
  group('자격증', certs);
  group('이수증', courses);
})();

// 메뉴: 지금 보고 있는 구역의 메뉴를 강조한다.
const navLinks=[...document.querySelectorAll('.navlinks a')],navSections=navLinks.map(a=>document.querySelector(a.getAttribute('href')));
function markNav(){const line=window.innerHeight*.35;let current=0;navSections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=line)current=i});if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2&&navSections[navSections.length-1].getBoundingClientRect().top<window.innerHeight)current=Math.max(current,navSections.findLastIndex(s=>s.getBoundingClientRect().top<window.innerHeight*.8));navLinks.forEach((a,i)=>{if(i===current)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',markNav,{passive:true});window.addEventListener('resize',markNav);markNav();
// 스크롤해서 구역이 화면에 들어오면 나타난다.
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.records,.about').forEach(s=>{s.classList.add('reveal');io.observe(s)})}
