// 브라우저 메모리 안에서만 보관한다. 상태, 채팅, 초대, 계정 정보는 받지 않는다.
export class Tape{
  constructor({ms=90000,limit=32*1024*1024}={}){this.ms=ms;this.limit=limit;this.reset()}
  reset(){this.shared=new WeakMap();this.frames=[];this.bytes=0;this.land=null;this.scope=null;this.fresh=false}
  terrain(l){
    // 수신한 지형은 바뀌지 않는다. 동일 지형을 가리키는 연속 프레임은 한 벌만 센다.
    this.fresh=true
    this.land={data:l,bytes:(l.v.byteLength??l.v.length*8)+JSON.stringify(l.p).length*2+256,count:0}
  }
  push(scope,l,time){
    if(this.scope!==null&&this.scope!==scope){const next=this.fresh?this.land:null;this.reset();this.land=next}
    this.scope=scope;this.fresh=false
    if(!this.land||!l.me)return
    const {me,e,dim,day,dig,path}=l
    const value=structuredClone({me,e,dim,day,dig,path})
    const refs=[]
    const retain=obj=>{
      if(!obj)return
      let ref=this.shared.get(obj)
      if(!ref){ref={count:0,bytes:obj.v?obj.v.byteLength+JSON.stringify(obj.p).length*2+256:JSON.stringify(obj).length*2};this.shared.set(obj,ref)}
      if(!ref.count++)this.bytes+=ref.bytes
      refs.push(ref)
    }
    const team=l.team
    if(team){retain(team.wide);for(const p of [...team.peers,...(team.apart||[])]){retain(p.land);retain(p.wide)}}
    const frame={time,value,land:this.land,team,refs,bytes:JSON.stringify(value).length*2+256}
    if(!this.land.count++)this.bytes+=this.land.bytes
    this.frames.push(frame);this.bytes+=frame.bytes
    while(this.frames.length&&(time-this.frames[0].time>this.ms||this.bytes>this.limit||this.frames.length>360)){
      const f=this.frames.shift();this.bytes-=f.bytes
      for(const r of f.refs)if(!--r.count)this.bytes-=r.bytes
      if(!--f.land.count)this.bytes-=f.land.bytes
    }
  }
}
export function recorder({h,btn,scene,onReturn,toast}){
  const tape=new Tape()
  let active=false,timer=null,index=0,frames=[]
  const seek=h('input',{type:'range',min:0,max:0,step:1,value:0,'aria-label':'녹화 시점',on:{input:e=>{pause();show(+e.target.value)}}})
  const time=h('output',{}),play=btn('재생',()=>timer?pause():resume(),'small')
  const bar=h('div',{id:'replay-bar',hidden:true},h('b',{},'리플레이'),play,seek,time,btn('실시간',()=>leave(true),'small go'))
  document.body.append(bar)
  const clear=()=>{scene.people.clear();for(const l of scene.labels.values())l.remove();scene.labels.clear();scene.focus=null}
  function show(i){
    if(i<index){scene.memoryScope(null);scene.others([]);scene.noWide()}
    scene.memoryScope('rewind')
    const f=frames[index=i];seek.value=i
    time.textContent=((f.time-frames.at(-1).time)/1000).toFixed(1)+'초'
    clear()
    if(scene.land!==f.land.data)scene.setLand(f.land.data)
    scene.others(f.team?.peers||[]);scene.pickBot=null;scene.separate(f.team?.apart||[])
    const wide=f.team?.wide
    if(!wide)scene.noWide()
    else if(scene.wideRequest!==wide.id)scene.spread(wide)
    scene.setLive(f.value,0,Date.now())
  }
  function pause(){clearTimeout(timer);timer=null;play.textContent='재생'}
  function resume(){
    if(index===frames.length-1)show(0)
    const next=()=>{if(index>=frames.length-1)return pause()
      timer=setTimeout(()=>{show(index+1);next()},Math.max(16,frames[index+1].time-frames[index].time))}
    play.textContent='일시정지';next()
  }
  function leave(restore){
    pause();frames=[]
    if(!active)return
    active=false;bar.hidden=true;document.body.classList.remove('rewinding')
    clear()
    scene.memoryScope(null);scene.noWide();scene.others([])
    if(restore)onReturn(tape.land?.data)
  }
  return {
    get active(){return active},
    start(){
      if(active)return
      if(!scene||tape.frames.length<2)return toast('지형과 움직임이 들어온 뒤 다시 시도해 주세요')
      frames=tape.frames.slice();active=true;bar.hidden=false;document.body.classList.add('rewinding')
      scene.others([]);scene.noWide();scene.setCrates([]);scene.scanUntil=0
      seek.max=frames.length-1;show(frames.length-1);seek.focus()
    },
    land(l){tape.terrain(l);if(!active)scene?.setLand(l)},
    record(scope,l){if(tape.scope!==null&&tape.scope!==scope)leave(false);tape.push(scope,l,performance.now())},
    reset(){leave(false);tape.reset()}
  }
}
