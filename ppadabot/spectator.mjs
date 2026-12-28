import {Pipe,RELAYS,hex} from './link.mjs?v=9284e76a45fd'
import {visitorAction} from './commands.mjs?v=6cfaa6a9ba58'
import {markOf} from './doors.mjs?v=b2d445055b93'
import {verifyKey,boxKey,topic} from './watch-keys.mjs?v=7c4ba459f9ea'
// 관람실의 연결. 조작실과 같은 화면을 그리지만 로그인하지 않은 사람은 인사, 둘러보기, 말 걸기만 됩니다.
const enc=new TextEncoder(),dec=new TextDecoder(),bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),b64=x=>btoa(String.fromCharCode(...new Uint8Array(x)))
const get=(name,fallback)=>{try{return JSON.parse(localStorage.getItem('pb.watch.'+name))??fallback}catch{return fallback}}
const put=(name,value)=>{try{localStorage.setItem('pb.watch.'+name,JSON.stringify(value))}catch{}}
export const LOCKED='명령하려면 먼저 구글로 로그인해 주세요. 로그인하지 않아도 인사, 둘러보기, 말 걸기는 돼요'
// 게임 채팅에 치는 연결 번호의 앞말. 점은 1호, >는 2호, !는 3호입니다(crew.js).
export const linkWord=bot=>bot.id<4?markOf(bot.id)+'연결 ':'.'+bot.name+' 연결 '
export class Spectator{
  constructor(sink,unpack,bot={id:1,name:'1호'}){
    // 봇마다 방송 자리가 다릅니다. 1호는 봇이 하나이던 때와 같은 자리입니다.
    Object.assign(this,{bot,topic:bot.id>1?topic+bot.id+'/':topic,sink,unpack,pipes:new Set(),pending:new Map(),boot:'',last:0,seen:0,at:0,version:null,room:null,view:null,skin:null,mine:get(bot.id>1?'talk.'+bot.id:'talk',[])})
    this.ready=(async()=>{
      this.verifier=await crypto.subtle.importKey('spki',bytes(verifyKey),{name:'ECDSA',namedCurve:'P-256'},false,['verify'])
      this.box=await crypto.subtle.importKey('spki',bytes(boxKey),{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt'])
      for(const url of RELAYS)this.dial(url)
    })()
    // 가려진 동안에는 봇도 방송을 쉽니다. 그것을 봇이 쉬는 것으로 잘못 알리지 않고, 다시 볼 때 8초까지 기다려 봅니다.
    this.beat=setInterval(()=>{if(document.hidden)return;this.send({type:'watch'});if(this.seen&&Date.now()-Math.max(this.seen,this.woke||0)>(this.woke>this.seen?8000:9000)){this.seen=0;sink.status(false)}},5000)
    this.first=setTimeout(()=>{if(!this.live)sink.status(false)},4000)
    this.wake=()=>{if(!document.hidden){this.woke=Date.now();this.send({type:'watch'})}};document.addEventListener('visibilitychange',this.wake)
  }
  dial(url){if(this.done)return;const p=new Pipe(url,this.topic+'out',{onopen:()=>this.send({type:'watch'}),onmessage:b=>this.receive(b).catch(()=>{}),onclose:()=>{this.pipes.delete(p);if(!this.done)setTimeout(()=>this.dial(url),5000)}});this.pipes.add(p)}
  stop(){this.done=true;clearInterval(this.beat);clearTimeout(this.first);document.removeEventListener('visibilitychange',this.wake);for(const p of [...this.pipes])p.close?.()}
  send(m){const data=enc.encode(JSON.stringify(m));let ok=false;for(const p of this.pipes)if(p.send(this.topic+'in',data))ok=true;return ok}
  get live(){return !!this.seen&&Date.now()-this.seen<9000}
  // 내가 관람실에서 나눈 말은 이 브라우저에만 둡니다.
  keep(name,message){this.mine.push({id:'mine-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),time:new Date().toISOString(),name,message,channel:'관람실'});this.mine=this.mine.slice(-30);put(this.bot.id>1?'talk.'+this.bot.id:'talk',this.mine);this.show()}
  show(){
    if(!this.room)return
    const chat=this.room.chat||{session:'watch',rows:[],more:false},rows=[...chat.rows,...this.mine].sort((a,b)=>a.time.localeCompare(b.time))
    this.sink.state({...this.room,skin:this.skin,chat:{...chat,rows}})
  }
  async receive(data){
    const envelope=JSON.parse(dec.decode(data))
    if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},this.verifier,bytes(envelope.sig),enc.encode(envelope.text)))return
    const m=JSON.parse(envelope.text);if(Math.abs(Date.now()-m.time)>30000||(m.bot||1)!==this.bot.id)return // 다른 봇의 방송을 옮겨 온 것은 받지 않습니다.
    if(m.id)return this.answer(m)
    if(m.time<=this.last)return;this.last=m.time
    if(m.offline||!m.state){if(m.offline){this.seen=0;this.sink.status(false)}return}
    const fresh=!this.live;this.boot=m.boot;this.seen=Date.now();this.view=m.state
    const {room,live,action,feed,look}=m.state;if(look?.id&&look.id!==this.face){this.face=look.id;this.sink.look?.(look)}
    const skin=room?.skin||m.world?.skin;if(skin&&skin.png!==this.skin?.png){this.skin=skin;if(!room&&this.room)this.show()}
    // 봇이 예전 판이면 방 정보가 없습니다. 그때는 받은 것만으로 채웁니다.
    if(room)this.room=room;else if(!this.room||this.room.old)this.room={old:true,connected:true,phase:'live',power:'on',name:'빠다봇',state:action,players:[],bag:{},inventory:null,history:[],events:(feed||[]).map(e=>({time:new Date(e.at).toISOString(),text:e.text})),chat:{session:'watch',rows:[],more:false}}
    if(room||fresh||this.room.old)this.show()
    if(m.world?.p&&this.version!==m.world.v){this.version=m.world.v;const land=await this.unpack(m.world);this.sink.land(land)}
    const now=performance.now();this.sink.live({...live,act:live.act||action},Math.min(1200,now-this.at),m.time);this.at=now
  }
  async answer(m){
    const p=this.pending.get(m.id);if(!p)return;this.pending.delete(m.id);clearTimeout(p.timer)
    if(m.status==='answer'&&p.key){const text=dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(m.iv)},p.key,bytes(m.data)));this.keep('빠다봇',text);this.sink.speak?.(text)}
    else this.sink.note?.(m.status==='accepted'?'빠다봇이 알아들었어요':p.key?'지금은 답하기 어려워요. 잠시 뒤 다시 물어봐 주세요':'지금은 일하는 중이라 못 해요. 조금 뒤에 다시 해 주세요')
  }
  submit(type,data,key){
    const id=hex(crypto.getRandomValues(new Uint8Array(16)));if(!this.send({id,type,data,boot:this.boot,time:Date.now()}))throw Error('관람실이 연결되면 다시 보내 주세요')
    this.pending.set(id,{key,timer:setTimeout(()=>{if(this.pending.delete(id))this.sink.note?.('응답이 늦어요. 잠시 뒤 다시 해 주세요')},key?23000:8500)})
  }
  // 조작실의 버튼과 입력이 모두 이 함수로 옵니다. 허락된 말이 아니면 보내지 않습니다.
  async command(text,typed=false,line=null){
    text=text.trim().slice(0,60)
    // 로그인한 사람의 명령은 관전자 통로로 따로 보냅니다(google.mjs의 GuestLine).
    if((!typed||/^[.>＞]/.test(text))&&!['wave','look','status'].includes(visitorAction(text))){
      if(!line)throw Object.assign(Error(LOCKED),{login:true})
      if(!line.me?.name)throw Object.assign(Error('게임 채팅에 “'+linkWord(this.bot)+(line.me?.code||'번호')+'”을 쳐야 명령할 수 있어요'),{login:true})
      const say=text.replace(/^[\s.>＞]+/,'');this.keep(line.me.name,'.'+say);const r=await line.ask({do:'cmd',text:say});this.keep('빠다봇',r.say);this.sink.note?.(r.say);return true
    }
    if(!this.live)throw Error('빠다봇이 쉬는 중이에요')
    const kind=visitorAction(text)
    if(kind==='wave'||kind==='look'){this.submit(kind);this.keep('나',text);return true}
    if(kind==='status'){const l=this.view.live;this.keep('나',text);this.keep('빠다봇',(this.view.action||'쉬는 중')+' · 체력 '+l.hp+'/20 · 허기 '+l.food+'/20');return true}
    if(kind==='help'||kind==='restricted')throw Error(LOCKED)
    if(kind==='prefix'&&/^[.>＞]/.test(text))throw Error(LOCKED)
    if(!this.view.gpt)throw Error('지금은 말 걸기가 쉬는 중이에요. “'+markOf(this.bot.id)+'인사해 줘”나 “'+markOf(this.bot.id)+'주변 둘러봐”는 돼요')
    if([...this.pending.values()].some(p=>p.key))throw Error('앞선 말의 답을 기다리고 있어요')
    if(/https?:|[<>@/\\]|\d{5}|비번|비밀|토큰|주소|전화|좌표/.test(text))throw Error('개인 정보나 좌표 없이 말해 주세요')
    const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},true,['decrypt']),payload=enc.encode(JSON.stringify({key:b64(await crypto.subtle.exportKey('raw',key)),text}))
    if(payload.length>314)throw Error('말이 너무 길어요. 조금 줄여 주세요')
    this.submit('chat',b64(await crypto.subtle.encrypt({name:'RSA-OAEP'},this.box,payload)),key);this.keep('나',text);return true
  }
}
