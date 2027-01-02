// 조작실 전용. 좌표와 지표는 현재 탭 메모리에서만 보관합니다.
import {bands,cropNames,fits,groupsOf} from './crop-plan.mjs?v=23f34771bb'
import {Brush,painted as hasCell,bounds,limits,brushMessage} from './brush.mjs?v=23f34771bb'
import {look} from './blocks.mjs?v=23f34771bb'

const SIDE=32, LIMIT=512, clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const rect=(a,b)=>[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]
export const draft=([x,z,u,v])=>x+' '+z+' 부터 '+u+' '+v+' 까지 평지화해줘'
export function fitMap([x,z,u,v],w,h){
  const pad=clamp(Math.ceil(Math.max(u-x,v-z)*.12),10,48)
  return {x:(x+u+1)/2,z:(z+v+1)/2,k:Math.min(18,w/(u-x+1+2*pad),h/(v-z+1+2*pad))}
}
export function cell(view,x,y,w,h){
  return [Math.floor(view.x+(x-w/2)/view.k),Math.floor(view.z+(y-h/2)/view.k)]
}

// 실제로 받은 열만 기록합니다. 0으로 채워진 미수신 청크는 이전 관측치를 지우지 않습니다.
export function sameScope(owners,scope,lands){
  return lands.filter(l=>{
    if(!l)return false
    if(!owners.has(l))owners.set(l,scope)
    return owners.get(l)===scope
  })
}
export class Atlas{
  tiles=new Map()
  tile(x,z,create=false){
    const a=x>>5,b=z>>5,key=a+','+b
    let t=this.tiles.get(key)
    if(!t&&create){
      if(this.tiles.size>=LIMIT)this.tiles.delete(this.tiles.keys().next().value)
      t={x:a*SIDE,z:b*SIDE,color:new Uint32Array(SIDE*SIDE),y:new Int16Array(SIDE*SIDE),g:new Int16Array(SIDE*SIDE)}
      this.tiles.set(key,t)
    }
    return t
  }
  // 나무를 뺀 땅의 높이. 고르는 네모와 점이 나뭇잎 위로 올라가지 않고 땅에 붙습니다(빠다씨 지시, 2026-12-29 14:51).
  floor(x,z){const t=this.tile(x,z),i=(x&31)+(z&31)*SIDE;return t?.color[i]?t.g[i]:null}
  height(x,z){
    const t=this.tile(x,z),i=(x&31)+(z&31)*SIDE
    return t?.color[i]?t.y[i]:null
  }
  add(L){
    const {o,s:[W,H,D],p,v}=L,area=W*D,colors=p.map(n=>{
      const b=look(n)
      if(!b||!(b.solid||b.water||['fluid','half','low'].includes(b.shape)||/leaves/.test(n)))return 0
      const [r,g,k]=b.top||b.c1||[144,144,144]
      return (0xff000000|(k<<16)|(g<<8)|r)>>>0
    })
    const tree=p.map(n=>/leaves|_log|_wood$|mushroom_stem|_block#?.*vine/.test(n)),used=new Set()
    for(let z=0;z<D;z++)for(let x=0;x<W;x++){
      const i=x+z*W
      let y=H-1
      while(y>=0&&!colors[v[i+y*area]])y--
      if(y<0)continue
      let low=y;while(low>=0&&(!colors[v[i+low*area]]||tree[v[i+low*area]]))low--
      const a=x+o[0],b=z+o[2],t=this.tile(a,b,true),q=(a&31)+(b&31)*SIDE
      used.add(t)
      const c=colors[v[i+y*area]],h=y+o[1]+1;t.g[q]=(low<0?y:low)+o[1]+1
      if(t.color[q]!==c||t.y[q]!==h){t.color[q]=c;t.y[q]=h;t.image=null}
    }
    for(const t of used){const key=(t.x>>5)+','+(t.z>>5);this.tiles.delete(key);this.tiles.set(key,t)}
  }
  image(t){
    if(t.image)return t.image
    const canvas=document.createElement('canvas');canvas.width=canvas.height=SIDE
    const ctx=canvas.getContext('2d'),img=ctx.createImageData(SIDE,SIDE)
    for(let i=0;i<t.color.length;i++){
      const c=t.color[i];if(!c)continue
      const prev=i>=SIDE&&t.color[i-SIDE]?t.y[i-SIDE]:t.y[i]
      const light=1+clamp((t.y[i]-prev)*.12,-.29,.21)+((i*13%7)-3)*.012
      for(let j=0;j<3;j++)img.data[i*4+j]=((c>>>(j*8))&255)*light
      img.data[4*i+3]=255
    }
    ctx.putImageData(img,0,0);return t.image=canvas
  }
}

// 입체 화면에서 누른 곳의 지표를 찾습니다. 이동 명령의 '봇이 설 수 있는 가까운 곳' 보정은 쓰지 않습니다.
export function ground(atlas,eye,d,base){
  const [x,y,z]=eye,[dx,dy,dz]=d
  for(let i=0;i<2048;i+=.5){
    const a=Math.floor(x+dx*i),b=Math.floor(z+dz*i),h=atlas.floor(a,b)
    if(h!==null&&y+dy*i<=h&&y+dy*i>=h-3)return [a,b]
  }
  const t=(base-y)/dy
  return dy<-.05&&t>0&&t<1800?[Math.floor(x+dx*t),Math.floor(z+dz*t)]:null
}

// 물 놓을 자리 고르기. 물 한 칸은 사방 네 칸(9×9)을 적시므로, 고른 모양을 가장 적은 물로 다 덮는 자리를 찾습니다(빠다씨 지시, 2026-12-29 03:30:
// “물을 어떻게 설치해야 더 많은 공간을 같은 물 설치로 커버할 수 있을까를 계산을 해서”). 9칸 바둑판을 81가지로 밀어 보고, 모양 밖으로 나간 물은 안으로 당기고, 없어도 되는 물은 뺍니다.
// cells는 적실 칸 [[x,z]…], can(x,z)은 물을 놓아도 되는 칸인지. web/survey.mjs와 irrigate.js에 똑같이 있습니다.
export function wells(cells,can=()=>true){
  const K=(x,z)=>x*65536+z,on=new Set(cells.map(([x,z])=>K(x,z))),ok=new Map(),may=(x,z)=>{const k=K(x,z);let v=ok.get(k);if(v===undefined)ok.set(k,v=on.has(k)&&!!can(x,z));return v}
  const near=[];for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++)near.push([x,z]);near.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b))
  const wet=([x,z],f)=>{for(const [i,j] of near){const k=K(x+i,z+j);if(on.has(k))f(k)}}
  if(!cells.length)return []
  let best=null
  const finish=list=>{
    const seen=new Map(),add=(p,n)=>wet(p,k=>seen.set(k,(seen.get(k)||0)+n));for(const p of list)add(p,1)
    // 바둑판이 못 덮은 칸은 가장 많이 덮는 자리에 하나씩 더합니다. 한 칸만 더 적시는 물은 그 한 칸을 잡아먹으므로 놓지 않습니다.
    for(let left=cells.filter(([x,z])=>!seen.get(K(x,z)));left.length&&list.length<=(best?.list.length??1e9);){
      const pick=new Map();let top=null,n=0;for(const [x,z] of left)for(const [i,j] of near)if(may(x+i,z+j)){const k=K(x+i,z+j),v=(pick.get(k)||0)+1;pick.set(k,v);if(v>n){n=v;top=[x+i,z+j]}}
      if(n<2)break;list.push(top);add(top,1);left=left.filter(([x,z])=>!seen.get(K(x,z)))
    }
    for(let i=list.length-1;i>=0;i--){let own=0;wet(list[i],k=>{if(seen.get(k)===1)own++});if(own<2){add(list[i],-1);list.splice(i,1)}}
    let got=0;for(const v of seen.values())if(v>0)got++
    if(!best||got>best.got||got===best.got&&list.length<best.list.length)best={got,list}
  }
  let x0=Infinity,z0=Infinity;for(const [x,z] of cells){x0=Math.min(x0,x);z0=Math.min(z0,z)}
  for(let ox=0;ox<9;ox++)for(let oz=0;oz<9;oz++){
    const box=new Map();for(const [x,z] of cells){const a=Math.floor((x-x0+ox)/9),b=Math.floor((z-z0+oz)/9),k=K(a,b),v=box.get(k);if(v){v[0]=Math.min(v[0],x);v[1]=Math.min(v[1],z);v[2]=Math.max(v[2],x);v[3]=Math.max(v[3],z)}else box.set(k,[x,z,x,z])}
    if(best&&best.got===cells.length&&box.size>best.list.length+2)continue
    const list=[];for(const [a,b,c,d] of box.values()){const x=Math.round((a+c)/2),z=Math.round((b+d)/2),q=near.find(([i,j])=>may(x+i,z+j));if(q)list.push([x+q[0],z+q[1]])}
    finish(list)
  }
  // 둥근 땅은 줄마다 폭이 달라서, 아홉 칸 띠로 자르고 띠마다 따로 채우는 쪽이 물이 덜 들 때가 많습니다. 가로띠와 세로띠를 다 해 봅니다.
  for(const flip of [false,true])for(let o=0;o<9;o++){
    const band=new Map();for(const [x,z] of cells){const u=flip?z:x,v=flip?x:z,b=Math.floor((v-(flip?x0:z0)+o)/9);if(!band.has(b))band.set(b,[]);band.get(b).push([u,v])}
    const list=[];for(const l of band.values()){l.sort((a,b)=>a[0]-b[0]);for(let i=0;i<l.length;){const u0=l[i][0];let lo=Infinity,hi=-Infinity,end=u0;for(;i<l.length&&l[i][0]<u0+9;i++){lo=Math.min(lo,l[i][1]);hi=Math.max(hi,l[i][1]);end=l[i][0]}
      const u=Math.round((u0+end)/2),v=Math.round((lo+hi)/2),x=flip?v:u,z=flip?u:v,q=near.find(([i,j])=>may(x+i,z+j));if(q)list.push([x+q[0],z+q[1]])}}
    finish(list)
  }
  // 하나를 빼고 나머지를 한두 칸씩 밀어서 다 덮이면 그만큼 물이 줄어듭니다. 안 될 때까지 되풀이합니다. 아주 넓은 땅은 오래 걸려서 건너뜁니다.
  if(best.got===cells.length&&cells.length<=1200){
    let x1=-Infinity,z1=-Infinity;for(const [x,z] of cells){x1=Math.max(x1,x);z1=Math.max(z1,z)}
    const W=x1-x0+9,H=z1-z0+9,I=(x,z)=>x-x0+4+(z-z0+4)*W,in1=new Uint8Array(W*H),n=new Uint8Array(W*H);for(const [x,z] of cells)in1[I(x,z)]=1
    const put=([x,z],d)=>{let c=0;for(let j=-4;j<=4;j++)for(let i=-4,k=I(x-4,z+j);i<=4;i++,k++)if(in1[k]){const was=n[k];n[k]+=d;if(d>0?!was:was===1)c++}return c} // 새로 젖거나 마른 칸 수
    const gain=([x,z])=>{let c=0;for(let j=-4;j<=4;j++)for(let i=-4,k=I(x-4,z+j);i<=4;i++,k++)if(in1[k]&&!n[k])c++;return c}
    let budget=2600
    for(let again=true;again&&best.list.length>Math.ceil(cells.length/81)&&budget>0;){
      again=false
      for(let cut=0;cut<best.list.length&&!again&&budget>0;cut++){
        const l=best.list.filter((_,i)=>i!==cut).map(p=>p.slice());n.fill(0);let dry=cells.length;for(const p of l)dry-=put(p,1)
        for(let turn=0,still=0;turn<40&&dry&&still<4&&budget>0;turn++){
          const was=dry
          for(const p of l){
            budget--;dry+=put(p,-1);let top=gain(p),to=null;for(const [i,j] of near){if(!i&&!j||Math.abs(i)>2||Math.abs(j)>2||!may(p[0]+i,p[1]+j))continue;const v=gain([p[0]+i,p[1]+j]);if(v>top||v===top&&!to&&(i*7+j*3+turn)%3===0){top=v;to=[p[0]+i,p[1]+j]}}
            if(to){p[0]=to[0];p[1]=to[1]}dry-=put(p,1);if(!dry)break
          }
          still=dry<was?0:still+1
        }
        if(!dry){best={got:cells.length,list:l};again=true}
      }
    }
  }
  return best.list
}
// 원은 가운데와 반지름, 네모는 마주 보는 두 귀퉁이로 고릅니다.
export const MAXR=200
export const reach=(a,b)=>Math.min(MAXR,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])))
export const roundDraft=([x,z],r)=>'X '+x+' Z '+z+' 반경 '+r+'칸 원형으로 평지화해줘'
// 농사할 땅의 한계. 물을 다 긷고 가는 데 너무 오래 걸리지 않게 합니다.
export const FARMR=24
export const OLDR=48 // 있는 밭을 돌보는 것은 물을 새로 안 놓으므로 더 넓게 고를 수 있습니다.
export const cellsOf=q=>{const l=[],[x0,z0,x1,z1]=q.b;for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)if(hasCell(q.mask,x,z)&&(!q.o||Math.hypot(x-q.o[0],z-q.o[1])<=q.o[2]+.5))l.push([x,z]);return l}
export const farmDraft=(shape,a,b)=>shape==='round'?'X '+a[0]+' Z '+a[1]+' 반경 '+reach(a,b)+'칸 농사해줘':(([x,z,u,v])=>x+' '+z+' 부터 '+u+' '+v+' 까지 농사해줘')(rect(a,b))
export const plotDraft=(shape,a,b,existing,crop='')=>{
  const name=Array.isArray(crop)?crop.join('·'):crop
  return farmDraft(shape,a,b).replace(/농사해줘$/,existing?'기존 밭만 계속 돌봐':(name||'새')+' 밭 만들어 계속 농사해줘')
}
export const CROPS=cropNames.map(k=>[k,k])
const HOW={호박:'열매가 열릴 자리를 비워요',수박:'열매가 열릴 자리를 비워요',사탕수수:'물길 양옆에 심어요',대나무:'두 줄마다 길을 남겨요'}
export function inside(shape,a,b,[x,z]){
  if(shape==='round')return Math.hypot(x-a[0],z-a[1])<=reach(a,b)+.5
  const [x0,z0,x1,z1]=rect(a,b)
  return x>=x0&&x<=x1&&z>=z0&&z<=z1
}
export function translated(a,b,from,to){
  return [a,b].map(p=>p.map((n,i)=>n+to[i]-from[i]))
}
export function cropWater(q,names){
  return bands(q.b,groupsOf(names)).flatMap(({b,names:[k]})=>{
    if(k==='대나무')return []
    const cells=cellsOf({...q,b})
    return k==='사탕수수'?canals(cells):wells(cells)
  })
}
// 사탕수수 물길: 세 줄에 한 줄. 심을 칸이 가장 많은 방향을 고릅니다(plot.js lanes와 같은 규칙).
export function canals(cells){
  const on=new Set(cells.map(p=>p.join()));let best=null
  for(const i of [0,1])for(let o=0;o<3;o++){
    const cut=cells.filter(p=>((p[i]+o)%3+3)%3===0),own=new Set(cut.map(p=>p.join())),n=cells.filter(p=>!own.has(p.join())&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>own.has((p[0]+a)+','+(p[1]+b)))).length-cut.length*.01
    if(!best||n>best.n)best={n,cut}
  }
  return best?best.cut:[]
}
export function area(shape,a,b){
  if(shape==='round'){const r=reach(a,b);return {k:'plan',y:null,o:[a[0],a[1],r],b:[a[0]-r,a[1]-r,a[0]+r,a[1]+r]}}
  return {k:'plan',y:null,b:rect(a,b)}
}
// 평지화할 땅을 3D 화면 그대로 놓고 고릅니다. 위에서 본 평면 지도로는 무슨 지형인지 알 수 없었습니다(빠다씨 지시, 2026-12-29 03:13: “자유 시점으로 보되 여기서 이제 선택할 수 있게끔”, “원형이랑 네모랑 선택”). 되돌리지 마세요.
export function editableArea(shape,a,b){
  const {b:[x,z,u,v],o}=area(shape,a,b),brush=new Brush()
  for(let j=z;j<=v;j++){
    const row=new Set()
    for(let i=x;i<=u;i++)if(!o||Math.hypot(i-o[0],j-o[1])<=o[2]+.5)row.add(i)
    if(row.size){brush.rows.set(j,row);brush.count+=row.size}
  }
  return brush
}
export function installSurvey(scene,{source,enabled,prepare,submit,toast}){
  const c=scene.canvas,el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
  const button=(label,fn,style)=>{const b=el('button',label,style);b.type='button';b.onclick=fn;return b}
  const root=el('div',null,'land-pick'),size=el('strong'),head=el('b','평지화하기'),info=el('span');root.hidden=true;root.setAttribute('role','group');root.setAttribute('aria-label','평지화할 땅 고르기')
  const shapes={box:button('네모',()=>setShape('box')),round:button('원형',()=>setShape('round')),brush:button('브러시',()=>setShape('brush'))},tools={draw:button('땅 고르기',()=>{erase=false;setTool('draw')}),look:button('시점 돌리기',()=>setTool('look'))}
  const seeds=Object.fromEntries(CROPS.map(([k,name])=>[k,button(name,()=>toggleCrop(k))])),chips=el('div',null,'land-crops'),count=el('span');chips.setAttribute('role','group');chips.setAttribute('aria-label','심을 작물 여러 개 선택');chips.append(count,...Object.values(seeds))
  const go=button('',apply,'go'),row=(...l)=>{const d=el('div');d.append(...l);return d}
  let brush=new Brush(),radius=3,erase=false,hover=null,sending=false,waterRevision=-1
  const slider=el('input'),number=el('input'),label=el('label','반경')
  slider.type='range';number.type='number';number.inputMode='numeric'
  for(const n of [slider,number]){
    n.min='0';n.step='1';n.setAttribute('aria-label',n===slider?'브러시 반경 조절':'브러시 반경 입력')
    n.oninput=()=>{if(n.value==='')return;radius=clamp(Math.round(+n.value),0,most());tell()}
    n.onchange=()=>tell()
  }
  label.append(number,'칸')
  const exclude=button('일부 제외',()=>{
    if(!a||drag||sending||brushing())return
    brush=editableArea(shape,a,b)
    setShape('brush');erase=true;setTool('draw')
  })
  const eraser=button('지우개',()=>{erase=!erase;setTool('draw')})
  const undoBtn=button('되돌리기',()=>{brush.undo();tell()})
  const clearBtn=button('모두 지우기',()=>{brush.clear();tell()})
  const brushBar=row(label,slider,eraser,undoBtn,clearBtn)
  brushBar.className='land-brush';brushBar.hidden=true
  root.append(row(head,size,button('닫기',()=>finish())),info,chips,brushBar,row(...Object.values(shapes),exclude,tools.draw,tools.look,go));document.body.append(root)
  const brushing=()=>shape==='brush'
  const picked=()=>brushing()?brush.count>0:!!a
  const region=()=>brushing()?{k:'plan',y:null,mask:brush.mask,b:bounds(brush.mask)}:area(shape,a,b)

  // 두 손가락을 뗀 직후 브라우저가 다음 탭의 click을 생략하는 경우에도 한 번만 실행한다.
  let tap=null
  root.addEventListener('touchstart',e=>{
    const button=e.target.closest('button')
    tap=button&&e.touches.length===1?{button,x:e.touches[0].clientX,y:e.touches[0].clientY}:null
  },{passive:true})
  root.addEventListener('touchcancel',()=>{tap=null})
  root.addEventListener('touchend',e=>{
    const t=tap,p=e.changedTouches[0];tap=null
    if(!t||e.touches.length||!e.cancelable)return
    e.preventDefault()
    if(Math.hypot(p.clientX-t.x,p.clientY-t.y)<12)t.button.click()
  },{passive:false})
  const dots=[0,1].map(()=>{const d=el('i',null,'land-dot');d.hidden=true;document.body.append(d);return d})
  const owners=new WeakMap(),pts=new Map()
  let atlas=new Atlas(),key='',last=[],data=null,on=false,job='level',water=[],shape='box',chosen=[],tool='draw',a=null,b=null,drag=null,undo=null,was='',raf=0,painted='',paintAt=0,hold=null,from=null
  function reset(){finish();key='';atlas=new Atlas();last=[];data=null}
  function refresh(){
    const s=source();if(!s){if(key)reset();return false}
    if(key!==s.key){if(key)reset();key=s.key}
    data=s;const lands=sameScope(owners,s.scope,s.lands)
    if(lands.length!==last.length||lands.some((l,i)=>l!==last[i])){
      // 먼 땅부터 덧칠하여 겹친 곳은 가까운 봇의 정밀 지형을 우선합니다. 바뀌지 않은 넓은 땅은 다시 읽지 않습니다.
      let start=0;if(last.length===lands.length)while(lands[start]===last[start]&&start<lands.length)start++
      for(const l of lands.slice(start))atlas.add(l);last=lands;painted=''
    }
    return !!atlas.tiles.size
  }
  setInterval(()=>{if(on&&!document.hidden)refresh()},750)
  const mark=(set,k)=>{for(const n in set)set[n].setAttribute('aria-pressed',String(n===k))}
  function setShape(k){
    // 모양을 바꿔도 고른 땅의 가운데는 그대로 둡니다.
    if(drag||sending)return
    hover=null;water=[];waterRevision=-1
    if(k==='brush'||brushing()){
      if(k!==shape)a=b=null
      if(k==='brush'){erase=false;tool='draw';mark(tools,tool);c.classList.add('box-aim')}
    }else if(k!==shape&&a){if(k==='round'){const [x,z,u,v]=rect(a,b),r=Math.max(1,Math.round(Math.max(u-x,v-z)/2));a=[Math.round((x+u)/2),Math.round((z+v)/2)];b=[a[0]+Math.min(r,most()),a[1]]}else{const r=reach(a,b),m=a;a=[m[0]-r,m[1]-r];b=[m[0]+r,m[1]+r]}}
    shape=k;brushBar.hidden=!brushing();tools.draw.textContent=brushing()?'칠하기':'땅 고르기';mark(shapes,k);tell()
  }
  function markCrops(){
    for(const k in seeds)seeds[k].setAttribute('aria-pressed',String(chosen.includes(k)))
    count.textContent=chosen.length?'작물 '+chosen.length+'종 선택':'작물 선택 (여러 개 가능)'
  }
  function toggleCrop(k){
    chosen=cropNames.filter(n=>n===k?!chosen.includes(n):chosen.includes(n))
    markCrops();painted='-';tell()
  }
  function cropError(){
    if(job!=='farm')return ''
    if(!chosen.length)return '심을 작물을 골라 주세요'
    if(picked()&&!drag){
      const q=region()
      if(bands(q.b,groupsOf(chosen)).some(p=>!fits(p,q.o,q.mask)))return '작물을 심을 땅을 더 넓게 골라 주세요'
    }
    return ''
  }
  const most=()=>job==='farm'?FARMR:job==='existing'?OLDR:MAXR
  function setTool(k){if(drag)return;hover=null;tool=k;mark(tools,k);c.classList.toggle('box-aim',on&&k==='draw');tell()}
  function tell(){
    if(!on)return
    exclude.hidden=job!=='level'||brushing()
    exclude.disabled=!a||!!drag||sending
    eraser.textContent=job==='level'?'제외하기':'지우개'
    if(!a)size.textContent='';else if(shape==='round')size.textContent='반경 '+reach(a,b)+'칸';else{const [x,z,u,v]=rect(a,b);size.textContent=(u-x+1)+' × '+(v-z+1)+'칸'}
    info.textContent=tool==='look'?'끌어서 돌리고, 휠이나 두 손가락으로 확대해서 둘러보세요. 하얀 점은 끌어서 옮길 수 있어요.':!a?(shape==='round'?'원의 가운데를 누르고 바깥으로 끄세요':'화면을 캡처할 때처럼 끌면 땅에 네모가 펼쳐져요')+(phone.matches?' · 두 손가락으로 이동·확대':' · 오른쪽 단추로 이동, 휠로 확대')
      :(shape==='round'?'중심 X '+a[0]+', Z '+a[1]:(([x,z,u,v])=>'X '+x+'~'+u+', Z '+z+'~'+v)(rect(a,b)))+' · 안쪽은 이동, '+(shape==='round'?'원 둘레':'모서리')+'의 흰 점은 크기 조절, 바깥은 새로 그리기'
    if(brushing()){
      for(const n of [slider,number]){n.max=String(most());n.value=String(radius);n.disabled=!!drag}
      eraser.setAttribute('aria-pressed',String(erase))
      tools.draw.setAttribute('aria-pressed',String(tool==='draw'&&!erase))
      undoBtn.disabled=!!drag||!brush.history.length;clearBtn.disabled=!!drag||!brush.count;eraser.disabled=!!drag
      size.textContent=brush.count.toLocaleString('ko-KR')+'칸 선택'
      info.textContent=tool==='look'?'시점을 맞춘 뒤 칠하기를 누르세요':erase?(job==='level'?'손대지 않을 곳을 끌어서 빼세요 · 반경 0은 한 칸 · 칠하기로 복구':'누르거나 드래그해서 지우세요'):'여러 곳을 찍거나 끌어서 칠하세요 · 반경 0은 한 칸'
    }
    const error=cropError()
    if(job==='farm'&&picked()){
      if(!drag&&water.length&&!error)size.textContent+=' · 예상 물 '+water.length+'칸'
      const hint=groupsOf(chosen).length>1?'재배 방식별로 나눠 심어요':chosen.length>1?'번갈아 심어요':HOW[chosen[0]]||'물자리 외에 갈 수 있는 흙을 모두 갈아요'
      if(tool==='draw')info.textContent+=' · '+(error||hint)
    }
    if(job==='existing'&&tool==='draw')info.textContent+=' · 영역 안에서만 수확하고 다시 심어요'
    go.disabled=sending||!picked()||!!drag||!!error
  }
  const phone=matchMedia('(pointer:coarse)')
  const spot=e=>{const r=scene.screenRay(e.clientX,e.clientY);return r&&data?ground(atlas,r.eye,r.d,data.bots[0][1][1]):null}
  const ends=()=>!brushing()&&a?[a,b]:[]
  function place(){
    // 두 점은 땅에 붙어 보이게 매 화면 다시 놓습니다.
    const m=scene.view,box=c.getBoundingClientRect()
    dots.forEach((d,i)=>{const p=ends()[i];if(!on||!p||!m){d.hidden=true;return}const y=atlas.floor(...p)??data?.bots[0][1][1]??64,q=scene.project(m,p[0]+.5,y,p[1]+.5);d.hidden=!(q.w>0&&q.x>=0&&q.y>=0&&q.x<=box.width&&q.y<=box.height);d._x=q.x+box.left;d._y=q.y+box.top;d.style.transform='translate('+Math.round(d._x)+'px,'+Math.round(d._y)+'px)'})
  }
  function loop(now){
    if(!on)return;raf=requestAnimationFrame(loop);if(!enabled())return finish()
    const cursor=brushing()&&tool==='draw'&&hover&&!drag?[...hover,radius,erase]:null
    const k=brushing()?JSON.stringify([shape,brush.revision,cursor,!!drag]):a?JSON.stringify([shape,a,b,!!drag]):''
    if(k!==painted&&now-paintAt>(drag||cursor?33:0)){
      const updateWater=!brushing()||painted==='-'||waterRevision!==brush.revision
      painted=k;paintAt=now
      const q=picked()?region():cursor?{k:'plan',b:[...hover,...hover],previewOnly:true}:{k:'none'}
      if(cursor)q.cursor=cursor
      if(picked()&&job==='farm'){
        if(drag){water=[];waterRevision=-1}
        else if(updateWater){water=cropWater(q,chosen);waterRevision=brush.revision}
        q.w=water
        tell()
      }
      scene.setPick(q)
    }
    place()
  }
  const near=(e,inner)=>{let best=-1,d=inner?8:phone.matches?30:18;dots.forEach((n,i)=>{if(n.hidden)return;const q=Math.hypot(n._x-e.clientX,n._y-e.clientY);if(q<d){d=q;best=i}});return best}
  function begin(e){
    if(sending)return true
    if(brushing()){
      if(tool!=='draw')return false
      hover=null
      const at=spot(e)
      if(!at){toast('땅이 보이는 데를 눌러 주세요');return true}
      drag={id:e.pointerId,brush:true}
      if(!brush.start(at,radius,erase,limits[job]))limitNotice()
      tell();return true
    }
    const at=spot(e),inner=a&&at&&inside(shape,a,b,at),i=near(e,inner)
    undo=a?[a,b]:null
    if(i>=0&&!(shape==='round'&&i===0)){
      if(i===0)[a,b]=[b,a]
      drag={id:e.pointerId}
    }else if(a&&(i===0||inner&&tool==='draw')){
      drag={id:e.pointerId,move:at||a}
    }else{
      if(tool!=='draw')return false
      if(!at){toast('땅이 보이는 데를 눌러 주세요');return true}
      a=at;b=[...at];drag={id:e.pointerId}
    }
    tell();return true
  }
  function limitNotice(){
    if(drag.warned)return
    drag.warned=true;toast('선택 전체의 가로와 세로는 각각 '+limits[job]+'칸까지예요.')
  }
  function follow(e){
    const at=spot(e),R=most()
    if(!at){if(drag.brush)drag.gap=true;return}
    if(drag.brush){
      if(drag.gap){brush.stroke.prev=at;drag.gap=false}
      if(!brush.line(at)){drag.gap=true;limitNotice()}
    }else if(drag.move)[a,b]=translated(undo[0],undo[1],drag.move,at)
    else if(shape==='round'){const d=Math.hypot(at[0]-a[0],at[1]-a[1]);b=d>R?[Math.round(a[0]+(at[0]-a[0])/d*R),Math.round(a[1]+(at[1]-a[1])/d*R)]:at}
    else b=[clamp(at[0],a[0]-2*R,a[0]+2*R),clamp(at[1],a[1]-2*R,a[1]+2*R)]
    tell()
  }
  const back=()=>{if(drag?.brush)brush.end(true);else [a,b]=undo||[null,null];drag=null;hover=null;tell()}
  function open(what='level'){
    if(on||sending)return;if(!enabled()||!refresh())return toast('먼저 지형을 불러와 주세요')
    prepare();on=true;job=what;brush=new Brush();radius=Math.min(radius,most());erase=false;hover=null;head.textContent=job==='existing'?'기존 밭 관리':job==='farm'?'새 밭 만들기':'평지화하기';root.setAttribute('aria-label',head.textContent+' 영역 선택');chips.hidden=job!=='farm';markCrops();go.textContent=job==='existing'?'여기만 돌보기':job==='farm'?'여기에 밭 만들기':'여기 평지화하기';water=[];a=b=drag=null;painted='-';was=scene.group?'group':scene.mode
    if(scene.group||scene.mode!=='top')scene.show('top')
    const me=data.bots[0][1];scene.mapAt=[me[0],me[1],me[2]];Object.assign(scene.goal,{pitch:1.12,yaw:Math.round((scene.goal.yaw||0)/(Math.PI/2))*(Math.PI/2),dist:Math.max(scene.goal.dist,62)})/* 화면을 동서남북에 맞춰 돌려서, 캡처할 때처럼 끈 그대로 땅에 네모가 펼쳐집니다(빠다씨 지시, 2026-12-29 14:51: “윈도우 캡처처럼”, “지면에 딱 붙어서”). 비스듬한 화면에서는 대각선으로 끌면 가는 띠가 됐습니다. */ // 봇이 움직여도 고르던 땅이 밀리지 않게 화면을 그 자리에 둡니다.
    root.hidden=false;document.body.classList.add('land-picking');shape='box';setShape('box');setTool('draw');scene.wake(900);raf=requestAnimationFrame(loop)
  }
  function finish(){
    clearTimeout(hold);hold=null;pts.clear();if(!on)return
    on=false;cancelAnimationFrame(raf);root.hidden=true;for(const d of dots)d.hidden=true;c.classList.remove('box-aim');document.body.classList.remove('land-picking');scene.setPick(null);scene.mapAt=null
    if(was==='group')scene.groupView?.();else if(was&&was!=='top')scene.show(was);scene.wake(600)
  }
  async function apply(){
    if(sending||!picked()||drag||!refresh()||!on||cropError())return
    if(brushing()){
      const mask=brush.mask,session=brush
      sending=true;tell()
      try{
        const text=brushMessage(job,mask,chosen,data.world,data.dim)
        if(await submit(text,job==='farm'&&chosen.length>1,mask)!==false&&session===brush)finish()
      }finally{sending=false;tell()}
      return
    }
    if(shape==='round'&&reach(a,b)<1)return toast('원을 조금 더 크게 그려 주세요')
    const text=job!=='level'?plotDraft(shape,a,b,job==='existing',chosen):shape==='round'?roundDraft(a,reach(a,b)):draft(rect(a,b));go.disabled=true
    try{if(await submit(text,job==='farm'&&chosen.length>1)!==false)finish()}finally{tell()}
  }
  // 고르는 동안의 손짓. 한 손가락(왼쪽 단추)은 땅 고르기이고, 두 손가락과 오른쪽 단추, 휠은 화면을 움직입니다.
  c.addEventListener('pointerdown',e=>{
    if(!on){
      // 3D 화면에서 땅을 꾹 눌러도 바로 고르기가 시작됩니다.
      clearTimeout(hold);hold=null;if(!e.isPrimary||e.button!==0||e.ctrlKey||!enabled()||!source()||scene.grabbable?.(e.clientX,e.clientY))return // 미리 보기 집을 꾹 누르면 집을 옮깁니다(world.mjs grab).
      from=e;hold=setTimeout(()=>{hold=null;if(!enabled()||!refresh())return;const at=spot(from);if(!at)return;scene.cancelGesture();open();a=at;b=[...at];drag={id:from.pointerId};pts.set(from.pointerId,[from.clientX,from.clientY]);tell()},460);return
    }
    if(e.shiftKey||e.button!==0)return
    pts.set(e.pointerId,[e.clientX,e.clientY])
    if(pts.size===2&&drag){back();e.stopImmediatePropagation();return}
    if(pts.size>1){e.stopImmediatePropagation();return}
    if(begin(e)){e.stopImmediatePropagation();e.preventDefault();c.setPointerCapture(e.pointerId)}
    else pts.delete(e.pointerId) // 시점 돌리기에서는 화면이 스스로 처리합니다.
  },true)
  c.addEventListener('pointermove',e=>{
    if(hold&&from?.pointerId===e.pointerId&&Math.hypot(e.clientX-from.clientX,e.clientY-from.clientY)>(e.pointerType==='mouse'?6:12)){clearTimeout(hold);hold=null}
    const p=on&&pts.get(e.pointerId)
    if(!p){
      if(on&&brushing()&&tool==='draw'&&e.pointerType==='mouse'&&!e.buttons)hover=spot(e)
      return
    }
    e.stopImmediatePropagation();const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY
    if(pts.size===2){const o=[...pts.values()].find(q=>q!==p),x=p[0]-o[0],y=p[1]-o[1],d=Math.hypot(x,y);if(d>3)scene.zoom(Math.max(3,Math.hypot(x-dx,y-dy))/d);scene.pan(dx/2,dy/2);scene.wake(400);return}
    if(drag?.id===e.pointerId)follow(e)
  },true)
  c.addEventListener('pointerleave',()=>{hover=null})
  for(const type of ['pointerup','pointercancel','lostpointercapture'])c.addEventListener(type,e=>{
    clearTimeout(hold);hold=null;if(!on||!pts.delete(e.pointerId))return
    e.stopImmediatePropagation();if(drag?.id!==e.pointerId)return
    if(type==='pointercancel'||type==='lostpointercapture'&&drag.brush)return back()
    if(drag.brush){follow(e);brush.end();hover=e.pointerType==='mouse'?spot(e):null}
    drag=null;tell()
  },true)
  addEventListener('keydown',e=>{
    if(on&&brushing()&&!drag&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&e.target!==number){
      e.preventDefault();e.stopImmediatePropagation();brush.undo();tell()
    }
  },true)
  addEventListener('blur',()=>{hover=null;pts.clear();if(drag)back()})
  addEventListener('keydown',e=>{if(on&&e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();if(drag)back();else finish()}},true)
  return {reset,open,close:finish,get on(){return on}}
}
