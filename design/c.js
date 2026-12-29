// 시안 C: 옆으로 이어지는 전시실. 가로 스크롤은 브라우저 기본 동작을 쓰고, 세로 스크롤은 건드리지 않는다.
{
const root=document.querySelector('#show'),icon=d=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const kinds=[...new Set(projects.map(p=>p.category))];
document.querySelector('#filters').innerHTML=['전체',...kinds].map((k,i)=>`<button type="button" data-kind="${i?k:''}" aria-pressed="${!i}">${k}</button>`).join('');
root.innerHTML=`<div class="hall" tabindex="0" role="group" aria-label="프로젝트 화면. 좌우 방향키로 넘깁니다">${projects.map((p,i)=>`<button type="button" class="room" data-room="${i}" tabindex="-1" aria-label="${p.name} 상세 보기">${shot(p,'pc',{eager:!i,sizes:'(max-width:760px) 84vw, 64vw'})}${shot(p,'mobile',{eager:!i,sizes:'(max-width:760px) 84vw, 20vw'})}</button>`).join('')}</div>
<div class="plate wrap" aria-live="polite"></div>
<div class="thumbs" role="group" aria-label="프로젝트 고르기">${projects.map((p,i)=>`<button type="button" data-thumb="${i}">${shot(p,p.screens.pc?'pc':'mobile',{clip:false,sizes:'140px'})}${p.name}</button>`).join('')}</div>`;
const hall=root.querySelector('.hall'),rooms=[...root.querySelectorAll('.room')],thumbs=[...root.querySelectorAll('.thumbs button')],plate=root.querySelector('.plate');
let on=-1;
const open=()=>rooms.map((r,i)=>r.hidden?-1:i).filter(i=>i>=0);
function mark(i){
  if(i===on||i<0)return;
  on=i;const p=projects[i],seen=open(),at=seen.indexOf(i);
  rooms.forEach((r,k)=>r.toggleAttribute('data-on',k===i));
  thumbs.forEach((t,k)=>{if(k===i)t.setAttribute('aria-current','true');else t.removeAttribute('aria-current')});
  const strip=thumbs[0].parentNode,t=thumbs[i];
  strip.scrollTo({left:t.offsetLeft-strip.offsetLeft-(strip.clientWidth-t.offsetWidth)/2,behavior:calm.matches?'auto':'smooth'});
  plate.innerHTML=`<div><h3>${p.name}</h3><p>${p.description}</p>${state(p)}</div><div class="plate-act"><button type="button" class="act" data-work="${p.id}">상세 보기</button>${visits(p)}<button type="button" class="arrow" data-step="-1" aria-label="이전 프로젝트"${at?'':' disabled'}>${icon('m14 6-6 6 6 6')}</button><button type="button" class="arrow" data-step="1" aria-label="다음 프로젝트"${at<seen.length-1?'':' disabled'}>${icon('m10 6 6 6-6 6')}</button></div>`;
}
const centre=r=>r.offsetLeft-hall.offsetLeft+r.offsetWidth/2;
// 누른 곳으로 가는 동안 지나치는 작품은 고르지 않는다.
let going=false,timer=0;
function goTo(i,smooth=true){
  if(i===undefined)return;
  mark(i);going=true;clearTimeout(timer);timer=setTimeout(()=>going=false,smooth?700:120);
  hall.scrollTo({left:centre(rooms[i])-hall.clientWidth/2,behavior:smooth&&!calm.matches?'smooth':'auto'});
}
const step=d=>{const s=open();goTo(s[s.indexOf(on)+d])};
let raf=0;
hall.addEventListener('scroll',()=>{if(going||raf)return;raf=requestAnimationFrame(()=>{raf=0;
  const max=hall.scrollWidth-hall.clientWidth,s=open(),mid=hall.scrollLeft+hall.clientWidth/2;
  mark(hall.scrollLeft<4?s[0]:hall.scrollLeft>max-4?s.at(-1):s.reduce((a,b)=>Math.abs(centre(rooms[b])-mid)<Math.abs(centre(rooms[a])-mid)?b:a));
})},{passive:true});
hall.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();step(d)}else if(e.key==='Enter')openWork(projects[on].id)});
root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.thumb)goTo(+b.dataset.thumb);
  else if(b.dataset.room){if(+b.dataset.room===on)openWork(projects[on].id);else goTo(+b.dataset.room)}
  else if(b.dataset.step){const d=b.dataset.step;step(+d);(plate.querySelector(`[data-step="${d}"]:not([disabled])`)||hall).focus({preventScroll:true})}
});
document.querySelector('#filters').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  for(const x of b.parentNode.children)x.setAttribute('aria-pressed',x===b);
  projects.forEach((p,i)=>rooms[i].hidden=thumbs[i].hidden=!!b.dataset.kind&&p.category!==b.dataset.kind);
  on=-1;goTo(open()[0],false);
});
mark(0);
// 첫 화면의 이름 목록: 고리의 파일을 누른 것과 같은 동작을 한다.
const index=document.querySelector('.index'),stage=document.querySelector('.stage');
index.innerHTML=projects.map((p,i)=>`<button type="button" data-file="${i}" aria-pressed="false">${p.name}</button>`).join('');
index.addEventListener('click',e=>{const b=e.target.closest('button');if(b)stage.querySelector('.scene').pick(+b.dataset.file)});
new MutationObserver(()=>{const open=stage.classList.contains('sel')&&stage.querySelector('.sel-name').textContent;[...index.children].forEach((b,i)=>b.setAttribute('aria-pressed',projects[i].name===open))}).observe(stage,{attributes:true,attributeFilter:['class'],subtree:true,childList:true});
}
