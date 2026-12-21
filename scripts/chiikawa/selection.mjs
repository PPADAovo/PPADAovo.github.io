import {Vector3} from 'three';
import {slot,CELL,STEP,updateRemoved} from './layout.mjs';

export function createSelection(changed,draw){
 const bar=document.querySelector('#selection'),marks=document.querySelector('#marks');
 const picked=new Set();
 let current,confirming=false,undo=[],error=false;
 function close(){
  current=null;picked.clear();confirming=false;undo=[];error=false;
  bar.hidden=true;bar.replaceChildren();marks.replaceChildren();
 }
 function button(label,action,style='',disabled=false){
  const b=document.createElement('button');
  b.type='button';b.textContent=label;b.className=style;b.disabled=disabled;b.onclick=action;
  bar.append(b);
 }
 function save(items,remove){
  const batch=[...items];
  try{
   const ids=updateRemoved(localStorage,batch,remove);
   changed(ids);picked.clear();undo=remove?batch:[];error=false;
  }catch{error=true}
  confirming=false;render();
 }
 function confirmDelete(){
  if(!picked.size||confirming)return;
  confirming=true;error=false;render();
 }
 function cancel(){
  if(confirming){confirming=false;render()}else close();
 }
 function render(){
  draw();bar.hidden=false;bar.replaceChildren();
  const label=document.createElement('span');
  label.setAttribute('role','status');bar.append(label);
  if(confirming){
   label.textContent='이 브라우저에서 '+picked.size+'개를 삭제할까요?';
   button('취소',cancel);
   button('삭제',()=>save(picked,true),'delete');
   return;
  }
  label.textContent=error?'저장 실패 · 브라우저 저장 설정을 확인하세요':
   undo.length?undo.length+'개 삭제됨':picked.size+'개 선택';
  if(undo.length)button('실행 취소',()=>save(undo,false),'undo');
  else{
   button('선택 삭제',confirmDelete,'delete',!picked.size);
   const hidden=current.items.filter(p=>p.removed);
   if(hidden.length)button('이 진열장 '+hidden.length+'개 복원',()=>save(hidden,false));
  }
  button(undo.length?'완료':'닫기',close);
 }
 function toggle(item){
  if(confirming||!item||item.removed)return;
  if(picked.has(item))picked.delete(item);else picked.add(item);
  undo=[];error=false;render();
 }
 function paint(){
  if(!current)return;
  const {camera,x:cx,z:cz}=current;
  function point(x,y){
   const p=new Vector3(cx+x,y,cz+.05).project(camera);
   return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2];
  }
  let svg='';
  for(const [i,item] of current.items.entries()){
   if(item.removed)continue;
   const {x,y}=slot(i),w=STEP*.47,h=CELL*.47,mid=y+CELL/2;
   const [u,v]=point(x+w*.78,mid+h*.78);
   const on=picked.has(item);
   if(on){
    const corners=[point(x+w,mid+h),point(x+w,mid-h),point(x-w,mid-h),point(x-w,mid+h)];
    svg+='<polygon points="'+corners.join(' ')+'" fill="#0c887624" stroke="#087462" stroke-width="2" stroke-linejoin="round"/>';
   }
   const [left,top]=point(x-w,mid+h);
   const size=Math.min(1,Math.hypot(u-left,v-top)/65);
   svg+='<g transform="translate('+u+' '+v+') scale('+size+')"><circle r="9" stroke-width="1.5" '+
    (on?'fill="#087462" stroke="white"/><path d="M-4 0l3 3 5-6" stroke="white" stroke-width="2" fill="none"/>':
     'fill="#ffffffcc" stroke="#748e92"/>')+'</g>';
  }
  marks.innerHTML=svg;
 }
 return {
  get active(){return !!current},
  start(c,item){current=c;if(item)picked.add(item);render()},
  key(e){
   if(e.code==='Escape')cancel();
   else if(e.code==='Delete'||e.code==='Backspace'){e.preventDefault();confirmDelete()}
  },
  close,toggle,paint
 };
}
