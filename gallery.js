// A fixed display and a separate rotating file selector, based on the supplied sketches.
(()=>{
 const fallback='default-cover.svg';
 const gallery=document.createElement('section');
 gallery.className='orbit-gallery';
 gallery.setAttribute('aria-label','프로젝트 미리보기');
 gallery.innerHTML=`<div class="orbit-stage" tabindex="0" role="region" aria-label="프로젝트 선택. 좌우 방향키 또는 밀기로 이동">
 <article class="orbit-preview">
 <div class="orbit-screen"><img class="orbit-image" alt="" draggable="false"></div>
 <div class="orbit-caption"><div class="orbit-info"><div class="orbit-meta"></div><h2 class="orbit-title"></h2><p class="orbit-description"></p></div><button class="orbit-detail" data-detail="">상세 보기</button></div>
 </article>
 <div class="orbit-fan" role="group" aria-label="프로젝트 파일 선택">${projects.map((p,i)=>`<button class="orbit-file" data-project-index="${i}" aria-label="${p.name} 선택" aria-pressed="false"><span class="orbit-tab">${p.category}</span><span class="orbit-file-body"><img src="${p.cover||fallback}" alt="" draggable="false"><span>${p.name}</span></span></button>`).join('')}</div>
 <div class="orbit-controls"><button class="orbit-prev" aria-label="이전 프로젝트">이전</button><span class="orbit-count" aria-live="polite" aria-atomic="true"></span><button class="orbit-next" aria-label="다음 프로젝트">다음</button></div>
 <p class="orbit-hint">파일을 선택하거나 좌우로 밀어보세요</p>
 </div>`;
 document.querySelector('.featured, .stage').replaceWith(gallery);
 const stage=gallery.querySelector('.orbit-stage'),files=[...gallery.querySelectorAll('.orbit-file')],image=gallery.querySelector('.orbit-image');
 let selected=0,origin=null,suppressClick=false,scene3d=null;
 const fallbackImage=img=>{img.addEventListener('error',()=>{if(!img.src.endsWith('/'+fallback))img.src=fallback})};
 gallery.querySelectorAll('img').forEach(fallbackImage);
 function select(index){
  selected=(index%projects.length+projects.length)%projects.length;
  const p=projects[selected];
  image.src=p.cover||fallback;image.alt=p.name+' 대표 이미지';
  gallery.querySelector('.orbit-title').textContent=p.name;
  gallery.querySelector('.orbit-description').textContent=p.description;
  gallery.querySelector('.orbit-meta').textContent=p.category+' · '+p.status;
  gallery.querySelector('.orbit-detail').dataset.detail=p.id;
  gallery.querySelector('.orbit-count').textContent=`${selected+1} / ${projects.length}`;
  if(scene3d)scene3d.select(selected);
  files.forEach((file,i)=>{
   let d=(i-selected+projects.length)%projects.length;
   if(d>Math.floor(projects.length/2))d-=projects.length;
   file.style.setProperty('--angle',`${d*17}deg`);
   file.style.setProperty('--depth',String(10-Math.abs(d)));
   file.style.setProperty('--fade',Math.abs(d)>3?'.12':Math.abs(d)>2?'.4':Math.abs(d)>1?'.7':'1');
   file.classList.toggle('is-selected',i===selected);
   file.setAttribute('aria-pressed',String(i===selected));
   file.tabIndex=i===selected?0:-1;
  });
 }
 gallery.querySelector('.orbit-prev').addEventListener('click',()=>select(selected-1));
 gallery.querySelector('.orbit-next').addEventListener('click',()=>select(selected+1));
 stage.addEventListener('keydown',e=>{
  const directions={ArrowLeft:selected-1,ArrowRight:selected+1,Home:0,End:projects.length-1};
  if(!(e.key in directions))return;
  e.preventDefault();const onFile=e.target.classList.contains('orbit-file');select(directions[e.key]);
  if(onFile)files[selected].focus({preventScroll:true});
 });
 stage.addEventListener('pointerdown',e=>{if(e.button&&e.button!==0)return;origin={x:e.clientX,y:e.clientY,id:e.pointerId};suppressClick=false});
 stage.addEventListener('pointerup',e=>{
  if(!origin||origin.id!==e.pointerId)return;
  const dx=e.clientX-origin.x,dy=e.clientY-origin.y;origin=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){suppressClick=true;select(selected-Math.sign(dx))}
 });
 stage.addEventListener('pointercancel',()=>{origin=null;suppressClick=false});
 stage.addEventListener('pointerleave',()=>{origin=null});
 stage.addEventListener('click',e=>{
  if(suppressClick&&e.detail!==0){e.preventDefault();e.stopPropagation();suppressClick=false;return}
  const file=e.target.closest('.orbit-file');if(file)select(Number(file.dataset.projectIndex));
 },true);
 // Keep the existing detail dialog's real covers.
 new MutationObserver(()=>{
  const body=document.querySelector('#detailBody');
  if(!body.querySelector('h2')||body.querySelector('.detail-cover'))return;
  const p=projects.find(p=>p.name===body.querySelector('h2').textContent);if(!p||!p.cover)return;
  const img=document.createElement('img');img.className='detail-cover';img.src=p.cover;img.alt=p.name+' 대표 이미지';img.onerror=()=>img.remove();body.querySelector('h2').after(img);
 }).observe(document.querySelector('#detailBody'),{childList:true});
 select(0);
 // The HTML file controls remain a keyboard-accessible fallback if WebGL is unavailable.
 if('WebGL2RenderingContext' in window){
  const host=document.createElement('div');host.className='orbit-3d';stage.append(host);
  import('./gallery-3d.mjs').then(({mountFileScene})=>{
   scene3d=mountFileScene(host,projects,select);scene3d.select(selected);
   stage.classList.add('has-3d');
   gallery.querySelector('.orbit-hint').textContent='3D 파일을 드래그하거나 선택해 보세요';
   window.addEventListener('pagehide',e=>{if(!e.persisted)scene3d.dispose()});
  }).catch(()=>host.remove());
 }
})();
