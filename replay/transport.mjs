// 공개 리플레이 사이트가 녹화 PC와 이야기하는 길.
// 녹화 PC는 집 안에 있어서 바깥에서 바로 접속할 수 없으므로, 조작실과 같은 공개 MQTT 중계를 거칩니다.
// 여기에는 비밀이 없습니다. 누구나 같은 길로 같은 기록을 받아 볼 수 있고, 명령은 보낼 수 없습니다(읽기 전용).
// 이 PC에서 직접 열면(127.0.0.1:18786) 중계 없이 예전처럼 바로 읽습니다.
import {RELAYS,Pipe,hex} from './link.mjs'

export const BASE='ppadabot-replay/v1'
const LOCAL=location.hostname==='127.0.0.1'||location.hostname==='localhost'
// 시험용: 내 컴퓨터에서 열 때만 ?relay=ws://… 로 다른 중계 서버를 쓸 수 있습니다
const urls=LOCAL&&new URLSearchParams(location.search).get('relay')?[new URLSearchParams(location.search).get('relay')]:RELAYS
const me=hex(crypto.getRandomValues(new Uint8Array(6)))
const enc=new TextEncoder()
export const relay={connected:false,url:'',listeners:new Set()}
const tell=()=>{for(const f of relay.listeners)try{f(relay)}catch{}}

let pipe=null,opening=null,pick=0,seq=0
const pending=new Map() // q -> {parts:Map<seq,Uint8Array>,total,resolve,reject,timer}

// 응답 조각: [1][q 4바이트][seq 2바이트][total 2바이트][deflate-raw 조각]
function onmessage(bytes){
  if(bytes.length<9||bytes[0]!==1)return
  const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  const q=v.getUint32(1),n=v.getUint16(5),total=v.getUint16(7),job=pending.get(q)
  if(!job||!total||n>=total)return
  if(job.total&&job.total!==total)return
  job.total=total;job.parts.set(n,bytes.slice(9))
  if(job.parts.size<total)return
  pending.delete(q);clearTimeout(job.timer)
  const blob=new Blob(Array.from({length:total},(_,i)=>job.parts.get(i)))
  new Response(blob.stream().pipeThrough(new DecompressionStream('deflate-raw'))).json()
    .then(data=>data&&data.error?job.reject(Error(data.error)):job.resolve(data),job.reject)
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
// name은 'status' 또는 'page', 나머지는 봇 번호와 시각. 녹화 PC가 꺼져 있으면 시간이 지나 실패합니다.
export async function ask(name,{bot,t=0},{signal,timeout=name==='page'?25000:9000}={}){
  if(LOCAL&&urls===RELAYS){
    const res=await fetch('/'+name+'?bot='+bot+'&t='+t,{headers:{'X-PB-Replay':'1'},signal:signal||AbortSignal.timeout(timeout)})
    if(!res.ok)throw Error('연결 실패')
    return res.json()
  }
  const p=await connect()
  const q=(++seq)%0x100000000
  return new Promise((resolve,reject)=>{
    const job={parts:new Map(),total:0,resolve,reject,timer:setTimeout(()=>{pending.delete(q);reject(Error('녹화 PC가 응답하지 않아요'))},timeout)}
    pending.set(q,job)
    signal?.addEventListener('abort',()=>{pending.delete(q);clearTimeout(job.timer);reject(signal.reason||Error('취소'))},{once:true})
    if(!p.send(BASE+'/ask',enc.encode(JSON.stringify({v:1,c:me,q,name,bot,t})))){pending.delete(q);clearTimeout(job.timer);reject(Error('중계로 보내지 못했어요'))}
  })
}
