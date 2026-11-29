import * as THREE from './vendor/three.module.js';
import {createFileModel,positionFiles} from './file-models.mjs';

export function mountFileScene(host,projects,onSelect) {
 const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 renderer.setClearColor(0xffffff,0);
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=THREE.PCFShadowMap;
 renderer.domElement.setAttribute('aria-label','회전하는 3D 프로젝트 파일. 드래그하거나 파일을 선택하세요.');
 renderer.domElement.setAttribute('role','img');
 host.append(renderer.domElement);
 const scene=new THREE.Scene();
 const camera=new THREE.PerspectiveCamera(34,1,.1,40);
 camera.position.set(3.1,3.2,7.6);camera.lookAt(.1,.65,0);
 scene.add(new THREE.HemisphereLight(0xffffff,0x8e9baa,1.8));
 const light=new THREE.DirectionalLight(0xffffff,2);light.position.set(-3,6,5);light.castShadow=true;light.shadow.mapSize.set(1024,1024);scene.add(light);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(20,20),new THREE.ShadowMaterial({opacity:.1}));
 floor.rotation.x=-Math.PI/2;floor.position.y=.13;floor.receiveShadow=true;scene.add(floor);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let phase=0,target=0,selected=0,raf=0,lastTime=0,visible=true,gesture=null,disposed=false;
 const textures=[];
 function cover(project){
  const canvas=document.createElement('canvas');canvas.width=768;canvas.height=480;
  const ctx=canvas.getContext('2d');
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;textures.push(texture);
  function paint(image){
   ctx.fillStyle='#f3f5f8';ctx.fillRect(0,0,768,480);
   if(image){const scale=Math.max(768/image.width,378/image.height);ctx.save();ctx.beginPath();ctx.rect(0,0,768,378);ctx.clip();ctx.drawImage(image,0,0,image.width*scale,image.height*scale);ctx.restore()}
   ctx.fillStyle='#ffffff';ctx.fillRect(0,378,768,102);
   ctx.fillStyle='#19212d';ctx.font='600 34px sans-serif';ctx.fillText(project.name,28,440,710);
   texture.needsUpdate=true;invalidate();
  }
  paint();const image=new Image();image.onload=()=>{if(!disposed)paint(image)};image.src=project.cover||'default-cover.svg';
  return texture;
 }
 const files=projects.map((p,i)=>createFileModel(i,cover(p)));
 files.forEach(f=>scene.add(f));
 const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
 function draw(time){
  raf=0;if(disposed||!visible)return;
  const elapsed=lastTime?Math.min((time-lastTime)/1000,.05):1/60;lastTime=time;
  if(reduce.matches)phase=target;
  else phase+=(target-phase)*(1-Math.exp(-elapsed*10));
  if(Math.abs(target-phase)<.001)phase=target;
  positionFiles(files,phase);renderer.render(scene,camera);
  if(phase!==target)raf=requestAnimationFrame(draw);
 }
 function invalidate(){if(!raf&&!disposed&&visible)raf=requestAnimationFrame(draw)}
 function resize(){const {width,height}=host.getBoundingClientRect();if(!width||!height)return;renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();invalidate()}
 const observer=new ResizeObserver(resize);observer.observe(host);
 const intersection=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){lastTime=0;invalidate()}else{cancelAnimationFrame(raf);raf=0}});intersection.observe(host);
 const canvas=renderer.domElement;
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0||gesture)return;
  gesture={x:e.clientX,y:e.clientY,id:e.pointerId,base:target};canvas.setPointerCapture(e.pointerId);e.stopPropagation();
 });
 canvas.addEventListener('pointermove',e=>{
  if(!gesture||gesture.id!==e.pointerId)return;
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
  if(Math.abs(dx)>Math.abs(dy)){target=gesture.base-dx/100;invalidate()}
 });
 canvas.addEventListener('pointerup',e=>{
  if(!gesture||gesture.id!==e.pointerId)return;
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;
  if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);
  e.stopPropagation();
  if(Math.abs(dx)>24&&Math.abs(dx)>Math.abs(dy)){onSelect(selected-Math.sign(dx)*Math.max(1,Math.round(Math.abs(dx)/100)));return}
  onSelect(selected);
  if(Math.abs(dx)>8||Math.abs(dy)>8)return;
  const r=canvas.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);
  raycaster.setFromCamera(pointer,camera);
  const hits=raycaster.intersectObjects(files,true);
  const hit=hits.find(h=>files[h.object.userData.projectIndex].userData.opacity>.3);
  if(hit)onSelect(hit.object.userData.projectIndex);
 });
 const cancel=()=>{gesture=null;onSelect(selected)};
 canvas.addEventListener('pointercancel',cancel);
 canvas.addEventListener('lostpointercapture',()=>{if(gesture)cancel()});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();host.closest('.orbit-stage').classList.remove('has-3d');host.hidden=true;cancelAnimationFrame(raf);raf=0;visible=false});
 resize();
 return {
  select(index){selected=index;let delta=index-((Math.round(target)%files.length+files.length)%files.length);if(delta>files.length/2)delta-=files.length;if(delta< -files.length/2)delta+=files.length;target=Math.round(target)+delta;invalidate()},
  dispose(){disposed=true;cancelAnimationFrame(raf);observer.disconnect();intersection.disconnect();scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});textures.forEach(t=>t.dispose());renderer.dispose()}
 };
}
