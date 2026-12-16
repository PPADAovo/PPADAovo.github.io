// 항목마다 title, org, date를 적고, 필요하면 목록 아이콘(icon), 상세 배지(img), 짧은 제목(headline), 부연 설명(description)을 추가합니다.
const awards = [{
  title: "지역기업 발굴 및 가치창출 프로그램 명칭 공모전 최우수상 · 수상작 '찾아보기UP'",
  headline: '최우수상 · 찾아보기UP',
  description: '지역기업 발굴 및 가치창출 프로그램 명칭 공모전',
  org: '청주대학교 대학혁신사업단', date: '2023-04-24', icon: 'trophy'
}];
const certs = [{
  title: 'Adobe Certified Professional in Digital Video Using Adobe Premiere Pro',
  headline: 'Adobe Certified Professional',
  description: 'in Digital Video Using Adobe Premiere Pro',
  org: 'Adobe', date: '2028-10-29 만료', icon: 'video', img: 'images/badges/adobe-premiere.png'
}];
const courses = [
  {icon:'chip',img:'images/badges/ibm-ai-certificate.png',title:'IBM SkillsBuild Artificial Intelligence Certificate',headline:'Artificial Intelligence Certificate',org:'IBM SkillsBuild',date:'2026-11-30'},
  {icon:'layers',img:'images/badges/ai-fundamentals.png',title:'AI Fundamentals: Foundations for Understanding AI',org:'IBM SkillsBuild',date:'2026-11-29'},
  {icon:'shield',img:'images/badges/responsible-ai.png',title:'Responsible AI and Risk Management',org:'IBM SkillsBuild',date:'2026-11-29'},
  {icon:'efficiency',img:'images/badges/ai-efficiencies.png',title:'AI Efficiencies and Governance',org:'IBM SkillsBuild',date:'2026-11-30'},
  {icon:'enterprise',img:'images/badges/enterprise-ai.png',title:'Enterprise AI Business Solutions',org:'IBM SkillsBuild',date:'2026-11-30'},
  {icon:'collaboration',img:'images/badges/human-ai.png',title:'Human-AI Collaborative Planning',org:'IBM SkillsBuild',date:'2026-11-30'}
];

(function () {
  const root = document.getElementById('credentials');
  if (!root) return;
  const groups = [
    {name:'수상', items:awards},
    {name:'자격증', items:certs},
    {name:'이수증', items:courses}
  ];
  const all = groups.flatMap(({name, items}) => items.map(item => ({name, item})));

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function icon(key) {
    const paths = {
      expand:'m9 5 7 7-7 7',
      prev:'M20 12H4m7-7-7 7 7 7', next:'M4 12h16m-7-7 7 7-7 7',
      close:'M5 5l14 14M5 19 19 5', up:'m5 15 7-7 7 7', down:'m5 9 7 7 7-7'
    };
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns,'svg');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('viewBox','0 0 24 24');
    const path = document.createElementNS(ns,'path');
    path.setAttribute('d',paths[key]);
    svg.append(path);
    return svg;
  }

  function control(label, symbol, action) {
    const button = el('button');
    button.type = 'button';
    button.setAttribute('aria-label',label);
    button.append(icon(symbol));
    button.addEventListener('click',action);
    return button;
  }

  function badge(item, detail = false) {
    const illustration = item.icon && 'images/credentials/' + item.icon + '.svg';
    const src = detail ? item.img || illustration : illustration || item.img;
    const image = el('img');
    image.alt = '';
    image.width = image.height = 56;
    image.addEventListener('error', () => {
      const fallback = src === item.img ? illustration : item.img;
      if (!fallback || fallback === src) return image.remove();
      image.addEventListener('error', () => image.remove(), {once:true});
      image.src = fallback;
    }, {once:true});
    image.src = src;
    return image;
  }

  // 펼치기 전에도 전체 항목을 앞뒤로 살펴볼 수 있다.
  const viewer = el('dialog', '', 'credential-viewer');
  viewer.setAttribute('aria-labelledby','credential-title');
  const close = control('상세 닫기','close',() => viewer.close());
  close.className = 'credential-close';
  const panel = el('div', '', 'credential-panel');
  panel.setAttribute('aria-live','polite');
  panel.setAttribute('aria-atomic','true');
  const count = el('span');
  const pager = el('div', '', 'credential-pager');
  let current = 0;
  function show(index) {
    current = (index + all.length) % all.length;
    const {item,name} = all[current];
    const title = el('h2', item.title);
    title.id = 'credential-title';
    panel.replaceChildren(el('span', name, 'credential-type'));
    if (item.img || item.icon) panel.append(badge(item, true));
    panel.append(title);
    const meta = el('dl');
    const expires = item.date?.endsWith(' 만료');
    const dateLabel = expires ? '만료일' : name === '수상' ? '수상일' : name === '이수증' ? '이수일' : '날짜';
    const orgLabel = name === '수상' ? '주최' : '발급기관';
    if (item.org) meta.append(el('dt',orgLabel),el('dd',item.org));
    if (item.date) meta.append(el('dt',dateLabel),el('dd',expires ? item.date.slice(0,-3) : item.date));
    if (meta.childElementCount) panel.append(meta);
    count.textContent = (current + 1) + ' / ' + all.length;
    panel.scrollTop = 0;
  }
  pager.append(control('이전 항목','prev',() => show(current-1)), count,
    control('다음 항목','next',() => show(current+1)));
  viewer.append(close,panel);
  if (all.length > 1) viewer.append(pager);
  // 가로로 충분히 민 경우에만 넘겨 세로 스크롤과 두 손가락 확대를 유지한다.
  let start = null;
  panel.addEventListener('pointerdown', e => {
    start = e.isPrimary && e.pointerType === 'touch' ? {id:e.pointerId, x:e.clientX, y:e.clientY} : null;
  });
  panel.addEventListener('pointercancel', () => { start = null });
  panel.addEventListener('pointerup', e => {
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) show(current - Math.sign(dx));
  });
  viewer.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      show(current + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
  viewer.addEventListener('click', e => {
    if (e.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) viewer.close();
  });
  document.body.append(viewer);

  function entry(item) {
    const row = el('article', '', 'credential');
    if (item.img || item.icon) row.append(badge(item));
    const copy = el('div', '', 'credential-copy');
    const heading = el('h4', item.headline || item.title);
    if (item.headline) heading.title = item.title;
    copy.append(heading);
    if (item.description) copy.append(el('p',item.description));
    row.append(copy);
    const meta = el('small');
    if (item.org) meta.append(el('span',item.org));
    if (item.date) meta.append(el('span',item.date));
    if (meta.childElementCount) row.append(meta);
    const index = all.findIndex(record => record.item === item);
    const open = control((item.headline || item.title) + ' 상세 보기','expand', () => {
      show(index);
      viewer.showModal();
    });
    open.setAttribute('aria-haspopup','dialog');
    row.append(open);
    return row;
  }

  function group({name,items}) {
    const section = el('div', '', 'credential-group');
    const body = el('div');
    body.append(items.length ? entry(items[0]) : el('p','등록 예정'));
    if (items.length > 1) {
      const more = el('details');
      const toggle = el('summary');
      toggle.append(el('span', name + ' ' + (items.length - 1) + '건 더 보기'), el('span', name + ' 접기'), icon('down'));
      const fold = el('button',name + ' 접기','credential-fold');
      fold.append(icon('up'));
      fold.type = 'button';
      fold.addEventListener('click', () => {
        more.open = false;
        toggle.focus({preventScroll:true});
        toggle.scrollIntoView({block:'center',behavior:'instant'});
      });
      more.append(toggle, ...items.slice(1).map(entry), fold);
      body.append(more);
    }
    section.append(el('h3',name),body);
    root.append(section);
  }
  root.closest('.records').querySelector('.section-head').append(el('span','총 ' + all.length + '건','credential-total'));
  groups.forEach(group);
})();

// 메뉴: 지금 보고 있는 구역의 메뉴를 강조한다.
const navLinks=[...document.querySelectorAll('.navlinks a')],navSections=navLinks.map(a=>document.querySelector(a.getAttribute('href')));
function markNav(){const line=window.innerHeight*.35;let current=0;navSections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=line)current=i});if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2&&navSections[navSections.length-1].getBoundingClientRect().top<window.innerHeight)current=Math.max(current,navSections.findLastIndex(s=>s.getBoundingClientRect().top<window.innerHeight*.8));navLinks.forEach((a,i)=>{if(i===current)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',markNav,{passive:true});window.addEventListener('resize',markNav);markNav();
// 스크롤해서 구역이 화면에 들어오면 나타난다.
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.records,.about').forEach(s=>{s.classList.add('reveal');io.observe(s)})}
