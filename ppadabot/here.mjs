import {Pipe,RELAYS,hex} from './link.mjs?v=9284e76a45fd'
// 지금 이 화면을 보고 있는 사람 수. 화면마다 새로 만든 번호와 조작/관전 여부만 8초마다 알립니다. 이름, 주소, 좌표는 보내지 않습니다.
const topic='ppadaovo/here/3f9c7ad1e2b84c60',BEAT=8000,GONE=21000
export class Here{
  constructor(kind,onchange,{relays=RELAYS}={}){
    Object.assign(this,{kind,onchange,id:hex(crypto.getRandomValues(new Uint8Array(8))),seen:new Map(),pipes:new Set(),last:''})
    for(const url of relays)this.dial(url)
    this.timer=setInterval(()=>this.beat(),BEAT)
    document.addEventListener('visibilitychange',()=>{this.beat();this.count()});addEventListener('pagehide',()=>this.send('bye'));this.count()
  }
  dial(url){const p=new Pipe(url,topic,{max:2000,onopen:()=>this.beat(),onmessage:b=>this.hear(b),onclose:()=>{this.pipes.delete(p);setTimeout(()=>this.dial(url),9000)}});this.pipes.add(p)}
  send(kind){const data=new TextEncoder().encode(JSON.stringify({id:this.id,kind}));for(const p of this.pipes)p.send(topic,data)}
  beat(){this.send(document.hidden?'bye':this.kind());this.count()}
  hear(b){
    let m;try{m=JSON.parse(new TextDecoder().decode(b))}catch{return}
    if(!/^[0-9a-f]{16}$/.test(m?.id)||m.id===this.id)return
    if(m.kind==='bye')this.seen.delete(m.id)
    else if(m.kind==='watch'||m.kind==='control'){if(!this.seen.has(m.id)){if(this.seen.size>=500)return;this.greet()}this.seen.set(m.id,{kind:m.kind,at:Date.now()})}
    this.count()
  }
  // 새로 온 사람이 나를 바로 세게 한 번 더 알립니다.
  greet(){if(this.soon)return;this.soon=setTimeout(()=>{this.soon=null;if(!document.hidden)this.send(this.kind())},300+Math.random()*1200)}
  count(){
    const now=Date.now(),n={control:0,watch:0};for(const [id,v] of this.seen)if(now-v.at>GONE)this.seen.delete(id);else n[v.kind]++
    if(!document.hidden)n[this.kind()]++
    const tag=n.control+','+n.watch;if(tag!==this.last){this.last=tag;this.onchange(n)}
  }
}
