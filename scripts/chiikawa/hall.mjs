import * as T from 'three';import {lod} from './lod.mjs';
import {pack} from './gltf.mjs';
const $=s=>document.getElementById(s),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const palette={치이카와:'#ffd1d6',우사기:'#ffdc86',하치와레:'#a6d6ff',모몽가:'#cdbcf2',쿠리만쥬:'#cecb94',랏코:'#d6b69e',시사:'#ffb986',카니짱:'#ffb3bd',친구들:'#a2ded4',함께:'#c3d4fc',투구벌레:'#b9dda1'};
const order=['치이카와','우사기','하치와레','모몽가','쿠리만쥬','랏코','시사','카니짱','투구벌레','친구들','함께'];
const shelfThickness=.115, frontZ=.608;
// The bevel on each maple rail catches the light even in a straight-on view.
// Grain runs along the rail, including the narrow vertical dividers.
function trimGeometry(planks){
 const pos=[],col=[],ix=[];
 const profile=[[-.5,0,.57],[-.37,.015,.71],[-.33,.015,.94],[-.20,.015,.87],[.09,.015,.94],[.14,.015,.88],[.34,.015,.96],[.5,0,1.08]];
 for(const [x,y,z,w,h,d,hex] of planks){
  const vertical=h>w,span=vertical?h:w,depth=vertical?w:h;
  if(depth>.7)continue;
  const base=new T.Color(hex),sections=Math.min(42,Math.max(6,Math.ceil(span*1.25)));
  const from=pos.length/3;
  for(let j=0;j<=sections;j++){
   const u=span*(j/sections-.5);
   for(let k=0;k<profile.length;k++){
    const [t,b,f]=profile[k],grain=Math.sin(t*98+u*.85+x*.37-y*2.3)+.6*Math.sin(u*2+t*37+y);
    const tone=f*(1+.035*grain);
    pos.push(x+(vertical?-t*depth:u),y+(vertical?u:t*depth),z+d/2+.001+b);
    col.push(Math.min(1,base.r*tone),Math.min(1,base.g*tone),Math.min(1,base.b*tone));
    if(j&&k){
     const a=from+j*profile.length+k,b=a-profile.length;
     ix.push(b-1,a-1,a,b-1,a,b);
    }
   }
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));
 g.setIndex(ix);g.computeVertexNormals();return g;
}
// Separate title faces sit just forward of the framing, reusing the cabinet texture.
function labelGeometry(zones,head,W,H){
 const pos=[],uv=[],ix=[];
 for(const {x,y,w} of zones){
  const a=pos.length/3;
  for(const [u,v] of [[0,1],[1,1],[1,0],[0,0]]){
   pos.push(x+.116+u*(w-.232),-y-.091-v*(head-.182),frontZ+.024);
   uv.push((x+.023+u*(w-.046))/W,1-(y+.021+v*(head-.042))/H);
  }
  ix.push(a,a+1,a+2,a,a+2,a+3);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(ix);g.computeVertexNormals();return g;
}
function floorShadows(slots,cellH){
 const pos=[],col=[],ix=[],n=12;
 for(const s of slots){
  const {hanging,width}=s;
  const y=-s.y-cellH/2+shelfThickness/2+.0025,r=width*.49;
  const density=hanging?.17:.44;
  const a=pos.length/3;
  pos.push(s.x,y,.079);col.push(.057,.026,.015,density);
  for(let k=0;k<2;k++)for(let i=0;i<n;i++){
   const t=i*2*Math.PI/n,b=a+1+i,c=a+1+(i+1)%n;
   pos.push(s.x+r*(k?1:.41)*Math.cos(t),y,.08-(k?.27:.11)*Math.sin(t));
   col.push(.057,.026,.015,k?0:density*.73);
   if(k)ix.push(b,b+n,c,c,b+n,c+n);else ix.push(a,b,c);
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,4));
 g.setIndex(ix);g.computeVertexNormals();
 return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}));
}
export function install(rows,visit,texture){
 const panel=$('rack'),canvas=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,1,180);
 const gl=canvas.domElement;canvas.setPixelRatio(Math.min(devicePixelRatio,2.2));panel.prepend(gl);
 gl.setAttribute('role','img');
 const keys=Array.from(new Set(rows.map(r=>r.zone))).sort((a,b)=>(order.indexOf(a)<0?8:order.indexOf(a))-(order.indexOf(b)<0?8:order.indexOf(b)));
 const zones=keys.map((name,index)=>({name,color:palette[name]||['#f6cb9e','#bfe4bd','#e8bfe3'][index%3],items:rows.filter(p=>p.zone===name)}));
 const capacity=12,cellH=1.055,head=.57;
 const positions=new Map();
 let active,page=0,W,H,slots=[],cabinet,saveCase,cols;
 const atlas=new T.TextureLoader().load(texture,()=>{$('loading').hidden=true;draw()},undefined,()=>{$('loading').textContent='표면을 불러오지 못했습니다. 상품 목록을 이용해 주세요.'});
 atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=Math.min(8,canvas.capabilities.getMaxAnisotropy());
 function rebuild(){
  if(cabinet){
   scene.remove(cabinet);
   const garbage=new Set();
   cabinet.traverse(obj=>{
    if(obj.isInstancedMesh)garbage.add(obj);
    if(!obj.isMesh)return;
    garbage.add(obj.geometry);garbage.add(obj.material);
    if(obj.material.map&&obj.material.map!==atlas)garbage.add(obj.material.map);
   });
   garbage.forEach(resource=>resource.dispose());
  }
  cabinet=new T.Group();scene.add(cabinet);
  const items=active.items.slice(page*capacity,(page+1)*capacity);
  const levels=capacity/cols;
  W=cols*1.12+.18;H=levels*cellH+head;
  const zone={...active,x:0,y:0,w:W,h:H,levels,cols,dx:1.12,items};
  slots=[];
  const meshes={pos:[],uv:[],color:[],ix:[]};
 const backing=document.createElement('canvas'),scale=Math.min(360,2048/W,2048/H);
 backing.width=Math.ceil(W*scale);backing.height=Math.ceil(H*scale);
 const ctx=backing.getContext('2d');ctx.scale(scale,scale);
 const planks=[];
 function box(x,y,z,w,h,d,color){planks.push([x,-y,z,w,h,d,color])}
 function fill(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 {
  const {x,y,w,h,color,dx}=zone;
  const grad=ctx.createLinearGradient(x,y,x,y+head);grad.addColorStop(0,'#fffcfa');grad.addColorStop(.135,color);grad.addColorStop(.91,color);grad.addColorStop(1,'#b99884');
  fill(x,y,w,head,grad);
  const label=zone.name+'존',tx=x+w/2,ty=y+head*.51;
  ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#382c35';
  ctx.scale(1/scale,1/scale);ctx.font='800 '+Math.round(.29*scale)+'px "Malgun Gothic",sans-serif';
  ctx.fillText(label,tx*scale,ty*scale,(w-.75)*scale);
  ctx.restore();
  for(const u of [x+.28,x+w-.28]){
   ctx.beginPath();ctx.fillStyle='#916742';ctx.arc(u,ty,.038,0,Math.PI*2);ctx.fill();
   ctx.beginPath();ctx.fillStyle='#fff2c7';ctx.arc(u-.008,ty-.008,.016,0,Math.PI*2);ctx.fill();
  }
  const boardColor='#e6c7a6';
  for(let c=1;c<cols;c++)box(.09+c*dx,head+(H-head)/2,-.05,.058,H-head,1.11,'#e6c7a6');
  box(x+w/2,y+head*.5,0,w-.154,head-.12,frontZ*2,'#b68e6b');
  box(x+w/2,y+head,-.017,w-.14,.105,1.17,boardColor);
  for(let r=0,idx=0;r<levels;r++){
   const y0=y+head+r*cellH;
   const gr=ctx.createLinearGradient(x,y0,x,y0+cellH);
   gr.addColorStop(0,'#705144');gr.addColorStop(.09,'#c0a68e');gr.addColorStop(.27,'#f5ecdf');gr.addColorStop(.68,'#fff8f1');gr.addColorStop(.86,'#eee2d5');gr.addColorStop(1,'#927564');
   fill(x,y0,w,cellH,gr);fill(x,y0,w,cellH,color+'57');
   for(const edge of [x,x+w]){
    const shade=ctx.createLinearGradient(edge,y0,edge+(edge===x?.4:-.4),y0);
    shade.addColorStop(0,'#542b186b');shade.addColorStop(1,'#542b1800');
    fill(edge===x?x:edge-.4,y0,.4,cellH,shade);
   }
   const rest=items.length-idx;
   const count=Math.min(cols,rest);
   for(let c=0;c<count;c++){
    const item=items[idx++],cx=.09+(c+.5)*dx,cy=y0+cellH*.5;
    const k=item.slot,sx=k%39*104+3,sy=Math.floor(k/39)*104+3;
    const data=[sx/4096,1-(sy+98)/4096,(sx+98)/4096,1-sy/4096];
    const hanging=item.kind==='keyring'||item.kind==='mascot';
    const width=Math.min(.824,(hanging?.622:.839)*item.aspect)*Math.min(1,dx/.93);
    slots.push({x:cx,y:cy,z:zone,p:item,hanging,width,index:meshes.ix.length,first:meshes.pos.length/3});
    function shadow(x,y,rx,ry,dark){
     ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);
     const sh=ctx.createRadialGradient(0,0,.04,0,0,1);
     sh.addColorStop(0,'rgba(68,43,33,'+dark+')');sh.addColorStop(.55,'rgba(68,43,33,'+dark*.59+')');sh.addColorStop(1,'#442b2100');
     fill(-1,-1,2,2,sh);ctx.restore();
    }
    const shWidth=Math.min(width*.66+.04,dx*.52);
    shadow(cx+.05,cy+.145,shWidth,hanging?.355:.41,.21);
    shadow(cx+.026,cy+.445,shWidth,.106,hanging?.19:.52);
    const start=meshes.pos.length;
    meshes.x=cx;meshes.y=-cy;meshes.z=.08;lod(T,item,meshes,data);
    const factor=Math.min(1,dx/.93);
    if(factor<1)for(let j=start;j<meshes.pos.length;j+=3)meshes.pos[j]=cx+(meshes.pos[j]-cx)*factor;
   }
   box(x+w*.5,y0+cellH,-.024,w-.14,shelfThickness,1.15,boardColor);
  }
 }
 gl.setAttribute('aria-label',active.name+'존 진열장 '+(page+1)+'번, 모형 '+items.length+'개. 모형을 눌러 자세히 보기');
 gl.dataset.zone=active.name;
 gl.dataset.count=String(slots.length);
 for(const x of [0,W])box(x,H*.5,0,.32,H+.3,1.42,'#b68762');
 for(const y of [0,H])box(W*.5,y+(y>0?.065:-.065),.03,W+.34,.24,1.53,'#c4936c');
 const wood=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.7}),planks.length);
 planks.forEach(([x,y,z,w,h,d,color],i)=>{wood.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z));wood.setColorAt(i,new T.Color(color))});cabinet.add(wood);
 const trim=new T.Mesh(trimGeometry(planks),new T.MeshStandardMaterial({vertexColors:true,roughness:.52}));
 const contact=floorShadows(slots,cellH);cabinet.add(trim,contact);
 const tex=new T.CanvasTexture(backing);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const back=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshBasicMaterial({map:tex}));back.position.set(W/2,-H/2,-.63);cabinet.add(back);
 const titles=new T.Mesh(labelGeometry([zone],head,W,H),back.material);cabinet.add(titles);
 const geo=new T.BufferGeometry();
 for(const [name,values,n] of [['position',meshes.pos,3],['uv',meshes.uv,2],['color',meshes.color,3]])geo.setAttribute(name,new T.Float32BufferAttribute(values,n));
 geo.setIndex(meshes.ix);geo.computeVertexNormals();geo.computeBoundingSphere();
 const itemsMesh=new T.Mesh(geo,new T.MeshStandardMaterial({map:atlas,vertexColors:true,roughness:.72}));cabinet.add(itemsMesh);
  saveCase=paint=>{
  const group=new T.Group(),shelves=new T.Group(),base=new T.Group(),bays={};
  group.name=zone.name+'존 진열장 '+(page+1);base.name='진열장';shelves.name='선반';group.add(base);
  base.position.set(-W/2,H/2,0);base.add(shelves);
  {
   const g=new T.Group();g.name=zone.name+'존';bays[zone.name]=g;base.add(g);
  }
  const cube=new T.BoxGeometry();
  for(const [x,y,z,w,h,d,color] of planks){
   const m=new T.Mesh(cube,new T.MeshStandardMaterial({color,roughness:.68}));
   m.name='Shelf';m.position.set(x,y,z);m.scale.set(w,h,d);shelves.add(m);
  }
  const rear=new T.Mesh(cube,new T.MeshStandardMaterial({color:'#bc9876'}));
  rear.name='Back';rear.position.set(W/2,-H/2,-.716);rear.scale.set(W,H,.16);shelves.add(rear);
  const face=new T.Mesh(back.geometry,new T.MeshStandardMaterial({roughness:1}));face.position.copy(back.position);
  face.name='Zone labels';face.userData.paint=2;shelves.add(face);
  const plaques=new T.Mesh(titles.geometry,face.material);
  plaques.userData.paint=2;plaques.name='Zone nameplates';shelves.add(plaques);
  const rails=new T.Mesh(trim.geometry,trim.material);rails.name='Maple rails';shelves.add(rails);
  const floor=new T.Mesh(contact.geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:1,transparent:true}));
  floor.name='Shelf contact shadows';shelves.add(floor);
  for(let i=0;i<slots.length;i++){
   const slot=slots[i],end=slots[i+1]||{index:meshes.ix.length,first:meshes.pos.length/3};
   const sub=new T.BufferGeometry();
   for(const key of ['position','uv','color','normal']){
    const attr=geo.getAttribute(key),size=attr.itemSize;
    sub.setAttribute(key,new T.BufferAttribute(attr.array.slice(slot.first*size,end.first*size),size));
   }
   sub.setIndex(meshes.ix.slice(slot.index,end.index).map(v=>v-slot.first));
   sub.translate(-slot.x,slot.y,-.08);
   const m=new T.Mesh(sub,itemsMesh.material);m.position.set(slot.x,-slot.y,.08);m.userData.paint=true;
   m.name='#'+String(slot.p.n).padStart(5,'0')+' '+slot.p.name;bays[slot.z.name].add(m);
  }
  group.scale.setScalar(.1);
  const out=pack(group,{name:group.name,paint,extraPaint:backing.toDataURL('image/png').split(',')[1]});
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out],{type:'model/gltf-binary'}));a.download=group.name+'.glb';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  };
 }
 const key=new T.DirectionalLight(0xfff8ef,1.63);key.position.set(-4,6,9);
 const rim=new T.DirectionalLight(0xe5f4ff,.68);rim.position.set(5,3,-3);
 scene.add(key,rim,new T.HemisphereLight(0xfffeff,0xffe9d8,1.79));
 const highlight=new T.Mesh(new T.PlaneGeometry(1,.894),new T.MeshBasicMaterial({color:0xffcb50,transparent:true,opacity:.62,depthWrite:false}));
 highlight.position.z=-.39;scene.add(highlight);highlight.visible=false;
 let x=0,y=0,unit=1,fitScale=1,w=1,h=1,tilt=0;
 const badges=$('shelfNumbers'),projected=new T.Vector3();
 const media=matchMedia('(max-width:830px)');
 const form=$('locate'),topBar=form.parentNode;
 function arrange(){(media.matches?$('rackInfo'):topBar).append(form)}
 arrange();media.addEventListener('change',arrange);
 function numberTags(){
  if(unit<72){badges.hidden=true;return}
  badges.hidden=false;badges.style.fontSize=clamp(unit*.078,9,14)+'px';
  let count=0;
  for(const s of slots){
   projected.set(s.x,-s.y-cellH*.5,.567).project(cam);
   if(Math.abs(projected.x)>1.12||Math.abs(projected.y)>1.05||unit*s.z.dx<65)continue;
   let node=badges.children[count++];
   if(!node){node=document.createElement('b');badges.append(node)}
   const txt='#'+String(s.p.n).padStart(5,'0');
   if(node.textContent!==txt)node.textContent=txt;
   node.hidden=false;
   node.style.left=(projected.x+1)*w*.5+'px';node.style.top=(1-projected.y)*h*.5+'px';
   node.toggleAttribute('data-on',highlight.visible&&highlight.userData.slot===s);
  }
  for(let i=count;i<badges.children.length;i++)badges.children[i].hidden=true;
 }
 function draw(){
  if(!w||!h)return;
  const a=w/(2*unit),b=h/(2*unit);
  x=a>=W*.5?W*.5:clamp(x,a-.66,W-a+.66);y=b>=H*.5?H*.5:clamp(y,b-.66,H-b+.66);
  cam.left=-a;cam.right=a;cam.top=b;cam.bottom=-b;
  cam.position.set(x+Math.sin(tilt)*68,-y+(tilt?6.1:2.15),Math.cos(tilt)*68);
  cam.lookAt(x,-y,0);cam.updateProjectionMatrix();canvas.render(scene,cam);numberTags();
 }
 function fit(){
  tilt=0;$('angle').setAttribute('aria-pressed','false');x=W/2;y=H/2;unit=fitScale;
  highlight.visible=false;highlight.userData.slot=null;focus=null;$('tip').hidden=true;draw();
 }
 function size(force=false){
  if(!panel.clientWidth||!panel.clientHeight)return;
  w=panel.clientWidth;h=panel.clientHeight;
  const nextCols=w/h<1?3:4;
  if(force||cols!==nextCols){cols=nextCols;rebuild()}
  canvas.setSize(w,h);fitScale=Math.min((w-12)/(W+.56),(h-12)/(H+.54));
  fit();
 }
 function show(zone,index){
  active=zone;
  const total=Math.ceil(zone.items.length/capacity);
  page=clamp(index,0,total-1);positions.set(zone,page);
  $('prevCase').disabled=page===0;$('nextCase').disabled=page===total-1;
  const menu=$('casePage');menu.replaceChildren();
  for(let i=0;i<total;i++)menu.add(new Option('진열장 '+(i+1)+' / '+total,i));
  menu.value=String(page);
  $('state').textContent=zone.name+'존 · '+(page*capacity+1)+'–'+Math.min((page+1)*capacity,zone.items.length)+' / '+zone.items.length+'개';
  for(const b of $('zones').children){
   const selected=b.dataset.zone===zone.name;
   b.setAttribute('aria-pressed',String(selected));
   if(selected)b.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  panel.style.setProperty('--zone',zone.color);
  const url=new URL(location.href);
  if(url.protocol!=='file:'){
   url.searchParams.delete('collection');url.searchParams.set('zone',zone.name);url.searchParams.set('case',page+1);url.hash='';
   history.replaceState(null,'',url);
  }
  size(true);
 }
 function locate(item){
  const zone=zones.find(z=>z.name===item.zone);
  show(zone,Math.floor(zone.items.indexOf(item)/capacity));
  mark(slots.find(s=>s.p===item));
 }
 function point(ex,ey){
  const r=gl.getBoundingClientRect();const sx=ex-r.left,sy=ey-r.top;
  const ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(sx/w*2-1,1-sy/h*2),cam);
  const at=z=>ray.ray.at((z-ray.ray.origin.z)/ray.ray.direction.z,new T.Vector3());
  const pt=at(.08),plate=at(frontZ+.024);
  return {x:pt.x,y:-pt.y,tx:plate.x,ty:-plate.y,sx,sy}
 }
 function zoom(f,z=null){
  const nu=clamp(unit*f,fitScale,fitScale*4);
  if(z){x+=(z.x-x)*(1-unit/nu);y+=(z.y-y)*(1-unit/nu)}
  unit=nu;draw()
 }
 function hit(pt){
  const z=slots[0]?.z;
  if(!z||pt.x<0||pt.x>W||pt.y<0||pt.y>H)return {};
  const s=slots.find(s=>s.z===z&&Math.abs(s.x-pt.x)<z.dx*.5&&Math.abs(s.y-pt.y)<cellH*.5);
  return {z,s};
 }
 function mark(s){
  highlight.visible=!!s;highlight.userData.slot=s;
  if(s){highlight.position.set(s.x,-s.y,-.39);highlight.scale.x=Math.min(s.z.dx*.935,.96)}
  draw()
 }
 const dragging=new Map();let start=null,moved=false,focus=null;
 gl.onpointerdown=e=>{
  if(e.button!==0)return;
  gl.setPointerCapture(e.pointerId);dragging.set(e.pointerId,[e.clientX,e.clientY]);start=[e.clientX,e.clientY];
  moved=dragging.size>1;$('tip').hidden=true;
 };
 gl.onpointermove=e=>{
  const old=dragging.get(e.pointerId);
  if(!old){
   if(e.pointerType==='touch'||dragging.size)return;
   const pt=point(e.clientX,e.clientY),{z,s}=hit(pt);
   gl.style.cursor=z?'pointer':'grab';
   if(focus!==s){focus=s;mark(s)}
   const tip=$('tip');tip.hidden=!z;
   if(z){
    tip.textContent=s?'#'+String(s.p.n).padStart(5,'0')+'  '+s.p.name:z.name+'존 · 시점 복원';
    tip.style.left=clamp(pt.sx+13,0,w-tip.offsetWidth-6)+'px';tip.style.top=clamp(pt.sy+tip.offsetHeight+21>h?pt.sy-tip.offsetHeight-10:pt.sy+16,4,h-tip.offsetHeight-4)+'px'
   }return
  }
  const now=[e.clientX,e.clientY];dragging.set(e.pointerId,now);
  if(dragging.size>2){moved=true;return}
  if(dragging.size===2){
   const b=[...dragging.values()].find(v=>v!==now);
   const d0=Math.hypot(old[0]-b[0],old[1]-b[1]),d1=Math.hypot(now[0]-b[0],now[1]-b[1]);
   moved=true;if(d0<2||d1<2)return;
   const a=point((old[0]+b[0])*.5,(old[1]+b[1])*.5),q=point((now[0]+b[0])*.5,(now[1]+b[1])*.5);
   const nu=clamp(unit*d1/d0,fitScale,fitScale*4);
   x+=a.x-x-(q.x-x)*unit/nu;y+=a.y-y-(q.y-y)*unit/nu;
   unit=nu;draw();return
  }
  if(Math.hypot(e.clientX-start[0],e.clientY-start[1])>4)moved=true;
  if(moved){const a=point(...old),b=point(...now);x+=a.x-b.x;y+=a.y-b.y;draw()}
 };
 gl.onpointerleave=()=>{$('tip').hidden=true;if(focus){focus=null;mark(null)}};
 gl.onpointerup=e=>{
  if(!dragging.delete(e.pointerId)||moved)return;
  const {z,s}=hit(point(e.clientX,e.clientY));
  if(s){mark(s);visit(s.p,active.items)}else if(z)fit()
 };
 gl.onpointercancel=gl.onlostpointercapture=e=>{if(dragging.delete(e.pointerId))moved=true};
 gl.onwheel=e=>{e.preventDefault();$('tip').hidden=true;zoom(Math.exp(-e.deltaY*.00145),point(e.clientX,e.clientY))};
 for(const z of zones){
  const button=document.createElement('button');button.dataset.zone=z.name;
  const tag=document.createElement('i');tag.style.setProperty('--h',z.color);
  const count=document.createElement('b');count.textContent=z.items.length;
  button.append(tag,z.name+'존',count);
  button.onclick=()=>show(z,positions.get(z)||0);$('zones').append(button);
 }
 $('prevCase').onclick=()=>show(active,page-1);
 $('nextCase').onclick=()=>show(active,page+1);
 $('casePage').onchange=e=>show(active,Number(e.target.value));
 $('locate').onsubmit=e=>{
  e.preventDefault();const n=Number($('find').value.trim().replace(/^#/,''));
  const item=rows.find(p=>p.n===n);
  if(!item){$('state').textContent='해당 번호가 없어요.';return}
  $('find').blur();locate(item);
  $('state').textContent=item.zone+'존 · #'+String(n).padStart(5,'0');
 };
 $('fit').onclick=()=>fit();$('zoomin').onclick=()=>zoom(1.5);$('zoomout').onclick=()=>zoom(1/1.5);
 $('angle').onclick=()=>{tilt=tilt?0:.32;$('angle').setAttribute('aria-pressed',String(!!tilt));draw()};
 async function originalAtlas(){
  if(texture.startsWith('data:'))return texture.split(',')[1];
  const result=await fetch(texture);
  if(!result.ok)throw Error('Atlas download '+result.status);
  const blob=await result.blob();
  return new Promise((resolve,reject)=>{
   const reader=new FileReader();
   reader.onload=()=>resolve(reader.result.split(',')[1]);
   reader.onerror=()=>reject(reader.error);
   reader.readAsDataURL(blob);
  });
 }
 $('caseGLB').onclick=async()=>{
  const button=$('caseGLB'),label=button.textContent;
  button.disabled=true;button.textContent='준비 중…';
  try{
  const save=saveCase,paint=await originalAtlas();
  if(save===saveCase)save(paint);
  else $('state').textContent='진열장이 바뀌었습니다. 다시 저장해 주세요.';
  }catch(error){console.error(error);$('state').textContent='진열장 저장 실패 · 다시 시도해 주세요.'}
  finally{button.textContent=label;button.disabled=false}
 };
 $('directory').onclick=()=>visit(slots[0].p);
 const params=new URLSearchParams(location.search);
 show(zones.find(z=>z.name===params.get('zone'))||zones[0],(parseInt(params.get('case'),10)||1)-1);
 new ResizeObserver(()=>size()).observe(panel);
 return {locate};
}
