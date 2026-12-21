import * as T from 'three'; import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {make} from './create.mjs';import {pack} from './gltf.mjs';
import {install} from './hall.mjs';
import {surfaceFinish,fibres} from './plush.mjs';
import {gunzipSync,strFromU8} from 'fflate';
const $=id=>document.getElementById(id);
const web=!$('data');
const assets=(file)=>file+'?v='+document.body.dataset.version;
async function unpack(file){
 const r=await fetch(assets(file));if(!r.ok)throw new Error('Asset '+file+' '+r.status);
 return JSON.parse(strFromU8(gunzipSync(new Uint8Array(await r.arrayBuffer()))))
}
async function start(){
const rows=web?await unpack('shelves.bin'):JSON.parse($('data').textContent);$('data')?.remove();
for(const row of rows)if([109,209].includes(row.n)){
 row.mm=[70,75,65];row.depthRatio=65/70;
}
const ghost=rows.find(r=>r.n===842);
if(ghost){ghost.mm=[90,90,55];ghost.depthRatio=55/90}
const atlasURL=web?assets('cabinet.jpg'):$('texture').textContent;
const sheets=new Map();
async function loadItem(p){
 if(p.paint)return p;
 const part=String(Math.floor(p.slot/6)).padStart(3,'0');
 if(!sheets.has(part)){
   if(sheets.size>=6)sheets.delete(sheets.keys().next().value);
   sheets.set(part,unpack('pieces/'+part+'.bin').catch(e=>{sheets.delete(part);throw e}))
 }
 const items=await sheets.get(part),extra=items.find(x=>x.n===p.n);
 if(!extra)throw Error('Missing detail '+p.n);
 return {...p,...extra}
}
const nameOf={plush:'인형',mascot:'마스코트',keyring:'키링',badge:'배지'},fmt=n=>n.toLocaleString('ko-KR'),serial=p=>'#'+String(p.n).padStart(5,'0');
const norm=s=>s.normalize('NFKC').replace(/\s+/g,'').toLowerCase(),search=rows.map(p=>norm([p.name,p.jp,p.tags,p.id,p.zone+'존',nameOf[p.kind]].join('|')));
const b64=p=>'data:image/jpeg;base64,'+p.paint;
const stage=$('stage'),scene=new T.Scene(),camera=new T.OrthographicCamera(-2,2,2,-2,.1,60);
camera.position.z=9;
let render,object,current,category='',page=0,filtered=rows,style=false,zoom=1,hover=false;
let startMoves=new Map(),currentDist=0;
try{
 render=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 const env=new RoomEnvironment(),generator=new T.PMREMGenerator(render);
 scene.environment=generator.fromScene(env,.035).texture;scene.environmentIntensity=.405;env.dispose();generator.dispose();
 const sun=new T.DirectionalLight(0xfff6eb,1.14);sun.position.set(-3,5,6);scene.add(sun);
 const side=new T.DirectionalLight(0xdfeaff,.76);side.position.set(4,2,-3);scene.add(side,new T.HemisphereLight(0xfff8f5,0xffebec,.79));
 render.setPixelRatio(Math.min(2.5,Math.max(1.6,window.devicePixelRatio)));stage.append(render.domElement);
 const c=render.domElement;c.setAttribute('aria-label','3D 모형 · 드래그해서 회전');
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);startMoves.set(e.pointerId,[e.clientX,e.clientY]);currentDist=0};
 c.onpointermove=e=>{
  const last=startMoves.get(e.pointerId);if(!last||!object)return;
  startMoves.set(e.pointerId,[e.clientX,e.clientY]);
  if(startMoves.size===2){const [a,b]=[...startMoves.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(currentDist>0)setZoom(zoom*d/currentDist);currentDist=d;return}
  if(pan||e.shiftKey){
   const unit=(camera.right-camera.left)/(zoom*c.clientWidth);
   camera.position.x-=unit*(e.clientX-last[0]);camera.position.y+=unit*(e.clientY-last[1]);limitPan();draw();return
  }
  if(object.rotation.order!=='XYZ')object.rotation.reorder('XYZ');
  if($('angles').querySelector('[aria-pressed=true]'))markView(null);
  object.rotation.y+=(e.clientX-last[0])*.011;object.rotation.x=Math.max(-Math.PI/2,Math.min(Math.PI/2,object.rotation.x+(e.clientY-last[1])*.011));draw();
 };
 c.onpointerup=c.onpointercancel=c.onlostpointercapture=e=>{startMoves.delete(e.pointerId);currentDist=0};
 c.onwheel=e=>{e.preventDefault();setZoom(zoom*Math.exp(-.0013*e.deltaY))};
 c.ondblclick=()=>home();
 new ResizeObserver(resize).observe(stage);
}catch(error){$('err').hidden=false;$('err').textContent='이 브라우저에서 WebGL을 사용할 수 없어요. GLB 파일은 저장할 수 있습니다.'}
function draw(){if(render)render.render(scene,camera)}
function resize(){
 if(!render||!stage.clientWidth||!stage.clientHeight)return;
 let w=stage.clientWidth,h=stage.clientHeight,scale=3.56/Math.min(h,w);
 if(w<=550)scale=Math.max(scale,2.92/Math.max(180,w-84),2.96/Math.max(180,h-110));
 render.setSize(w,h);camera.left=-w*scale/2;camera.right=-camera.left;camera.top=h*scale/2;camera.bottom=-camera.top;
 camera.zoom=zoom;camera.updateProjectionMatrix();draw()
}
let pan=false;
function limitPan(){
 const limit=Math.min(1.4,Math.max(0,1.6*(1-1/zoom)));
 for(const k of ['x','y'])camera.position[k]=T.MathUtils.clamp(camera.position[k],-limit,limit);
}
function mode(move){
 pan=move;$('pan').setAttribute('aria-pressed',String(move));
 $('inspectTip').textContent=move?'확대한 모형을 끌어 위치 조정 · 두 번 누르면 복원':'드래그로 회전 · 휠 또는 두 손가락으로 확대';
}
function setZoom(z){
 zoom=Math.min(7,Math.max(.55,z));camera.zoom=zoom;limitPan();
 if(zoom<=1)mode(false);
 $('macro').setAttribute('aria-pressed',String(zoom>=2.5));
 camera.updateProjectionMatrix();draw()
}
$('pan').onclick=()=>{if(zoom<=1)setZoom(2);mode(!pan)};
$('macro').onclick=()=>{if(zoom>=2.5){setZoom(1);return}setZoom(3.25);mode(true)};
function markView(button){
 for(const b of $('angles').children)b.setAttribute('aria-pressed',String(b===button));
 const hint=$('source');hint.replaceChildren();
 const n=detail?.n,dir=button?.textContent;
 if(style||!button||![6166,6170,6171,6172,6173,8717,8718].includes(n))return;
 const link=(label,url)=>{const a=document.createElement('a');a.href=url;a.textContent=label+' ↗';a.target='_blank';a.rel='noopener noreferrer';hint.append(a)};
 if(dir==='윗면'){
  hint.append(n===6172||n===6173||n===6166||n>=8717?'위에서 비스듬히 본 실물로 정수리 곡선을 추정했습니다.':'정수리의 굴곡과 봉제선은 보이는 부분을 바탕으로 추정했습니다.');
 }else if(dir==='밑면'&&n===8718){
  hint.append('두 발 사이의 받침과 배터리 덮개를 확인한 장면  ·  ');
  link('공식 영상 00:08','https://cdn.shopify.com/videos/c/o/v/2c08fca0ba9c43309c20e56fc9b1018e.mp4#t=7.6');
 }else if(dir==='밑면'){
  hint.append(n===8717?'실물 밑면 사진을 참고했습니다. 작은 글씨와 각인은 생략했습니다.':[6166,6171,6172,6173].includes(n)?'실물 사진에 일부 보이는 밑단과 바닥을 토대로 나머지 면을 추정했습니다.':'직접 보이지 않는 바닥은 공식 깊이와 앞뒤 윤곽을 바탕으로 추정했습니다.');
 }else if(dir==='뒷면'&&n===8718){
  hint.append('등 아래쪽의 작은 꼬리가 보이는 장면  ·  ');
  link('공식 영상 00:16','https://cdn.shopify.com/videos/c/o/v/2c08fca0ba9c43309c20e56fc9b1018e.mp4#t=15.4');
 }else if(dir==='정면'||dir==='뒷면'){
  hint.append(dir==='뒷면'&&n===8717?'뒷머리의 파란 무늬와 휘어진 꼬리는 실물 사진을 참고했습니다.':'공식 상품 사진과 비교해 보세요.  ·  ');
  if(!(dir==='뒷면'&&n===8717))link('치이카와 마켓',$('official').href);
 }else{
  hint.append('사진에 보이는 윤곽과 공식 깊이를 참고해 옆선을 재구성했습니다.');
 }
}
function home(){if(!object)return;object.rotation.set(0,0,0,'XYZ');markView($('angles').firstElementChild);setZoom(1)}
let requested=0,detail=null,referenceIndex;
async function getRefs(item,id){
 try{
  referenceIndex??=fetch(assets('references.json')).then(r=>{if(!r.ok)throw Error(r.status);return r.json()});
  const ref=(await referenceIndex)[item.n];
  if(id!==requested||!ref||ref.id!==item.id)return;
  $('refs').textContent='참고 사진 '+ref.photos.length;
  $('refs').disabled=false;
  $('refs').onclick=()=>photos(item,ref);
 }catch{referenceIndex=null;if(id===requested)$('refs').textContent='공식몰에서 사진 확인'}
}
$('closePhotos').onclick=()=>$('photos').close();
// The panel outlines use a 768-pixel-wide crop of the original photograph.
 // Preserve the local texture whenever a source is offline or disallows CORS.
async function photoPanels(p,id,model){
 if(!p.sewn||p.kind!=='keyring'||!p.bounds)return;
 const source=await referenceIndex?.catch(()=>null);
 const ref=source?.[p.n];
 if(!ref||ref.id!==p.id||id!==requested)return;
 for(const front of [true,false]){
  const panel=model.getObjectByName(front?'plush • front panel':'plush • reverse panel');
  const url=ref.photos.find(([,label])=>label===(front?'정면':'뒷면'))?.[0];
  if(!panel||!url)continue;
  const [x,y,w,h]=p.bounds;
  new T.TextureLoader().load(url,map=>{
   if(id!==requested||model!==object){map.dispose();return}
   const height=768*map.image.height/map.image.width;
   if(height<y+h||x+w>768){map.dispose();return}
   const m=panel.material,old=m.map;
   map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(8,render.capabilities.getMaxAnisotropy());
   map.repeat.set((front?1:-1)*w/768,h/height);
   map.offset.set(front?x/768:1-x/768,1-(y+h)/height);
   if(!old){m.color.setScalar(.63);m.emissive.set(0xffffff);m.emissiveIntensity=.352}
   m.vertexColors=false;m.map=m.emissiveMap=map;m.needsUpdate=true;
   for(const line of panel.children)if(line.isLineSegments){
    if(!old)line.material.vertexColors=false;
    line.material.map=map;line.material.needsUpdate=true
   }
   old?.dispose();panel.userData.reference=url;
   if(!front&&!p.rearPaint)$('type').textContent+='  ·  뒷면 사진 참고';
   draw();
  },undefined,()=>{});
 }
}
function photos(item,ref){
 const thumbs=$('thumbnails'),links=$('sources'),frame=$('photoFrame');
 thumbs.replaceChildren();links.replaceChildren();
 $('refTitle').textContent=serial(item)+' · '+item.name;
 $('evidence').textContent=(ref.note||'공식몰에서 제공한 상품 및 시리즈 사진입니다.')+' 사진으로 확인되지 않은 각도와 바느질 간격은 추정입니다.';
 function show(index){
  const [url,label]=ref.photos[index],img=new Image();
  img.alt=label;img.referrerPolicy='no-referrer';
  img.onerror=()=>{if(img.parentNode===frame)frame.textContent='사진을 불러오지 못했어요. 원본 또는 공식몰을 열어 주세요.'};
  img.onclick=()=>frame.classList.toggle('magnify');
  frame.classList.remove('magnify');frame.replaceChildren(img);frame.scrollTo(0,0);
  img.src=url;
  $('caption').textContent=(index+1)+' / '+ref.photos.length+' · '+label;
  $('original').href=url;
  Array.from(thumbs.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 }
 ref.photos.forEach(([url,label],i)=>{
  const b=document.createElement('button'),image=new Image();
  image.alt='';image.loading='lazy';image.referrerPolicy='no-referrer';
  const preview=new URL(url);preview.searchParams.set('width',160);image.src=preview;
  image.onerror=()=>{image.hidden=true};
  b.append(image,label==='상품 사진'?'사진 '+(i+1):label);b.onclick=()=>show(i);thumbs.append(b);
 });
 for(const [label,url] of [['공식 상품 페이지',$('official').href],...ref.links]){
  const a=document.createElement('a');a.target='_blank';a.rel='noopener noreferrer';a.href=url;a.textContent=label+' ↗';links.append(a);
 }
 $('photos').showModal();show(0);
}
async function build(){
 const id=++requested,item=current;
 $('macro').textContent=item.soft&&item.sewn!==false?'원단 확대':'세부 확대';
 $('refs').textContent='참고 사진';$('refs').disabled=true;
 getRefs(item,id);
 $('save').disabled=true;$('source').replaceChildren();
 $('no').textContent=serial(item)+'  ·  '+item.zone+'존  ·  '+nameOf[item.kind];
 $('name').textContent=item.name;$('jp').textContent=item.jp;
 $('official').href='https://chiikawamarket.jp/ko/products/'+encodeURIComponent(item.id);
 $('type').textContent='모형을 불러오는 중…';
 $('model').disabled=!!item.fallback;
 $('model').setAttribute('aria-pressed',String(!style&&!item.fallback));
 $('figure').setAttribute('aria-pressed',String(!!style||!!item.fallback));
 if(object){object.visible=false;draw()}
 let p;
 try{p=style||item.fallback?item:await loadItem(item)}
 catch(e){
  if(id!==requested)return;
  $('type').textContent='상세 모형을 불러오지 못했습니다. 상품 형태를 다시 누르세요.';return;
 }
 if(id!==requested)return;
 detail=p;$('save').disabled=false;
 if(object){
  scene.remove(object);
  const used=new Set();
  object.traverse(o=>{if(o.isMesh||o.isLine){if(o.isInstancedMesh)used.add(o);used.add(o.geometry);used.add(o.material);for(const k of ['map','bumpMap','iridescenceThicknessMap'])if(o.material[k])used.add(o.material[k])}});
  used.forEach(x=>x.dispose());
 }
 object=make({...p,viewer:true},style);surfaceFinish(object,p);fibres(object,p);scene.add(object);
 if(document.activeElement?.closest('#angles'))document.activeElement.blur();
 if(render&&!object.userData.sculpt){
  const loader=new T.TextureLoader(),maps=[];
  for(const [slot,raw,mime] of [[1,p.paint,'jpeg'],[2,p.extraPaint,'png'],[3,p.rearPaint,'jpeg'],[4,p.match?.uvAtlas,'jpeg']]){
   if(!raw)continue;
   const tex=loader.load('data:image/'+mime+';base64,'+raw,()=>{if(id===requested)draw()});
   tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(render.capabilities.getMaxAnisotropy(),8);maps[slot]=tex
  }
  object.traverse(o=>{
   if(o.userData.panelMap)o.material.map=maps[Number(o.userData.panelMap)]||null;
   if(o.userData.paint){
   const m=o.material;
   m.map=maps[Number(o.userData.paint)];
   // A fabric reference already contains soft bounce shading. Keep specular
   // response while reducing double illumination at grazing angles.
   if(m.map&&(m.roughness>.74||o.name==='print'||o.userData.paint===4)){
    const cloth=m.roughness>.74;
    m.color.multiplyScalar(cloth?.63:.735);
    m.emissiveMap=m.map;m.emissive.set(0xffffff);m.emissiveIntensity=cloth?.352:.235;
    if(m.isMeshPhysicalMaterial)m.specularIntensity=cloth?.23:.51;
   }
  }});
 }
 $('model').disabled=!!p.fallback;
 $('model').setAttribute('aria-pressed',String(!object.userData.sculpt));$('figure').setAttribute('aria-pressed',String(object.userData.sculpt));
 $('no').textContent=serial(p)+'  ·  '+p.zone+'존  ·  '+nameOf[p.kind];
 $('type').textContent=(p.fallback?'단순화 모델':style?'스타일 조형':'상품 형태 추정')+(p.pair?'  ·  2점 세트':p.match?.type==='radial'?'  ·  참 '+p.match.plate.length+'개':/全\d+種|セット|BOX|全[０-９]+種/.test(p.jp)||p.parts>1?'  ·  대표 1점':'')+'  ·  '+p.price;
 if(!style&&p.mm)$('type').textContent+='  ·  공식 규격 '+p.mm.filter(Boolean).join(' × ')+' mm (가로·세로'+(p.mm[2]?'·깊이':'')+')';
 if(!style&&p.rearPaint)$('type').textContent+='  ·  뒷면 사진 참고';
 $('name').textContent=p.name;$('jp').textContent=p.jp;
 $('official').href='https://chiikawamarket.jp/ko/products/'+encodeURIComponent(p.id);
 if(render&&!style)photoPanels(p,id,object);
 home();
}
function choose(p,jump=false){
 current=p;if(jump)page=Math.floor(Math.max(0,filtered.indexOf(p))/24);
 build();list();if(jump){const selected=$('list').querySelector('.on');if(selected)$('list').scrollTop=selected.offsetTop-$('list').firstElementChild.offsetTop-84}
}
function list(){
 const container=$('list');
 container.replaceChildren();const max=Math.max(1,Math.ceil(filtered.length/24));
 $('page').textContent=(page+1)+' / '+max;$('count').textContent=fmt(filtered.length)+'개';
 $('back').disabled=page===0;$('next').disabled=page===max-1;
 const idx=filtered.indexOf(current);$('prevItem').disabled=idx<=0;$('nextItem').disabled=idx===-1||idx===filtered.length-1;
 for(const p of filtered.slice(page*24,page*24+24)){
  const button=document.createElement('button');button.className='row'+(p===current?' on':'');button.dataset.n=p.n;
  const img=document.createElement(web?'span':'img');
  if(web){
   img.className='stub';
   const x=p.slot%39*104+3,y=Math.floor(p.slot/39)*104+3;
   img.style.backgroundImage='url("'+atlasURL+'")';
   img.style.backgroundSize=(4096/98*62)+'px auto';
   img.style.backgroundPosition=(-x/98*62)+'px '+(-y/98*62)+'px';
  }else{img.alt='';img.loading='lazy';img.src=b64(p)}
  const div=document.createElement('div'),number=document.createElement('b'),label=document.createElement('i');
  number.textContent=serial(p)+'   '+nameOf[p.kind];label.textContent=p.name;
  div.append(number,label);button.append(img,div);
  button.onclick=()=>{const scroll=container.scrollTop;choose(p);container.scrollTop=scroll;if(innerWidth<=830)stage.scrollIntoView({block:'start'})};container.append(button);
 }
 if(!filtered.length)container.textContent='검색 결과가 없습니다. 다른 번호나 상품명을 입력하세요.';
}
const inCategory=(p,key)=>!key||(key==='sewn'?p.kind==='keyring'&&p.sewn:p.kind===key);
function filter(){
 $('tabs').firstElementChild.textContent='전체';
 const q=$('query').value.trim(),words=q.split(/\s+/).map(norm),ids=/^#?\d+(?:[ ,]+#?\d+)*$/.test(q)?new Set(q.split(/[ ,]+/).map(n=>Number(n.replace('#','')))):null;
 filtered=rows.filter((p,i)=>inCategory(p,category)&&(!q||(ids?(ids.has(p.n)||ids.has(Number(p.id))):words.every(w=>search[i].includes(w)))));
 for(const b of $('tabs').children)b.setAttribute('aria-pressed',String(b.dataset.key===category));
 page=0;if(filtered.length)choose(filtered[0]);else list();$('list').scrollTop=0;
}
for(const [key,label] of Object.entries({'':'전체',...nameOf,sewn:'봉제 키링'})){
 const b=document.createElement('button');b.textContent=label;b.dataset.key=key;b.title=fmt(rows.filter(r=>inCategory(r,key)).length)+'개';b.setAttribute('aria-pressed',String(!key));
 b.onclick=()=>{category=key;$('query').value='';filter()};$('tabs').append(b);
}
$('model').onclick=()=>{style=false;build()};$('figure').onclick=()=>{style=true;build()};
$('home').onclick=()=>home();$('plus').onclick=()=>setZoom(zoom*1.2);$('minus').onclick=()=>setZoom(zoom/1.2);
for(const b of $('angles').children)b.onclick=()=>{
 if(!object?.visible)return;
 object.rotation.set(Number(b.dataset.x||0),Number(b.dataset.a||0),0,'XYZ');
 markView(b);draw()
};
$('prevItem').onclick=()=>choose(filtered[filtered.indexOf(current)-1],true);
$('nextItem').onclick=()=>choose(filtered[filtered.indexOf(current)+1],true);
$('back').onclick=()=>{page--;list();$('list').scrollTop=0};$('next').onclick=()=>{page++;list();$('list').scrollTop=0};
let timer;$('query').oninput=()=>{clearTimeout(timer);timer=setTimeout(filter,180)};
$('grand').textContent=fmt(rows.length)+'개 모델';
$('save').onclick=()=>{
 if(!detail||detail.n!==current.n)return;
 const model=make(detail,style);surfaceFinish(model,detail);const out=pack(model,detail);
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out],{type:'model/gltf-binary'}));
 a.download='chiikawa-'+String(current.n).padStart(5,'0')+'-'+current.id+(style?'-style':'')+'.glb';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
};
const main=document.querySelector('main');
function visit(p,collection=rows){
 clearTimeout(timer);style=false;filtered=collection;category='';$('query').value='';
 for(const b of $('tabs').children)b.setAttribute('aria-pressed',String(!b.dataset.key));
 $('tabs').firstElementChild.textContent=collection===rows?'전체':p.zone+'존';
 $('hall').hidden=true;main.hidden=false;$('returnHall').hidden=false;
 resize();choose(p,true);window.scrollTo(0,0);
}
let hall;
const startCollection=new URLSearchParams(location.search).get('collection');
const initial=rows.find(p=>p.n===Number(location.hash.slice(1)));
try{hall=install(rows,visit,atlasURL);$('texture')?.remove()}
catch(err){console.error(err);$('loading').textContent='달라진 화면을 불러오지 못했습니다. 상품 목록에서 개별 모형을 열어보세요.';$('directory').onclick=()=>visit(rows[0])}
$('returnHall').onclick=()=>{main.hidden=true;$('returnHall').hidden=true;$('hall').hidden=false;clearTimeout(timer);hall?.locate(current);window.scrollTo(0,0)};
window.onkeydown=e=>{if(e.key==='Escape'&&!main.hidden&&!$('photos').open)$('returnHall').click()};
if(initial)visit(initial);
else if(startCollection==='sewn'){
 visit(rows.find(p=>inCategory(p,'sewn')));category='sewn';filter();
}
}
start().catch(e=>{$('loading').textContent='진열장을 불러오지 못했습니다. 새로고침해서 다시 시도하세요.';console.error(e)});
