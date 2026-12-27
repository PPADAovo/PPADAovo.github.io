// 조작실과 빠다봇 사이의 암호화 연결. 브라우저와 Node.js가 같은 파일을 씁니다.
// 중계 서버(공개 MQTT)는 믿지 않습니다. 내용은 연결 키를 아는 양쪽만 읽고 만들 수 있습니다(AES-256-GCM).
export const RELAYS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt']
const ABC='0123456789ABCDEFGHJKMNPQRSTVWXYZ'
const enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true})
const rand=n=>crypto.getRandomValues(new Uint8Array(n))
export const hex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('')
const id=()=>hex(rand(16))
// AbortSignal.timeout이 없는 오래된 휴대폰 브라우저에서도 됩니다.
export function limit(ms){const c=new AbortController();setTimeout(()=>c.abort(),ms);return c.signal}

// 연결 키. 무작위 120비트와 오타 확인용 글자 하나, 모두 25자입니다.
const check=s=>ABC[[...s].reduce((a,c,i)=>(a+ABC.indexOf(c)*(i*2+1))%32,7)]
export function makeKey(){
  const s=Array.from(rand(24),b=>ABC[b&31]).join('')
  return (s+check(s)).match(/.{5}/g).join('-')
}
export function readKey(text){
  const s=String(text??'').toUpperCase().replace(/[\s-]/g,'').replace(/O/g,'0').replace(/[IL]/g,'1')
  return s.length===25&&[...s].every(c=>ABC.includes(c))&&check(s.slice(0,24))===s[24]?s:null
}
export async function derive(text){
  const key=readKey(text)
  if(!key)throw Error('연결 키가 올바르지 않습니다')
  const base=await crypto.subtle.importKey('raw',enc.encode(key),'HKDF',false,['deriveBits','deriveKey'])
  const how=info=>({name:'HKDF',hash:'SHA-256',salt:enc.encode('ppadabot-remote-v1'),info:enc.encode(info)})
  const aes=info=>crypto.subtle.deriveKey(how(info),base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
  const [up,down,room]=await Promise.all([aes('up'),aes('down'),crypto.subtle.deriveBits(how('room'),base,128)])
  const topic='ppadabot/'+hex(new Uint8Array(room))
  return {up:{key:up,topic:topic+'/u'},down:{key:down,topic:topic+'/d'}}
}
export async function seal(way,value){
  const iv=rand(12),body=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(way.topic)},way.key,enc.encode(JSON.stringify(value))))
  const out=new Uint8Array(12+body.length);out.set(iv);out.set(body,12)
  return out
}
export async function open(way,bytes){
  if(bytes.length<29)return null
  try{
    const v=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),additionalData:enc.encode(way.topic)},way.key,bytes.slice(12))))
    return v&&typeof v==='object'?v:null
  }catch{return null}
}

// 필요한 기능만 담은 MQTT 3.1.1 클라이언트(QoS 0)
const str=s=>{const b=enc.encode(s);return [b.length>>8,b.length&255,...b]}
function frame(head,...parts){
  const size=parts.reduce((a,p)=>a+p.length,0),len=[]
  let n=size
  do{let b=n%128;n=Math.floor(n/128);if(n)b|=128;len.push(b)}while(n)
  const out=new Uint8Array(1+len.length+size);out[0]=head;out.set(len,1)
  let at=1+len.length
  for(const p of parts){out.set(p,at);at+=p.length}
  return out
}
export class Pipe{
  constructor(url,topic,{onopen=()=>{},onmessage=()=>{},onclose=()=>{},max=400000}={}){
    Object.assign(this,{url,ready:false,max});let buf=new Uint8Array(0),closed=false
    const ws=this.ws=new WebSocket(url,'mqtt')
    ws.binaryType='arraybuffer'
    const end=()=>{if(closed)return;closed=true;this.ready=false;clearInterval(this.beat);clearTimeout(this.wait);try{ws.close()}catch{};onclose()}
    this.close=end
    this.wait=setTimeout(end,12000)
    ws.onopen=()=>ws.send(frame(0x10,str('MQTT'),[4,2,0,45],str('pb'+hex(rand(9)))))
    ws.onerror=ws.onclose=end
    ws.onmessage=e=>{
      if(closed||typeof e.data==='string')return
      this.heard=Date.now()
      const more=new Uint8Array(e.data),all=new Uint8Array(buf.length+more.length)
      all.set(buf);all.set(more,buf.length);buf=all
      if(buf.length>max+1000)return end()
      for(;;){
        let n=0,i=1,m=1,b
        do{if(i>=buf.length)return;b=buf[i++];n+=(b&127)*m;m*=128}while(b&128&&i<5)
        if(buf.length<i+n)return
        const type=buf[0]>>4,flags=buf[0]&15,p=buf.slice(i,i+n)
        buf=buf.slice(i+n)
        if(type===2){if(p[1]!==0)return end();ws.send(frame(0x82,[0,1],str(topic),[0]))}
        else if(type===9){
          if(p[2]===128)return end()
          clearTimeout(this.wait);this.ready=true;this.heard=Date.now()
          this.beat=setInterval(()=>{if(Date.now()-this.heard>70000)end();else ws.send(new Uint8Array([0xc0,0]))},25000)
          onopen()
        }else if(type===3){
          const t=(p[0]<<8)|p[1]
          onmessage(p.slice(2+t+(flags&6?2:0)))
        }
      }
    }
  }
  send(topic,bytes){
    if(!this.ready||this.ws.readyState!==1||bytes.length>this.max)return false
    this.ws.send(frame(0x30,str(topic),bytes));return true
  }
}

// 로컬 조작실 인증은 같은 브라우저의 같은 출처에서만 이어집니다.
const panelChannel='ppadabot.local-panel'
const panelKey=/^[0-9a-f]{48}$/
function panelRecord(mode,operation){
  return new Promise((resolve,reject)=>{
    const opening=indexedDB.open(panelChannel,1)
    opening.onupgradeneeded=()=>opening.result.createObjectStore('session')
    opening.onerror=()=>reject(opening.error)
    opening.onsuccess=()=>{
      const db=opening.result
      try{
        const transaction=db.transaction('session',mode)
        const request=operation(transaction.objectStore('session'))
        transaction.oncomplete=()=>{db.close();resolve(request.result)}
        transaction.onabort=()=>{db.close();reject(transaction.error)}
      }catch(e){db.close();reject(e)}
    }
  })
}
export async function rememberPanelKey(value,write=record=>panelRecord('readwrite',store=>store.put(record,'current'))){
  if(!panelKey.test(value))return
  const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
  const iv=rand(12)
  const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(value))
  await write({key,iv,data})
}
export async function recallPanelKey(read=()=>panelRecord('readonly',store=>store.get('current'))){
  const record=await read()
  if(!record)return null
  const {key,iv,data}=record
  const value=dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv},key,data))
  return panelKey.test(value)?value:null
}
export async function recoverPanelKey({session=null,read=recallPanelKey,ask,check=async key=>{
  const response=await fetch('/state',{headers:{'X-Miner':key},signal:limit(4000)})
  return response.ok
}}={}){
  const valid=async key=>{
    try{return typeof key==='string'&&panelKey.test(key)&&await check(key)}catch{return false}
  }
  if(await valid(session))return session
  try{
    const key=await read()
    if(await valid(key))return key
  }catch{}
  try{
    if(!ask)return await requestPanelKey(600,valid)
    const key=await ask()
    return await valid(key)?key:null
  }catch{return null}
}
export function sharePanelKey(key){
  if(typeof BroadcastChannel==='undefined'||!panelKey.test(key))return ()=>{}
  let channel
  try{channel=new BroadcastChannel(panelChannel)}catch{return ()=>{}}
  channel.onmessage=({data})=>{if(data==='request')channel.postMessage(key)}
  return ()=>channel.close()
}
export function requestPanelKey(wait=600,check=()=>true){
  if(typeof BroadcastChannel==='undefined')return Promise.resolve(null)
  return new Promise(resolve=>{
    const channel=new BroadcastChannel(panelChannel),checks=new Map()
    let finished=false
    const finish=key=>{
      if(finished)return
      finished=true
      clearTimeout(timer);channel.close();resolve(key)
    }
    const timer=setTimeout(async()=>{
      channel.onmessage=null
      await Promise.all(checks.values())
      finish(null)
    },wait)
    channel.onmessage=({data})=>{
      if(typeof data!=='string'||!panelKey.test(data)||checks.has(data))return
      checks.set(data,Promise.resolve().then(()=>check(data)).then(ok=>{if(ok)finish(data)},()=>{}))
    }
    channel.postMessage('request')
  })
}

// 브라우저 쪽. 봇이 내 무작위 값(nonce)에 답해야만 연결된 것으로 봅니다.
export class Viewer{
  constructor(keys,{relays=RELAYS,onstatus=()=>{},onstate=()=>{},onlive=()=>{},onworld=()=>{},ondeath=()=>{},onlook=()=>{}}={}){
    Object.assign(this,{keys,relays,onstatus,onstate,onlive,onworld,ondeath,onlook,have:{s:-1,w:-1,l:[]},turn:0,sid:id(),seq:0,waiting:new Map(),live:false,stopped:false})
    this.dial()
    this.timer=setInterval(()=>this.pulse(),2500)
  }
  dial(){
    if(this.stopped)return
    this.boot=null;this.nonce=null;this.live=false
    this.display(this.onstatus,false,'빠다봇을 찾는 중')
    const started=Date.now()
    const pipe=this.pipe=new Pipe(this.relays[this.turn%this.relays.length],this.keys.down.topic,{
      onopen:()=>{this.opened=Date.now();this.greet()},
      onmessage:b=>{this.queue=(this.queue||Promise.resolve()).then(()=>this.receive(b,pipe)).catch(()=>{})},
      onclose:()=>{
        if(this.pipe!==pipe||this.stopped)return
        this.live=false;this.turn++
        this.display(this.onstatus,false,'연결이 끊겨 다시 연결하는 중')
        this.redial=setTimeout(()=>this.dial(),Math.max(1500,4000-(Date.now()-started)))
      }})
  }
  async display(fn,...args){
    try{await fn.apply(this,args);return true}catch{return false}
  }
  async tell(value){const pipe=this.pipe;return pipe.send(this.keys.up.topic,await seal(this.keys.up,value))}
  // 무엇까지 받았는지 함께 알려 주면 중간에 빠진 내용만 다시 옵니다.
  watch(){return this.tell({t:'watch',sid:this.sid,boot:this.boot,bt:this.bt,have:this.have})}
  greet(){this.nonce=id();this.greeted=Date.now();return this.tell({t:'hi',sid:this.sid,nonce:this.nonce})}
  pulse(){
    if(globalThis.document?.hidden){this.slept=true;return} // 화면을 보지 않을 때는 봇도 보내지 않아 휴대폰이 쉽니다.
    if(!this.pipe?.ready)return
    // 가려졌다가 다시 보면 끊긴 것으로 치지 않고 5초쯤 기다리며 새로 인사합니다. 오래 가려져 있었으면 예전 시각으로는 봇이 받아 주지 않습니다.
    if(this.slept){this.slept=false;this.opened=Date.now();if(this.live&&Date.now()-this.heard>4000){this.heard=Date.now()-4000;this.greet();return}}
    if(this.live&&Date.now()-this.heard>9000){this.live=false;this.opened=Date.now();this.display(this.onstatus,false,'빠다봇의 응답이 없습니다')}
    if(this.live)this.watch()
    else if(Date.now()-this.opened>10000)this.pipe.close() // 다른 중계 서버에서 찾아 봅니다.
    else if(Date.now()-this.greeted>2400)this.greet()
  }
  async receive(bytes,pipe){
    const m=await open(this.keys.down,bytes)
    if(!m||pipe!==this.pipe||this.stopped)return
    if(m.t==='hi'){
      if(!this.nonce||m.nonce!==this.nonce)return
      this.nonce=null;this.boot=m.boot;this.n=m.n;this.bt=m.bt;this.heard=Date.now();this.live=true
      this.have={s:-1,w:-1,l:this.have.l}
      this.display(this.onstatus,true,'연결됨')
      await this.watch()
      return
    }
    if(!this.boot||m.boot!==this.boot||!(m.n>this.n))return
    this.n=m.n;this.bt=m.bt;this.heard=Date.now()
    if(m.t==='state'){
      if(m.s&&await this.display(this.onstate,m.s))this.have.s=m.sv
      if(m.world&&await this.display(this.onworld,m.world))this.have.w=m.wv
      if(m.look?.id&&await this.display(this.onlook,m.look)&&!this.have.l.includes(m.look.id)){this.have.l=[...this.have.l,m.look.id].slice(-60);this.watch()}
      if(m.live)await this.display(this.onlive,m.live,m.bt)
    }
    else if(m.t==='death')await this.display(this.ondeath,m.death)
    else if(m.t==='ack'&&m.sid===this.sid){const w=this.waiting.get(m.seq);if(w){this.waiting.delete(m.seq);clearTimeout(w.timer);m.ok?w.yes(m.page):w.no(Error(m.why||'거절됨'))}}
  }
  ask(value){
    if(!this.live)return Promise.reject(Error('빠다봇과 연결되지 않았습니다'))
    const seq=++this.seq
    return new Promise((yes,no)=>{
      // 같은 명령이 두 번 실행되지 않도록 자동으로 다시 보내지 않습니다.
      const timer=setTimeout(()=>{this.waiting.delete(seq);no(Error('전달 여부를 확인하지 못했습니다. 상태를 보고 다시 보내 주세요'))},7000)
      this.waiting.set(seq,{yes,no,timer})
      this.tell({...value,sid:this.sid,boot:this.boot,bt:this.bt,seq})
    })
  }
  command(text){return this.ask({t:'cmd',text})}
  answer(step,value){return this.ask({t:'answer',step,value})}
  archive(before){return this.ask({t:'archive',before})}
  death(){return this.ask({t:'death'})}
  stop(){
    this.stopped=true;clearInterval(this.timer);clearTimeout(this.redial);this.pipe?.close()
    for(const w of this.waiting.values()){clearTimeout(w.timer);w.no(Error('연결을 닫았습니다'))}
    this.waiting.clear()
  }
}
