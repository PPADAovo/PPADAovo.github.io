// 주소의 # 뒤에 있는 방 열쇠는 브라우저에서만 사용한다. 중계에는 암호화된 요청과 응답만 보낸다.
import {RELAYS,Pipe,hex} from './link.mjs'
export const BASE='ppadabot-replay/v2'
export const matchRoom=s=>/^#(?:room|control)=([a-f0-9]{24})\.([a-f0-9]{64})(?:&(live|replay))?$/.exec(s)
const match=matchRoom(location.hash)
export const allowed=!!match
export const liveMode=match?.[3]!=='replay'
const id=match?.[1],key=match&&crypto.subtle.importKey('raw',Uint8Array.from(match[2].match(/../g),s=>parseInt(s,16)),'AES-GCM',false,['encrypt','decrypt'])
const urls=RELAYS
const params=(q,d,iv)=>({name:'AES-GCM',iv,additionalData:enc.encode(['pb2',id,me,q,d].join('/'))})
async function request(q,name,bot,t,task){
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const data=await crypto.subtle.encrypt(params(q,'ask',iv),await key,enc.encode(JSON.stringify({name,bot,t,at:Date.now(),...task})))
 const box=btoa(String.fromCharCode(...iv,...new Uint8Array(data)))
 return enc.encode(JSON.stringify({v:2,id,c:me,q,box}))
}
async function decode(q,blob){
 const data=new Uint8Array(await blob.arrayBuffer())
 const plain=await crypto.subtle.decrypt(params(q,'reply',data.slice(0,12)),await key,data.slice(12))
 return new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).json()
}
const me=hex(crypto.getRandomValues(new Uint8Array(6)))
const enc=new TextEncoder()
export const relay={connected:false,url:'',listeners:new Set()}
const tell=()=>{for(const f of relay.listeners)try{f(relay)}catch{}}

let pipe=null,opening=null,pick=0,seq=0
const pending=new Map() // q -> {parts:Map<seq,Uint8Array>,total,resolve,reject,timer}

// 응답 조각: [2][q 4바이트][seq 2바이트][total 2바이트][deflate-raw 조각]
function onmessage(bytes){
  if(bytes.length<9||bytes[0]!==2)return
  const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  const q=v.getUint32(1),n=v.getUint16(5),total=v.getUint16(7),job=pending.get(q)
  if(!job||total>256||!total||n>=total)return
  if(job.total&&job.total!==total)return
  job.total=total;job.parts.set(n,bytes.slice(9))
  if(job.parts.size<total)return
  pending.delete(q);clearTimeout(job.timer)
  const blob=new Blob(Array.from({length:total},(_,i)=>job.parts.get(i)))
  ;(job.decode||decode)(q,blob)
    .then(data=>data&&data.error?job.reject(Object.assign(Error(data.error),{need:data.need})):job.resolve(data),job.reject)
}
function drop(){
  relay.connected=false;pipe=null;tell()
  for(const [q,job] of pending){pending.delete(q);clearTimeout(job.timer);job.reject(Error('중계 연결이 끊겼어요'))}
}
export function connect(){
  if(pipe?.ready)return Promise.resolve(pipe)
  if(opening)return opening
  const url=urls[pick%urls.length]
  return opening=new Promise((resolve,reject)=>{
    let done=false
    const p=new Pipe(url,BASE+'/to/'+me,{
      onopen(){done=true;pipe=p;opening=null;relay.connected=true;relay.url=url;tell();resolve(p)},
      onmessage,
      onclose(){if(!done){opening=null;pick++;reject(Error('중계 서버에 닿지 않아요'))}else if(pipe===p)drop()}
    })
  })
}
// 렐름 초대 링크(realms.gg)로 들어오기. 초대 코드는 녹화 PC의 공개 키로 암호화해서만 보냅니다. 봇이 어느 렐름 것인지 확인하면 방 열쇠를 돌려줍니다. 조작을 켠 서버면 로그인하고 조작까지 할 수 있는 화면으로 엽니다.
const PC_KEY='BEuNrms8QCTpOAbyFotsYM5XfOE+7GKNm4wj9h6frarFsVp4Xx6BsWtPLYmeMvc9SSt0+wlHhuMBgDDcgkrq4Cc='
export const inviteCode=s=>/^(?:https?:\/\/)?(?:www\.)?realms\.gg\/([A-Za-z0-9_-]{6,64})\/?(?:[?#].*)?$/i.exec(s.trim())?.[1]||/^(?!https?$)[A-Za-z0-9_-]{9,24}$/.exec(s.trim())?.[0]||''
const bytes64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),text64=a=>btoa(String.fromCharCode(...a))
const stretch=async(secret,salt,info,bits)=>new Uint8Array(await crypto.subtle.deriveBits({name:'HKDF',hash:'SHA-256',salt,info:enc.encode(info)},await crypto.subtle.importKey('raw',secret,'HKDF',false,['deriveBits']),bits))
export async function knock(code){
 const room=await stretch(enc.encode(code),enc.encode('ppadabot-replay'),'realm-invite',352),rid=hex(room.slice(0,12)),rkey=room.slice(12)
 const p=await connect(),q=(++seq)%0x100000000,curve={name:'ECDH',namedCurve:'P-256'}
 const mine=await crypto.subtle.generateKey(curve,false,['deriveBits']),pub=new Uint8Array(await crypto.subtle.exportKey('raw',mine.publicKey))
 const secret=await crypto.subtle.deriveBits({name:'ECDH',public:await crypto.subtle.importKey('raw',bytes64(PC_KEY),curve,false,[])},mine.privateKey,256)
 const k=await crypto.subtle.importKey('raw',await stretch(secret,pub,'invite-ask',256),'AES-GCM',false,['encrypt']),iv=crypto.getRandomValues(new Uint8Array(12))
 const data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(['pb3',me,q].join('/'))},k,enc.encode(JSON.stringify({code,at:Date.now()})))
 const packet=enc.encode(JSON.stringify({v:3,c:me,q,p:text64(pub),box:text64(new Uint8Array([...iv,...new Uint8Array(data)]))}))
 const open=await crypto.subtle.importKey('raw',rkey,'AES-GCM',false,['decrypt'])
 const decode=async(n,blob)=>{
   const d=new Uint8Array(await blob.arrayBuffer()),plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12),additionalData:enc.encode(['pb2',rid,me,n,'reply'].join('/'))},open,d.slice(12))
   return new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).json()
 }
 const got=await new Promise((resolve,reject)=>{
   const job={parts:new Map(),total:0,resolve,reject,decode,timer:setTimeout(()=>{pending.delete(q);reject(Error('녹화 PC가 대답하지 않아요. PC와 봇이 켜져 있는지 확인해 주세요.'))},45000)}
   pending.set(q,job);if(!p.send(BASE+'/ask',packet)){pending.delete(q);clearTimeout(job.timer);reject(Error('중계로 보내지 못했어요. 다시 눌러 주세요.'))}
 })
 return (got?.login?'#control=':'#room=')+rid+'.'+hex(rkey)
}
// name은 'status' 또는 'page', 나머지는 봇 번호와 시각. 녹화 PC가 꺼져 있으면 시간이 지나 실패합니다.
export async function ask(name,{bot,t=0,task},{signal,timeout=name==='page'?25000:9000}={}){
  if(!allowed)throw Error('서버 전용 링크가 필요해요')
  const p=await connect()
  const q=(++seq)%0x100000000
  const packet=await request(q,name,bot,t,task)
  signal?.throwIfAborted()
  return new Promise((resolve,reject)=>{
    const job={parts:new Map(),total:0,resolve,reject,timer:setTimeout(()=>{pending.delete(q);if(pipe===p){pick++;p.close()}reject(Error('전용 링크 또는 녹화 PC 연결을 확인해 주세요'))},timeout)}
    pending.set(q,job)
    signal?.addEventListener('abort',()=>{pending.delete(q);clearTimeout(job.timer);reject(signal.reason||Error('취소'))},{once:true})
    if(!p.send(BASE+'/ask',packet)){pending.delete(q);clearTimeout(job.timer);reject(Error('중계로 보내지 못했어요'))}
  })
}
