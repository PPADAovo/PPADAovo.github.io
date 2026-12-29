// 세 시안이 함께 쓰는 부분: 실제 화면, 영상, 프로젝트 상세, 3D 시계.
const dialog=document.querySelector('#work');
const calm=matchMedia('(prefers-reduced-motion: reduce)');
// 직접 조작해 녹화한 웹 체험판. 다른 프로젝트는 영상이 생기면 여기에 더한다.
const clips={calendar:{mobile:'design/media/calendar.mp4'},gemma:{pc:'design/media/gemma.mp4'}};
const media=(src,size)=>/\.svg$/.test(src)?src:src.replace(/^images\/(.+)\.\w+$/,`design/media/$1-${size}.webp`);
const sizes={'images/calendar.jpg':[1600,1131],'images/calendar-mobile.png':[760,1647],'images/laundry.jpg':[1600,1044],'images/laundry-mobile.jpg':[760,1672],'images/gemma.jpg':[1600,992],'images/transit-mobile.jpg':[374,844],'images/figure-cabinet.webp':[1280,720],'images/figure-cabinet-mobile.webp':[390,844],'images/weeding.jpg':[1600,970],'images/weeding-mobile.jpg':[760,1672],'images/shorts-android.png':[576,780]};
// 프로젝트 한 화면. kind: 'pc' | 'mobile'. 영상이 있으면 화면에 들어올 때만 재생한다.
function shot(p,kind,{clip=true,eager=false,sizes:s='100vw'}={}){
  const src=p.screens?.[kind];
  if(!src)return'';
  const [w,h]=sizes[src]||[640,400],label=`${p.name} ${platforms[p.id][kind]} 화면`;
  const svg=/\.svg$/.test(src),set=svg?'':` srcset="${media(src,'s')} ${kind==='pc'?800:Math.min(400,w)}w, ${media(src,'l')} ${w}w" sizes="${s}"`;
  const film=clip&&clips[p.id]?.[kind];
  return`<span class="shot ${kind}${svg?' drawing':''}" style="--ratio:${w}/${h}"><img src="${media(src,svg?'':'l')}"${set} width="${w}" height="${h}" alt="${label}" ${eager?'':'loading="lazy" '}decoding="async" draggable="false">${film?`<video muted loop playsinline preload="none" data-src="${film}" aria-label="${p.name} 웹 체험판 조작 영상"></video>`:''}</span>`;
}
const state=p=>`<span class="state${p.live?' live':''}">${p.status}</span>`;
const go=(url,label,cls='')=>`<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
// 대표 링크: 출시된 스토어나 서비스 주소. 없으면 나오지 않는다.
const visits=p=>p.links.filter(([l])=>l!=='배경 모음'&&l!=='일정 공유').map(([l,u])=>go(u,p.visitLabel||l,'act')).join('');

const film=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{
  if(on&&!calm.matches){
    if(!v.src)v.src=v.dataset.src;
    v.play().then(()=>v.classList.add('on')).catch(()=>{});
  }else v.pause();
}),{threshold:.35});
const watchFilms=root=>root.querySelectorAll('video[data-src]').forEach(v=>film.observe(v));

// 프로젝트 상세: 주소 끝의 #work-이름 으로 바로 열 수 있다.
let opener=null;
function openWork(id){
  const i=projects.findIndex(p=>p.id===id),p=projects[i];
  if(!p)return;
  const spec=platforms[id],s=p.story||{},pc=p.screens?.pc,mo=p.screens?.mobile;
  const part=(title,body)=>body?`<section><h3>${title}</h3>${body}</section>`:'';
  const para=t=>t&&`<p>${t}</p>`;
  const missing=[['제작 계기',s.why],['내가 한 판단',s.mine],['AI 활용',s.ai],['개발 과정과 개선 기록',s.log]].filter(([,v])=>!v).map(([t])=>t);
  const near=d=>projects[(i+d+projects.length)%projects.length];
  dialog.querySelector('.work-body').innerHTML=`
  <div class="work-head"><p>${p.category} · ${Object.values({a:spec.pc,b:spec.mobile}).filter(Boolean).join(' · ')}</p><h2 id="workTitle" tabindex="-1">${p.name}</h2><p class="work-desc">${p.description}</p>
    <div class="work-act">${state(p)}${visits(p)}${p.embed?`<button type="button" class="act" data-try aria-pressed="false">${spec.action||'직접 써 보기'}</button>`:''}</div></div>
  <div class="work-screens${pc&&mo?' two':mo?' tall':''}">${shot(p,'pc',{eager:true,sizes:'(max-width:760px) 100vw, 1000px'})}${shot(p,'mobile',{eager:true,sizes:'(max-width:760px) 60vw, 320px'})}</div>
  <div class="work-text">
    ${part('제작 계기',para(s.why))}
    ${part('주요 기능',`<ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>`)}
    ${part('내가 한 판단',para(s.mine))}
    ${part('AI 활용',para(s.ai))}
    ${part('개발 과정과 개선 기록',para(s.log))}
    ${part('사용한 기술',para(p.tech.join(' · ')))}
    ${part('이용 안내',para(p.note))}
    ${part('서비스 링크',p.links.length?`<ul class="work-links">${p.links.map(([l,u])=>`<li>${go(u,l)}</li>`).join('')}</ul>`:'')}
    ${missing.length?`<p class="work-missing">${missing.join(' · ')} — 등록 예정</p>`:''}
  </div>
  <nav class="work-next" aria-label="다른 프로젝트"><button type="button" data-work="${near(-1).id}"><small>이전</small>${near(-1).name}</button><button type="button" data-work="${near(1).id}"><small>다음</small>${near(1).name}</button></nav>`;
  if(!dialog.open){opener=document.activeElement;dialog.showModal()}
  dialog.scrollTop=0;dialog.querySelector('h2').focus({preventScroll:true});
  history.replaceState(null,'','#work-'+id);
  dialog.dataset.id=id;watchFilms(dialog);
}
function tryWork(b){
  const p=projects.find(p=>p.id===dialog.dataset.id),box=dialog.querySelector('.work-screens'),on=b.getAttribute('aria-pressed')!=='true';
  b.setAttribute('aria-pressed',on);b.textContent=on?'체험 닫기':platforms[p.id].action||'직접 써 보기';
  box.querySelector('iframe')?.remove();box.classList.toggle('trying',on);
  if(!on)return;
  const f=document.createElement('iframe');
  f.title=`${p.name} · ${platforms[p.id].action||'직접 써 보기'}`;f.src=p.embed;
  f.className=platforms[p.id].demo==='mobile'?'narrow':'';
  box.prepend(f);
}
// 고리의 상세 버튼(data-detail)도 같은 화면을 연다.
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-work],[data-detail]');
  if(b)return openWork(b.dataset.work||b.dataset.detail);
  const t=e.target.closest('[data-try]');
  if(t)tryWork(t);
});
dialog.addEventListener('close',()=>{
  dialog.querySelector('.work-body').replaceChildren();
  history.replaceState(null,'',location.pathname+location.search);
  opener?.isConnected&&opener.focus({preventScroll:true});
});
const fromHash=()=>{const m=/^#work-(\w+)$/.exec(location.hash);if(m)openWork(m[1])};
addEventListener('hashchange',fromHash);

// 3D 시계: 누르기 전에는 3D 파일을 받지 않는다. data-watch 에 처음 보일 상태를 적는다.
const viewer=document.querySelector('#watchViewer');
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-watch]');
  if(!b)return;
  const stage=viewer.querySelector('.gx-stage'),mode=()=>stage.querySelector(`[data-mode=${b.dataset.watch}]`).click();
  viewer.showModal();
  import('../graphics.js?v=desk-monitor-1').catch(error=>{
    console.error('시계 불러오기 실패',error);
    viewer.querySelector('.watch-poster span').textContent='3D 시계를 불러올 수 없습니다.';
  });
  if(stage.classList.contains('ready'))return mode();
  const wait=new MutationObserver(()=>{if(stage.classList.contains('ready')){wait.disconnect();mode()}});
  wait.observe(stage,{attributes:true,attributeFilter:['class']});
});
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
// 터치 화면에서는 제목을 눌러 '전(…)부'를 펼친다.
addEventListener('click',e=>{if(!matchMedia('(hover:none)').matches)return;const h=document.querySelector('.hero h1');h?.classList.toggle('on',h.contains(e.target)&&!h.classList.contains('on'))});
addEventListener('DOMContentLoaded',()=>{
  // 넓은 화면에서는 이수증을 접어 두지 않는다. 좁은 화면은 배지를 눌러 펼친다.
  if(innerWidth>800)document.querySelectorAll('.badge-stack[aria-expanded=false]').forEach(b=>b.click());
  watchFilms(document);fromHash()});
