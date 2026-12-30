import {Atlas} from '../ppadabot/minimap.mjs?v=rooms7'
export function installTools({ask,controls,read}){
 const $=id=>document.getElementById(id)
 const dialog=document.createElement('dialog')
 dialog.id='toolbox'
 dialog.innerHTML='<div id="toolHead"><h2 id="toolTitle"></h2><button class="small" id="toolClose">닫기</button></div><div id="toolBody"></div>'
 dialog.setAttribute('aria-labelledby','toolTitle')
 document.body.append(dialog)
 const body=$('toolBody')
 let ctx,serial=0,drawTimer
 function close(){clearInterval(drawTimer);serial++;dialog.close()}
 function open(title){
   if(!ctx)return
   close();$('settings').close()
   $('toolTitle').textContent=ctx.bot+'호 · '+title
   body.replaceChildren();dialog.showModal()
   return serial
 }
 dialog.oncancel=()=>{serial++;clearInterval(drawTimer)}
 $('toolClose').onclick=close
 const el=(tag,text,cls='')=>{const n=document.createElement(tag);n.textContent=text;n.className=cls;return n}
 function button(label,fn,cls='small'){
   const b=el('button',label,cls);b.onclick=fn;return b
 }
 function row(...nodes){const d=el('div','','toolRow');d.append(...nodes);return d}
 function choose(label){close();controls.choose(label)}
 $('mineTool').onclick=()=>choose('채굴')
 $('farmTool').onclick=()=>{
   open('농사')
   body.append(el('p','봇 주변에서 심거나 지도에서 밭을 지정하세요.'),
    row(button('작물 심기',()=>choose('작물 심기')),button('기존 밭 돌보기',()=>choose('기존 밭 돌보기')),button('영역 선택',()=>map('밀'),'go')))
 }
 $('groupTool').onclick=()=>$('group').click()
 $('depotTool').onclick=async()=>{
   const here=open('창고')
   const info=el('p','상자 기록을 불러오는 중…'),boxes=el('div','','shelves')
   body.append(row(...['상자 정리','가방 비우기','상자에 넣기','상자에서 꺼내기'].map(label=>button(label,()=>choose(label)))),info,boxes)
   try{
     const {boxes:list,free}=await ask('task',{bot:ctx.bot,task:{text:'창고 조회',session:ctx.session}},{timeout:14000})
     if(serial!==here)return
     if(!Array.isArray(list))throw Error('이 봇의 창고 연결을 확인하세요.')
     info.textContent='확인한 상자 '+list.length+'개 · 가방 빈칸 '+(free??'–')+'칸'
     for(const b of list){
       const d=el('details',''),summary=el('summary',b.kind+' · '+b.at.join(', ')+'  ｜  '+(b.items?b.items.length+'종':'미확인'))
       d.append(summary)
       if(b.seen)d.append(el('small','마지막 확인 '+new Date(b.seen).toLocaleString('ko-KR')))
       d.append(el('p',b.items?.map(([id,n,label])=>label+' × '+n).join('　')||(b.items?'빈 상자':'내용을 아직 확인하지 않았어요.')))
       boxes.append(d)
     }
   }catch(e){if(here===serial)info.textContent=e.message}
 }
 function map(job){
   const {scene,live}=read()
   open(job?'영역 선택':'지도')
   if(!scene?.land||!live||scene.pathMode||$('view').hidden){
     body.append(el('p',scene?.pathMode?'지하에서는 지나온 길만 표시합니다. 지상에서 지도를 열어 주세요.':'실시간 화면이 연결되면 다시 열어 주세요.'))
     return
   }
   const size=480,atlas=new Atlas(),dim=live.dim||'overworld',me=live.me
   const canvas=el('canvas','');canvas.id='roomMap';canvas.width=canvas.height=size
   canvas.setAttribute('aria-label','위쪽은 북쪽입니다. 지도에서 위치를 선택하세요.')
   const c=canvas.getContext('2d'),hint=el('p',''),point=el('div','','mapPoint'),kind=el('select','')
   kind.setAttribute('aria-label','영역 작업')
   for(const name of ['평지화','밀','감자','당근','밭관리'])kind.add(new Option(['평지화','밭관리'].includes(name)?name:name+' 심기',name))
   kind.value=job||'평지화'
   let x0=Math.floor(me[0]),z0=Math.floor(me[2]),zoom=6,a=null,b=null
   const X=x=>size/2+(x-x0)*zoom,Z=z=>size/2+(z-z0)*zoom
   const send=button(job?'영역 작업':'이동',submit,'go')
   const area=()=>[Math.min(a.x,b.x),Math.min(a.z,b.z),Math.abs(a.x-b.x)+1,Math.abs(a.z-b.z)+1]
   function render(){
     const {live:now}=read()
     if(!dialog.open||scene.pathMode||!now||(now.dim||'overworld')!==dim||$('view').hidden){close();return}
     c.fillStyle='#080e13';c.fillRect(0,0,size,size);c.imageSmoothingEnabled=false
     for(const tile of atlas.tiles.values())c.drawImage(atlas.image(tile),X(tile.x),Z(tile.z),zoom*32,zoom*32)
     if(a){
       const [x,z,w,h]=b?area():[a.x,a.z,1,1]
       c.fillStyle='#fff38452';c.strokeStyle='#ffec65';c.lineWidth=3
       c.fillRect(X(x),Z(z),w*zoom,h*zoom);c.strokeRect(X(x),Z(z),w*zoom,h*zoom)
     }
     c.font='bold 16px sans-serif';c.textAlign='center'
     const mark=(p,n)=>{
       const x=X(p[0]),y=Z(p[2])
       c.beginPath();c.arc(x,y,8,0,Math.PI*2);c.fillStyle=n===ctx.bot?'#ffdf60':'#7dfaff';c.fill();c.lineWidth=3;c.strokeStyle='#102020';c.stroke()
       c.strokeText(n+'호',x,y-13);c.fillText(n+'호',x,y-13)
     }
     for(const p of scene.people.values()){
       const n=scene.numbers?.get(p.name)
       if(n&&n!==ctx.bot&&p.at&&!p.gone)mark(p.at,n)
     }
     mark(now.me,ctx.bot)
     send.disabled=!a||!!job&&!b
     point.textContent='현재 위치  '+now.me.slice(0,3).map(Math.floor).join('  ·  ')
     hint.textContent=job?(!a?'첫 모서리를 누르세요.':!b?'반대 모서리를 누르세요.':area().slice(2).join(' × ')+'칸 · '+a.x+', '+a.z+' 부터 '+b.x+', '+b.z+' 까지'):a?'이동할 위치  '+[a.x,a.y,a.z].join(', '):'이동할 곳을 누르세요. 위쪽이 북쪽입니다.'
   }
   function submit(){
     if(!a||job&&!b)return
     if(job){
       const [x,z,w,h]=area()
       if(w>49||h>49)return
       close();controls.run('영역 '+kind.value+' '+dim+' '+[x,z,w,h].join(' '),false,kind.selectedOptions[0].text+' · '+x+', '+z+'부터 '+w+' × '+h+'칸')
     }else{close();controls.run([a.x,a.y,a.z].join(' ')+'로 와')}
   }
   for(const l of [scene.wideLand,scene.land])if(l?.v&&l?.s)atlas.add(l)
   const warn=el('small','')
   canvas.onclick=e=>{
     const rect=canvas.getBoundingClientRect()
     const x=Math.floor(x0+((e.clientX-rect.left)/rect.width-.5)*size/zoom),z=Math.floor(z0+((e.clientY-rect.top)/rect.height-.5)*size/zoom)
     const tile=atlas.tile(x,z),i=(x&31)+(z&31)*32
     if(!tile?.color[i]){warn.textContent='기록된 지형을 선택해 주세요.';return}
     const p={x,z,y:tile.y[i]}
     warn.textContent=''
     if(job&&a&&!b){
       if(Math.abs(x-a.x)>=49||Math.abs(z-a.z)>=49){warn.textContent='한 변이 49칸 이하가 되도록 다시 선택해 주세요.';return}
       b=p
     }else{a=p;b=null}
     render()
   }
   const step=d=>()=>{zoom=Math.max(2,Math.min(18,zoom+d));render()}
   body.append(row(point,button('−',step(-2)),button('+',step(2)),button('다시 선택',()=>{a=b=null;warn.textContent='';render()})),canvas,hint,warn,
     row(job?kind:button('영역 선택',()=>map('평지화')),send))
   render();if(dialog.open)drawTimer=setInterval(render,700)
 }
 $('mapOption').onclick=$('mapTool').onclick=()=>map(null)
 $('zoneOption').onclick=$('areaTool').onclick=()=>map('평지화')
 return {show(next){
   if(!next||next.bot!==ctx?.bot||next.session!==ctx?.session)close()
   ctx=next;$('extraSettings').hidden=!ctx
 }}
}
