// 마인크래프트 지도. 설정에서 켤 때만 나오고, 접었다 폈다 할 수 있습니다. 기본은 꺼짐입니다(빠다씨 지시, 2026-12-29 01:33).
// 봇과 플레이어, 몹의 자리를 위에서 본 땅 위에 보여 줍니다. 한 번 본 땅은 이 탭을 닫을 때까지 남습니다. 켜지 않으면 아무 계산도 하지 않습니다.
import {look} from './blocks.mjs?v=a3f703a1f5'
const SIDE=32,LIMIT=768,clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export class Atlas{
  constructor(){this.tiles=new Map()}
  tile(x,z,create=false){
    const a=x>>5,b=z>>5,key=a+','+b;let t=this.tiles.get(key)
    if(!t&&create){if(this.tiles.size>=LIMIT)this.tiles.delete(this.tiles.keys().next().value);this.tiles.set(key,t={x:a*SIDE,z:b*SIDE,color:new Uint32Array(SIDE*SIDE),y:new Int16Array(SIDE*SIDE)})}
    return t
  }
  // 받은 땅에서 맨 위 블록의 색과 높이만 적어 둡니다. 아직 안 온 칸은 전에 본 것을 지우지 않습니다.
  add(L,see=look){
    const {o,s:[W,H,D],p,v}=L,area=W*D,colors=p.map(n=>{const b=see(n);if(!b||!(b.solid||b.water||['fluid','half','low'].includes(b.shape)||/leaves/.test(n)))return 0;const [r,g,k]=b.top||b.c1||[144,144,144];return (0xff000000|k<<16|g<<8|r)>>>0})
    for(let z=0;z<D;z++)for(let x=0;x<W;x++){
      const i=x+z*W;let y=H-1;while(y>=0&&!colors[v[i+y*area]])y--;if(y<0)continue
      const a=x+o[0],b=z+o[2],t=this.tile(a,b,true),q=(a&31)+(b&31)*SIDE,c=colors[v[i+y*area]],h=y+o[1]+1
      if(t.color[q]!==c||t.y[q]!==h){t.color[q]=c;t.y[q]=h;t.image=null}
    }
  }
  // 북쪽 칸보다 높으면 밝게, 낮으면 어둡게 칠합니다. 마인크래프트 지도와 같은 방식입니다.
  image(t){
    if(t.image)return t.image
    const canvas=document.createElement('canvas');canvas.width=canvas.height=SIDE;const ctx=canvas.getContext('2d'),img=ctx.createImageData(SIDE,SIDE)
    for(let i=0;i<t.color.length;i++){const c=t.color[i];if(!c)continue;const prev=i>=SIDE&&t.color[i-SIDE]?t.y[i-SIDE]:t.y[i],light=t.y[i]>prev?1.12:t.y[i]<prev?.78:.96;for(let j=0;j<3;j++)img.data[i*4+j]=(c>>>j*8&255)*light;img.data[4*i+3]=255}
    ctx.putImageData(img,0,0);return t.image=canvas
  }
}
export const FOE=/^(?:.*zombie.*|drowned|husk|skeleton|stray|bogged|wither.*|creeper|.*spider|enderman|endermite|witch|slime|magma_cube|phantom|pillager|vindicator|evocation.*|vex|ravager|blaze|ghast|piglin_brute|hoglin|zoglin|shulker|silverfish|guardian|elder_guardian|warden|breeze|creaking)$/
// 표시의 갈래: 봇, 사람, 몬스터, 동물과 주민. 떨어진 물건과 화살은 표시하지 않습니다.
export const kindOf=p=>p.kind==='bot'?'bot':p.kind==='player'?'player':p.kind==='foe'||FOE.test(p.name||'')&&/^(mob|foe|animal|npc)/.test(p.kind||'')?'foe':/^(animal|npc|mob)/.test(p.kind||'')?'mob':null
const COLOR={bot:'#ffe45c',player:'#fff',foe:'#ff5b4d',mob:'#7dff8a'}
// 마지막으로 그린 프레임의 중심과 배율로 역산한다. 가장자리에 붙인 사람 표시는 실제 좌표를 쓴다.
export function mapTarget(frame,x,z){
  const {A,x0,z0,zoom,side,markers}=frame
  if(x<0||x>=side||z<0||z>=side)return null
  const mark=markers.findLast(p=>Math.hypot(x-p.x,z-p.z)<=6)
  if(mark)return mark.at.slice()
  const a=Math.floor(x0+(x-side/2)/zoom),b=Math.floor(z0+(z-side/2)/zoom)
  const t=A.tile(a,b),i=(a&31)+(b&31)*SIDE
  return t?.color[i]?[a,t.y[i],b]:null
}
export function installMinimap(scene,{host,anchor,floor,source,pick,road,canRoad,rank=()=>'',on=()=>true}){
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n},get=k=>{try{return localStorage.getItem(k)}catch{return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}
  let shown=get('pb.map')==='on',folded=get('pb.map.fold')==='on',zoom=clamp(Number(get('pb.map.zoom'))||2,1,6),room=null,timer=null,box=null,map,bar,fold,note,frame;const atlases=new Map(),owner=new WeakMap()
  const button=(text,label,fn)=>{const b=el('button','small',text);b.type='button';b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;return b}
  function build(){
    if(box)return;box=el('section','minimap');box.setAttribute('aria-label','지도');bar=el('header');fold=button('','지도 접기',()=>{folded=!folded;set('pb.map.fold',folded?'on':'off');paint()})
    const step=d=>()=>{zoom=clamp(zoom+d,1,6);set('pb.map.zoom',zoom);paint()},out=button('−','지도 멀리 보기',step(-1)),near=button('+','지도 가까이 보기',step(1));bar.append(fold,out,near)
    if(road){const draw=button('길','길 그리기 · 지형 설계',road);draw.className='small road';bar.append(draw)}
    map=el('canvas');map.setAttribute('role','img');map.setAttribute('aria-label','북쪽이 위인 주변 지도');note=el('p');for(const [k,t] of [['bot','봇'],['player','사람'],['foe','몬스터'],['mob','동물']]){const s=el('span','',t);s.style.setProperty('--c',COLOR[k]);note.append(s)}
    if(pick){
      map.title='땅이나 사람 표시를 두 번 누르면 그곳으로 이동합니다'
      map.style.touchAction='manipulation';map.style.cursor='crosshair'
      map.addEventListener('click',e=>{
        if(!frame||folded||!shown||!on()||source().key!==frame.key)return
        const r=map.getBoundingClientRect()
        if(!r.width||!r.height)return
        const at=mapTarget(frame,(e.clientX-r.left)*frame.side/r.width,(e.clientY-r.top)*frame.side/r.height)
        pick(at,e.clientX,e.clientY,frame.key)
      })
    }
    box.append(bar,map,note);host.append(box)
  }
  // 놓을 자리와 크기. 화면을 재는 일은 1초에 한 번만 합니다.
  function place(){
    const now=performance.now();if(room&&now-room.at<1000&&room.folded===folded&&room.w===innerWidth)return room.limit
    let head=anchor.getBoundingClientRect().bottom;const wide=folded?90:Math.min(innerWidth*.34,216)+20,bots=document.querySelector('#top .bots')?.getBoundingClientRect();if(bots?.width&&bots.right>innerWidth-wide-12)head=Math.max(head,bots.bottom) // 봇 고르는 단추를 가리지 않습니다.
    const low=floor.getBoundingClientRect(),limit=(low.width&&low.top>head+80&&low.right>innerWidth-260?low.top:innerHeight*.6)-head;box.style.top=Math.round(head-host.getBoundingClientRect().top+8)+'px';room={at:now,folded,w:innerWidth,limit};return limit
  }
  function paint(){
    if(!shown)return;build();if(road)bar.querySelector('.road').hidden=!canRoad();fold.textContent=folded?'지도 펴기':'지도 접기';fold.setAttribute('aria-expanded',String(!folded));fold.setAttribute('aria-label',fold.textContent);box.classList.toggle('folded',folded)
    frame=null;if(document.hidden||!on())return;const limit=place();if(folded)return
    const side=Math.round(clamp(Math.min(innerWidth*.34,limit-104),72,216)),dpr=Math.min(2,devicePixelRatio||1);if(map.width!==Math.round(side*dpr)){map.width=map.height=Math.round(side*dpr);map.style.width=map.style.height=side+'px'}
    const s=source(),c=map.getContext('2d'),me=scene.spot||scene.focus;c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#1c2430';c.fillRect(0,0,side,side);if(!me)return
    const A=atlases.get(s.key)||atlases.set(s.key,new Atlas()).get(s.key);if(atlases.size>4)atlases.delete(atlases.keys().next().value)
    for(const L of s.lands)if(L&&!owner.has(L)){owner.set(L,s.key);A.add(L)}
    const x0=me[0],z0=me[2],X=x=>(x-x0)*zoom+side/2,Z=z=>(z-z0)*zoom+side/2;c.imageSmoothingEnabled=false
    for(const t of A.tiles.values()){const a=X(t.x),b=Z(t.z),w=SIDE*zoom;if(a>side||b>side||a+w<0||b+w<0)continue;c.drawImage(A.image(t),a,b,w,w)}
    frame={A,x0,z0,side,zoom,key:s.key,markers:[]}
    const list=[...scene.people.entries()].filter(([,p])=>!p.gone&&p.at).map(([k,p])=>({k,p,kind:kindOf(p)==='player'&&/호$/.test(rank(k,p))?'bot':kindOf(p)})).filter(v=>v.kind),order=['mob','foe','player','bot'];list.sort((a,b)=>order.indexOf(a.kind)-order.indexOf(b.kind)||(a.k==='me')-(b.k==='me'))
    c.font='11px sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000'
    for(const {k,p,kind} of list){
      let x=X(p.at[0]),z=Z(p.at[2]);const far=x<5||z<5||x>side-5||z>side-5;if(far&&(kind==='foe'||kind==='mob'))continue;x=clamp(x,6,side-6);z=clamp(z,6,side-6);c.fillStyle=COLOR[kind]
      if(kind==='foe'||kind==='mob'){c.fillRect(x-3,z-3,6,6);c.lineWidth=1;c.strokeRect(x-3,z-3,6,6);c.lineWidth=3;continue}
      if(k!=='me')frame.markers.push({x,z,at:p.at.slice(0,3).map(Math.floor)})
      const w=p.head??p.yaw??0,f=[-Math.sin(w),-Math.cos(w)],r=[-f[1],f[0]];c.beginPath();c.moveTo(x+f[0]*7,z+f[1]*7);c.lineTo(x-f[0]*5+r[0]*5,z-f[1]*5+r[1]*5);c.lineTo(x-f[0]*2,z-f[1]*2);c.lineTo(x-f[0]*5-r[0]*5,z-f[1]*5-r[1]*5);c.closePath();c.lineWidth=2;c.stroke();c.fill();c.lineWidth=3
      const name=rank(k,p)||p.label||p.name||'';if(name){const half=c.measureText(name).width/2+3,tx=clamp(x,half,side-half),ty=z>24?z-10:z+18;c.strokeText(name,tx,ty);c.fillText(name,tx,ty)}
    }
  }
  function run(){clearInterval(timer);timer=null;if(shown){build();box.hidden=false;paint();timer=setInterval(paint,500)}else if(box)box.hidden=true}
  run()
  return {get on(){return shown},toggle(){shown=!shown;if(shown){folded=false;set('pb.map.fold','off')}set('pb.map',shown?'on':'off');run();return shown},paint}
}
