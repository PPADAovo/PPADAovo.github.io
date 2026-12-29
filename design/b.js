// 시안 B: 이름 목록이 곧 전시다. 가리키거나 화면 가운데에 온 이름의 실제 화면을 옆에 보여 준다.
{
const root=document.querySelector('#show'),n=projects.filter(p=>p.featured).length;
document.querySelector('#count').textContent=`대표작 ${n}개 · 실험·소규모 도구 ${projects.length-n}개`;
root.innerHTML=`<div class="names">${projects.map(p=>`<button type="button" class="name" data-work="${p.id}"><strong>${p.name}</strong><span class="d"><span>${p.description}</span>${state(p)}</span>${shot(p,p.screens.pc?'pc':'mobile',{clip:false,sizes:'92vw'})}</button>`).join('')}</div><div class="peek" aria-hidden="true"><div class="peek-in"></div></div>`;
const names=[...root.querySelectorAll('.name')],box=root.querySelector('.peek-in'),wide=matchMedia('(min-width:901px)');
let on=-1,held=false;
function show(i){
  if(i===on||!wide.matches)return;
  on=i;const p=projects[i];
  names.forEach((b,k)=>b.toggleAttribute('data-on',k===i));
  box.querySelectorAll('video').forEach(v=>film.unobserve(v));
  const both=p.screens.pc&&p.screens.mobile;
  box.innerHTML=`<div class="${both?'two':''}" style="${both?'':'display:contents'}">${shot(p,'pc',{eager:true,sizes:'33vw'})}${shot(p,'mobile',{eager:true,sizes:'22vw'})}</div>`;
  watchFilms(box);
}
names.forEach((b,i)=>{
  b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){held=true;show(i)}});
  b.addEventListener('pointerleave',()=>held=false);
  b.addEventListener('focus',()=>show(i));
});
const mid=new IntersectionObserver(es=>{if(!held)es.forEach(e=>e.isIntersecting&&show(names.indexOf(e.target)))},{rootMargin:'-46% 0px -46% 0px'});
names.forEach(b=>mid.observe(b));
wide.addEventListener('change',()=>{on=-1;show(0)});
show(0);
}
