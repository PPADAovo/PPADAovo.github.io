// 시안 A: 대표작 셋은 한 화면씩, 나머지는 작은 화면으로 모아 둔다.
{
const root=document.querySelector('#show'),top3=projects.filter(p=>p.featured),rest=projects.filter(p=>!p.featured);
document.querySelector('#count').textContent=`대표작 ${top3.length}개 · 실험·소규모 도구 ${rest.length}개`;
root.innerHTML=top3.map(p=>`<article class="product">
  <div class="product-head wrap"><div><h3>${p.name}</h3><p>${p.description}</p></div>
    <div class="product-act"><button type="button" class="act" data-work="${p.id}" aria-label="${p.name} 상세 보기">상세 보기</button>${visits(p)}</div></div>
  <button type="button" class="plinth" data-work="${p.id}" tabindex="-1" aria-hidden="true"><span class="screens${p.screens.pc&&p.screens.mobile?' two':''}">${shot(p,'pc',{sizes:'(max-width:560px) 92vw, 72vw'})}${shot(p,'mobile',{sizes:'(max-width:560px) 58vw, 20vw'})}</span></button>
  <ul class="facts wrap">${p.features.map(f=>`<li>${f}</li>`).join('')}<li>${state(p)}</li></ul>
</article>`).join('')+`<div class="small wrap"><h3 class="small-head">실험·소규모 도구</h3>${rest.map(p=>`<button type="button" class="tool" data-work="${p.id}">${shot(p,p.screens.pc?'pc':'mobile',{sizes:'(max-width:560px) 92vw, 30vw'})}<b>${p.name}</b><span class="d">${p.description}</span>${state(p)}</button>`).join('')}</div>`;
}
