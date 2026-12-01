// 연락처: 바닥글에 아이콘으로 나온다. url에 주소를 넣으면 누를 수 있는 링크가 되고, 비워 두면 흐리게 '준비 중'으로 나온다.
// 이메일을 추가하려면 url에 'mailto:주소'를 적는다.
const contacts=[
{name:'LinkedIn',url:'https://www.linkedin.com/in/ppada-/'},
{name:'YouTube',url:''},
{name:'Instagram',url:'https://www.instagram.com/_ppada/'}
];
// 아이콘은 각 서비스의 공식 로고가 아니라 뜻이 통하는 일반 그림이다(프로필 카드 · 재생 · 카메라). 이름을 아이콘 아래에 함께 적는다.
const contactIcons={
LinkedIn:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16.2c.6-1.7 1.8-2.6 3.2-2.6s2.6.9 3.2 2.6M14.5 10h4M14.5 13.5h3"/>',
YouTube:'<circle cx="12" cy="12" r="9"/><path d="M10.2 8.6l5.3 3.4-5.3 3.4z" fill="currentColor"/>',
Instagram:'<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.2l1.2-1.8h6.2L16.3 6h1.2A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.4"/>'};
const contactList=document.querySelector('#contactList');
contacts.forEach(c=>{const el=document.createElement(c.url?'a':'span');el.className='soc'+(c.url?'':' off');
  el.innerHTML=`<i aria-hidden="true"><svg viewBox="0 0 24 24">${contactIcons[c.name]||'<circle cx="12" cy="12" r="9"/>'}</svg></i><span></span>`;el.lastChild.textContent=c.url?c.name:`${c.name} · 준비 중`;
  if(c.url){el.href=c.url;el.target='_blank';el.rel='noopener noreferrer';el.setAttribute('aria-label',`${c.name} (새 탭에서 열림)`)}contactList.append(el)});
// 바닥글의 프로젝트 목록(누르면 상세가 열린다)과 공개 서비스 링크
const footProjects=document.querySelector('#footProjects'),footLive=document.querySelector('#footLive');
projects.forEach(p=>{const b=document.createElement('button');b.type='button';b.dataset.detail=p.id;b.textContent=p.name;footProjects.append(b);
  if(p.live&&p.links.length){const a=document.createElement('a');a.href=p.links[0][1];a.target='_blank';a.rel='noopener noreferrer';a.textContent=p.name;footLive.append(a)}});
// 소개 칸의 수치는 프로젝트 목록에서 계산한다.
document.querySelector('#statProjects').textContent=projects.length;document.querySelector('#statLive').textContent=projects.filter(p=>p.live).length;
// 자기소개 칸: items에 ['내용','기간이나 날짜','상세 설명(선택)'] 형태로 적는다. 비어 있는 칸은 화면에 나오지 않는다.
const profile=[
{title:'학력',items:[['청주대학교 신소재화학과','2023 – 현재']]},
{title:'교외활동',items:[]}
];
const filled=profile.filter(g=>g.items.length),about=document.querySelector('#about');
filled.forEach(g=>{const cell=document.createElement('article');cell.className='cell profile-cell'+(filled.length===1?' wide':'');const h=document.createElement('h3');h.textContent=g.title;const ul=document.createElement('ul');g.items.forEach(([text,when,detail])=>{const li=document.createElement('li'),b=document.createElement('b');b.textContent=text;if(detail){const d=document.createElement('small');d.textContent=detail;b.append(d)}li.append(b);if(when){const t=document.createElement('span');t.textContent=when;li.append(t)}ul.append(li)});cell.append(h,ul);about.append(cell)});
