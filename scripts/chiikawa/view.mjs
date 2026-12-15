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
 render.setPixelRatio(Math.min(2.2,window.devicePixelRatio));stage.append(render.domElement);
 const c=render.domElement;c.setAttribute('aria-label','3D 모형 · 드래그해서 회전');
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);startMoves.set(e.pointerId,[e.clientX,e.clientY]);currentDist=0};
 c.onpointermove=e=>{
  const last=startMoves.get(e.pointerId);if(!last||!object)return;
  startMoves.set(e.pointerId,[e.clientX,e.clientY]);
  if(startMoves.size===2){const [a,b]=[...startMoves.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(currentDist>0)setZoom(zoom*d/currentDist);currentDist=d;return}
  object.rotation.order='YXZ';object.rotation.y+=(e.clientX-last[0])*.011;object.rotation.x=Math.max(-Math.PI/2,Math.min(Math.PI/2,object.rotation.x+(e.clientY-last[1])*.011));draw();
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
 render.setSize(w,h);camera.left=-w*scale/2;camera.right=-camera.left;camera.top=h*scale/2;camera.bottom=-camera.top;
 camera.zoom=zoom;camera.updateProjectionMatrix();draw()
}
function setZoom(z){zoom=Math.min(5,Math.max(.55,z));camera.zoom=zoom;camera.updateProjectionMatrix();draw()}
function home(){object.rotation.set(.05,-.26,0,'YXZ');setZoom(1)}
let requested=0,detail=null;
async function build(){
 const id=++requested,item=current;
 $('save').disabled=true;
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
  object.traverse(o=>{if(o.isMesh||o.isLine){used.add(o.geometry);used.add(o.material);for(const k of ['map','bumpMap','iridescenceThicknessMap'])if(o.material[k])used.add(o.material[k])}});
  used.forEach(x=>x.dispose());
 }
 object=make(p,style);surfaceFinish(object,p);fibres(object,p);scene.add(object);
 if(document.activeElement?.closest('#angles'))document.activeElement.blur();
 if(render&&!object.userData.sculpt&&p.n!==6166){
  const loader=new T.TextureLoader(),maps=[];
  for(const [slot,raw,mime] of [[1,p.paint,'jpeg'],[2,p.extraPaint,'png'],[3,p.rearPaint,'jpeg']]){
   if(!raw)continue;
   const tex=loader.load('data:image/'+mime+';base64,'+raw,()=>{if(id===requested)draw()});
   tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(render.capabilities.getMaxAnisotropy(),8);maps[slot]=tex
  }
  object.traverse(o=>{if(o.userData.paint)o.material.map=maps[Number(o.userData.paint)]});
 }
 $('model').disabled=!!p.fallback;
 $('model').setAttribute('aria-pressed',String(!object.userData.sculpt));$('figure').setAttribute('aria-pressed',String(object.userData.sculpt));
 $('no').textContent=serial(p)+'  ·  '+p.zone+'존  ·  '+nameOf[p.kind];
 $('type').textContent=(p.fallback?'단순화 모델':style?'스타일 조형':'상품 형태 추정')+(/全\d+種|セット|BOX|全[０-９]+種/.test(p.jp)||p.parts>1?'  ·  대표 1점':'')+'  ·  '+p.price;
 if(!style&&p.mm)$('type').textContent+='  ·  공식 규격 '+p.mm.filter(Boolean).join(' × ')+' mm (가로·세로'+(p.mm[2]?'·깊이':'')+')';
 if(!style&&p.rearPaint)$('type').textContent+='  ·  뒷면 사진 참고';
 $('name').textContent=p.name;$('jp').textContent=p.jp;
 $('official').href='https://chiikawamarket.jp/ko/products/'+encodeURIComponent(p.id);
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
function filter(){
 const q=$('query').value.trim(),words=q.split(/\s+/).map(norm),ids=/^#?\d+(?:[ ,]+#?\d+)*$/.test(q)?new Set(q.split(/[ ,]+/).map(n=>Number(n.replace('#','')))):null;
 filtered=rows.filter((p,i)=>(!category||p.kind===category)&&(!q||(ids?(ids.has(p.n)||ids.has(Number(p.id))):words.every(w=>search[i].includes(w)))));
 for(const b of $('tabs').children)b.setAttribute('aria-pressed',String(b.dataset.key===category));
 page=0;if(filtered.length)choose(filtered[0]);else list();$('list').scrollTop=0;
}
for(const [key,label] of Object.entries({'':'전체',...nameOf})){
 const b=document.createElement('button');b.textContent=label;b.dataset.key=key;b.title=fmt(rows.filter(r=>!key||r.kind===key).length)+'개';b.setAttribute('aria-pressed',String(!key));
 b.onclick=()=>{category=key;$('query').value='';filter()};$('tabs').append(b);
}
$('model').onclick=()=>{style=false;build()};$('figure').onclick=()=>{style=true;build()};
$('home').onclick=()=>home();$('plus').onclick=()=>setZoom(zoom*1.2);$('minus').onclick=()=>setZoom(zoom/1.2);
for(const b of $('angles').children)b.onclick=()=>{object.rotation.set(0,Number(b.dataset.a),0);draw()};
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
function visit(p){
 clearTimeout(timer);style=false;filtered=rows;category='';$('query').value='';
 for(const b of $('tabs').children)b.setAttribute('aria-pressed',String(!b.dataset.key));
 $('hall').hidden=true;main.hidden=false;$('returnHall').hidden=false;
 resize();choose(p,true);window.scrollTo(0,0);
}
let hall;
try{hall=install(rows,visit,atlasURL);$('texture')?.remove()}
catch(err){console.error(err);$('loading').textContent='달라진 화면을 불러오지 못했습니다. 상품 목록에서 개별 모형을 열어보세요.';$('directory').onclick=()=>visit(rows[0])}
$('returnHall').onclick=()=>{main.hidden=true;$('returnHall').hidden=true;$('hall').hidden=false;hall?.size();window.scrollTo(0,0)};
window.onkeydown=e=>{if(e.key==='Escape'&&!main.hidden)$('returnHall').click()};
if(location.hash)visit(rows.find(p=>p.n===Number(location.hash.slice(1)))||rows[0]);
}
start().catch(e=>{$('loading').textContent='진열장을 불러오지 못했습니다. 새로고침해서 다시 시도하세요.';console.error(e)});
