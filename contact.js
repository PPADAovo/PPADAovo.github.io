// 연락처: 바닥글에 아이콘으로 나온다. url에 주소를 넣으면 누를 수 있는 링크가 되고, 비워 두면 흐리게 '준비 중'으로 나온다.
// 이메일은 url에 'mailto:주소'를 적는다(새 탭이 아니라 메일 앱이 열린다).
const contacts=[
{name:'LinkedIn',url:'https://www.linkedin.com/in/ppada-/'},
{name:'YouTube',url:'https://www.youtube.com/@PPADA'},
{name:'Instagram',url:'https://www.instagram.com/_ppada/'},
{name:'Gmail',url:'mailto:lwh7310@gmail.com'}
];
// 아이콘은 각 서비스의 로고를 한 가지 색으로 쓴다. [viewBox, path] 형태.
// 출처: YouTube·Instagram·Gmail — Simple Icons 16.39.0 (CC0 1.0) / LinkedIn — Font Awesome Free 7.3.1 (CC BY 4.0). THIRD-PARTY.md 참고.
const contactIcons={
LinkedIn:['0 0 448 512','M100.3 448l-92.9 0 0-299.1 92.9 0 0 299.1zM53.8 108.1C24.1 108.1 0 83.5 0 53.8 0 39.5 5.7 25.9 15.8 15.8s23.8-15.8 38-15.8 27.9 5.7 38 15.8 15.8 23.8 15.8 38c0 29.7-24.1 54.3-53.8 54.3zM447.9 448l-92.7 0 0-145.6c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7l0 148.1-92.8 0 0-299.1 89.1 0 0 40.8 1.3 0c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3l0 164.3-.1 0z'],
YouTube:['0 0 24 24','M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'],
Instagram:['0 0 24 24','M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077'],
Gmail:['0 0 24 24','M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z']};
const contactList=document.querySelector('#contactList');
// 복사 단추의 아이콘: 평소(겹친 종이 두 장) / 복사됨(체크) / 복사 실패(X). 글자 대신 아이콘만 보이고, 읽어 주는 이름(aria-label)은 그대로 둔다
const svgI=d=>`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const COPY_ICON={copy:svgI('<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M6.5 15A2.5 2.5 0 0 1 4 12.5v-6A2.5 2.5 0 0 1 6.5 4h6A2.5 2.5 0 0 1 15 6.5"/>'),done:svgI('<path d="M5 12.25l4.5 4.5 9.5-9.5"/>'),fail:svgI('<path d="M6 6l12 12M18 6L6 18"/>')};
contacts.forEach(c=>{const el=document.createElement(c.url?'a':'span');el.className='soc'+(c.url?'':' off');const[vb,d]=contactIcons[c.name]||['0 0 24 24','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z'];
  el.innerHTML=`<i aria-hidden="true"><svg viewBox="${vb}"><path d="${d}"/></svg></i><span></span>`;el.lastChild.textContent=c.url?c.name:`${c.name} · 준비 중`;
  if(c.url){el.href=c.url;const mail=c.url.startsWith('mailto:');if(mail)el.setAttribute('aria-label',`${c.name}로 메일 보내기`);else{el.target='_blank';el.rel='noopener noreferrer';el.setAttribute('aria-label',`${c.name} (새 탭에서 열림)`)}}
  // 마우스를 올리면 아이콘 위로 주소(링크·인스타 태그·메일 주소)와 복사 단추가 나온다
  const wrap=document.createElement('div');wrap.className='soc-wrap';wrap.append(el);
  if(c.url){const mail=c.url.startsWith('mailto:'),text=mail?c.url.slice(7):c.name==='Instagram'?'@'+c.url.replace(/\/+$/,'').split('/').pop():c.url.replace(/^https?:\/\/(www\.)?/,'').replace(/\/+$/,'');
    const pop=document.createElement('div');pop.className='soc-pop';const v=document.createElement('span');v.className='soc-val';v.textContent=text;
    const b=document.createElement('button');b.type='button';b.className='soc-copy';const label=`${c.name} ${text} 복사`,show=(k,l)=>{b.innerHTML=COPY_ICON[k];b.dataset.state=k;b.setAttribute('aria-label',l);b.title=k==='copy'?'복사':l};show('copy',label);
    b.addEventListener('click',async()=>{const value=mail||c.name==='Instagram'?text:c.url;let ok=false;
      try{await navigator.clipboard.writeText(value);ok=true}catch(e){try{const r=document.createRange();r.selectNodeContents(v);const s=getSelection();s.removeAllRanges();s.addRange(r);ok=document.execCommand('copy');s.removeAllRanges()}catch(e2){}}
      show(ok?'done':'fail',ok?'복사됨':'복사 실패');clearTimeout(b._t);b._t=setTimeout(()=>show('copy',label),1400)});
    pop.append(v,b);wrap.append(pop)}
  contactList.append(wrap)});
// 소개 칸의 수치는 프로젝트 목록에서 계산한다.
document.querySelector('#statProjects').textContent=projects.length;document.querySelector('#statLive').textContent=projects.filter(p=>p.embed).length;
// 자기소개 칸: items에 ['내용','기간이나 날짜','상세 설명(선택)'] 형태로 적는다. 비어 있는 칸은 화면에 나오지 않는다.
const profile=[
{title:'학력',items:[['청주대학교 신소재화학과','2023 – 현재']]},
{title:'교외활동',items:[]}
];
const filled=profile.filter(g=>g.items.length),about=document.querySelector('#about');
filled.forEach(g=>{const cell=document.createElement('article');cell.className='cell profile-cell'+(filled.length===1?' wide':'');const h=document.createElement('h3');h.textContent=g.title;const ul=document.createElement('ul');g.items.forEach(([text,when,detail])=>{const li=document.createElement('li'),b=document.createElement('b');b.textContent=text;if(detail){const d=document.createElement('small');d.textContent=detail;b.append(d)}li.append(b);if(when){const t=document.createElement('span');t.textContent=when;li.append(t)}ul.append(li)});cell.append(h,ul);about.append(cell)});
