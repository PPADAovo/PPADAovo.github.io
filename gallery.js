// Project covers can be replaced individually when real screenshots are available.
const fallback='default-cover.svg';
const gallery=document.createElement('section');gallery.className='project-gallery';gallery.setAttribute('aria-label','대표 이미지로 프로젝트 둘러보기');gallery.innerHTML=`<div class="deck" tabindex="0" role="region" aria-label="프로젝트 슬라이드. 좌우 방향키로 이동">${projects.map((p,i)=>`<button class="slide" data-index="${i}" aria-label="${p.name} 선택"><span class="file-tab" aria-hidden="true">${p.category}</span><span class="file-body"><img src="${p.cover||fallback}" alt="${p.name}" draggable="false"><span class="slide-copy"><span>${p.category} · ${p.status}</span><strong>${p.name}</strong></span></span></button>`).join('')}</div>`;document.querySelector('.featured').replaceWith(gallery);
const deck=gallery.querySelector('.deck'),slides=[...deck.querySelectorAll('.slide')];let selected=0,origin=null,moved=false;
// 부채 배치: 파일들은 왼쪽 아래의 보이지 않는 축에 세로로 꽂혀 있다. 한 바퀴 전체가 아니라 60도 부채 안에만 모여 있고,
// 거의 정면에서 살짝 내려다보는 각도라 파일의 앞면이 보인다. 원통이 한 칸 돌 때마다 맨 뒤(가장 정면을 보는) 파일이
// 빠져나와 큰 자리에 뜨고, 보던 파일은 부채의 맨 앞쪽으로 돌아가 꽂힌다.
// 모든 크기는 큰 파일 폭(w)에 대한 비율이라 화면 크기가 바뀌면 함께 줄어든다.
const TILT=-12,FAN=60;
function selectSlide(index){const n=projects.length,gap=FAN/Math.max(1,n-2);selected=((index%n)+n)%n;
const narrow=deck.clientWidth<=800,w=slides[0].offsetWidth,h=slides[0].offsetHeight,k=narrow?.36:.34,hub=w*.03,r=hub+w*k/2,shift=narrow?0:w*.18;
// 좌표의 원점은 큰 파일 기본 자리의 중심. (cx,cy)는 축의 가운데
const cx=narrow?-w*.42:shift-w*.93,cy=narrow?h/2+h*k/2+w*.1:h/2-h*k/2;
slides.forEach((s,i)=>{const d=((i-selected)%n+n)%n,active=d===0,angle=-(d-1)*gap; // d=1이 맨 뒤(정면), 클수록 앞쪽으로 펼쳐진다
s.style.transform=active?`translate(${shift}px,0px) rotateX(0deg) rotateY(0deg) translateX(0px) scale(1)`:`translate(${cx}px,${cy}px) rotateX(${TILT}deg) rotateY(${angle}deg) translateX(${r}px) scale(${k})`;
s.style.setProperty('--d',String(d));s.style.zIndex='';s.style.opacity='1';s.style.pointerEvents='auto';s.querySelector('img').style.filter='none';s.classList.remove('prev','next');s.classList.toggle('active',active);s.tabIndex=active?0:-1;s.setAttribute('aria-label',`${projects[i].name}${active?' 상세 보기':' 선택'}`);s.setAttribute('aria-current',String(active))});
const top=slides[0].offsetTop;deck.style.height=`${top+Math.max(h,h/2+cy+h*k*.62)+32}px`}
// 원통의 파일을 누르면 그 파일이 튀어나오고, 큰 파일을 누르면 상세가 열린다. 좌우 방향키와 밀기로도 원통이 돈다.
deck.addEventListener('pointerdown',e=>{origin={x:e.clientX,y:e.clientY};moved=false});deck.addEventListener('pointerup',e=>{if(!origin)return;const dx=e.clientX-origin.x,dy=e.clientY-origin.y;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){moved=true;selectSlide(selected-Math.sign(dx))}origin=null});deck.addEventListener('pointercancel',()=>{origin=null});deck.addEventListener('click',e=>{if(moved){moved=false;return}const s=e.target.closest('.slide');if(!s)return;const i=Number(s.dataset.index);if(i!==selected){selectSlide(i);return}const trigger=document.createElement('button');trigger.dataset.detail=projects[i].id;trigger.hidden=true;document.body.append(trigger);trigger.click();trigger.remove()});
deck.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();selectSlide(selected+(e.key==='ArrowRight'?1:-1))}if(e.key==='Home'){e.preventDefault();selectSlide(0)}if(e.key==='End'){e.preventDefault();selectSlide(projects.length-1)}});window.addEventListener('resize',()=>place());
// 상세창에는 실제 대표 이미지가 지정된 프로젝트만 이미지를 넣는다.
new MutationObserver(()=>{const body=document.querySelector('#detailBody');if(!body.querySelector('h2')||body.querySelector('.detail-cover'))return;const p=projects.find(p=>p.name===body.querySelector('h2').textContent);if(!p||!p.cover)return;const img=document.createElement('img');img.className='detail-cover';img.src=p.cover;img.alt=`${p.name} 대표 이미지`;img.onerror=()=>img.remove();body.querySelector('h2').after(img)}).observe(document.querySelector('#detailBody'),{childList:true});slides.forEach(s=>{const img=s.querySelector('img');img.onerror=()=>{img.onerror=null;img.src=fallback}});
// 처음 열 때와 창 크기를 바꿀 때는 움직임 없이 바로 제자리에 놓는다. (파일들이 큰 자리에 겹쳐 보였다가 날아가는 일이 없게)
function place(){deck.classList.add('no-anim');selectSlide(selected);requestAnimationFrame(()=>requestAnimationFrame(()=>deck.classList.remove('no-anim')))}
place();
