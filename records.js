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
function courseCertificate(slug, title, org, date, hours) {
  return {
    title, org, date, hours, dateLabel:'발급일', description:'K-MOOC',
    img:'images/badges/kmooc.png', excerpt:'images/courses/' + slug + '.png'
  };
}
const courses = [
  {img:'images/badges/ibm-ai-certificate.png',title:'IBM SkillsBuild Artificial Intelligence Certificate',headline:'Artificial Intelligence Certificate',org:'IBM SkillsBuild',date:'2026-11-30'},
  {img:'images/badges/ai-fundamentals.png',title:'AI Fundamentals: Foundations for Understanding AI',org:'IBM SkillsBuild',date:'2026-11-29'},
  {img:'images/badges/responsible-ai.png',title:'Responsible AI and Risk Management',org:'IBM SkillsBuild',date:'2026-11-29'},
  {img:'images/badges/ai-efficiencies.png',title:'AI Efficiencies and Governance',org:'IBM SkillsBuild',date:'2026-11-30'},
  {img:'images/badges/enterprise-ai.png',title:'Enterprise AI Business Solutions',org:'IBM SkillsBuild',date:'2026-11-30'},
  {img:'images/badges/human-ai.png',title:'Human-AI Collaborative Planning',org:'IBM SkillsBuild',date:'2026-11-30'},
  courseCertificate('startup', '스타트업 비즈니스 기획론', '포항공과대학교', '2026-12-23', '16시간'),
  courseCertificate('ai-security', '창과 방패의 대결: AI 보안 위협과 방어 전략', '한성대학교', '2026-12-23', '40시간'),
  courseCertificate('linguistics', '인공지능 시대의 언어학 입문', '고려대학교', '2026-12-08', '20시간 32분'),
  courseCertificate('chemistry', '일반화학', '대구한의대학교', '2026-12-08', '39시간'),
  courseCertificate('generative-ai', '생성형 AI 기초부터 활용까지', '한서대학교', '2026-12-01', '29시간')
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
      expand:'M14 5h5v5M19 5l-6 6M10 19H5v-5m0 5 6-6',
      prev:'m14 6-6 6 6 6', next:'m10 6 6 6-6 6',
      close:'M6 6l12 12M6 18 18 6', down:'m6 9 6 6 6-6'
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

  function badge(item) {
    const image = el('img');
    image.alt = '';
    image.width = image.height = 56;
    image.addEventListener('error', () => image.remove(), {once:true});
    image.src = item.img;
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
    if (item.excerpt) {
      const link = el('a', '', 'credential-excerpt');
      link.href = item.excerpt;
      link.target = '_blank';
      link.rel = 'noopener';
      const preview = el('img');
      preview.src = item.excerpt;
      preview.alt = item.title + ' 이수증 발췌본';
      link.append(preview, el('span','개인정보를 가린 이수증 확대 보기 ↗'));
      panel.append(link);
    } else if (item.img) panel.append(badge(item));
    panel.append(title);
    const meta = el('dl');
    const expires = item.date?.endsWith(' 만료');
    const dateLabel = expires ? '만료일' : name === '수상' ? '수상일' : name === '이수증' ? '이수일' : '날짜';
    const orgLabel = name === '수상' ? '주최' : '발급기관';
    if (item.org) meta.append(el('dt',orgLabel),el('dd',item.org));
    if (item.date) meta.append(el('dt',item.dateLabel || dateLabel),el('dd',expires ? item.date.slice(0,-3) : item.date));
    if (item.hours) meta.append(el('dt','학습인정시간'),el('dd',item.hours));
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

  function entry(item, stack) {
    const row = el('article', '', 'credential');
    if (stack) row.append(stack);
    else if (item.img) row.append(badge(item));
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
    open.className = 'credential-open';
    open.setAttribute('aria-haspopup','dialog');
    row.append(open);
    return row;
  }

  function badgeStack(name, items, list) {
    const toggle = el('button', '', 'badge-stack');
    toggle.type = 'button';
    toggle.setAttribute('aria-label', name + ' 목록 ' + items.length + '건');
    toggle.setAttribute('aria-controls', list.id);
    toggle.setAttribute('aria-expanded', 'false');
    // 대표 배지 뒤로 다음 다섯 장을 포갠다. 실제 목록은 아래에 한 번만 표시한다.
    const layers = items.slice(1, 6).filter(item => item.img);
    toggle.style.setProperty('--layers', layers.length);
    layers.forEach((item, i) => {
      const sheet = badge(item);
      sheet.className = 'badge-sheet';
      sheet.style.setProperty('--depth', i + 1);
      toggle.prepend(sheet);
    });
    if (items[0].img) toggle.append(badge(items[0]));
    const hint = el('span', '', 'badge-hint');
    hint.append(icon('down'));
    toggle.append(hint);
    toggle.addEventListener('click', () => {
      const expand = list.hasAttribute('inert');
      list.toggleAttribute('inert', !expand);
      toggle.setAttribute('aria-expanded', String(expand));
    });
    return toggle;
  }

  function group({name,items}, index) {
    const section = el('div', '', 'credential-group');
    const body = el('div');
    if (items.length > 1) {
      const list = el('div', '', 'credential-list');
      list.id = 'credential-list-' + index;
      list.setAttribute('inert', '');
      const rows = el('div');
      items.slice(1).forEach((item, i) => {
        const row = entry(item);
        row.style.setProperty('--delay', Math.min(i, 9) * 26 + 'ms');
        if (item.description === 'K-MOOC' && items[i].description !== 'K-MOOC') {
          row.classList.add('course-break');
        }
        rows.append(row);
      });
      list.append(rows);
      body.append(entry(items[0], badgeStack(name, items, list)), list);
    } else {
      body.append(items.length ? entry(items[0]) : el('p','등록 예정'));
    }
    section.append(el('h3',name),body);
    root.append(section);
  }
  root.closest('.records').querySelector('.section-head').append(el('span','총 ' + all.length + '건','credential-total'));
  groups.forEach(group);
})();

// 메뉴: 지금 보고 있는 구역의 메뉴를 강조한다.
const navLinks=[...document.querySelectorAll('.navlinks a')],navSections=navLinks.map(a=>document.querySelector(a.getAttribute('href')));
function markNav(){
  const line=window.innerHeight*.35;
  let current=0;
  navSections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=line)current=i});
  // 큰 화면에서 프로필과 연락처가 동시에 끝까지 보이면 선택한 메뉴를 유지한다.
  if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2 &&
     navSections.at(-1).getBoundingClientRect().top<window.innerHeight){
    const profile=navSections.findIndex(s=>s.id==='about');
    current=location.hash==='#about' && profile>=0 && navSections[profile].getBoundingClientRect().top>=0
      ? profile : Math.max(current,navSections.findLastIndex(s=>s.getBoundingClientRect().top<window.innerHeight*.8));
  }
  navLinks.forEach((a,i)=>{if(i===current)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
}
window.addEventListener('scroll',markNav,{passive:true});window.addEventListener('resize',markNav);window.addEventListener('hashchange',markNav);markNav();
// 스크롤해서 구역이 화면에 들어오면 나타난다.
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.records,.about').forEach(s=>{s.classList.add('reveal');io.observe(s)})}
