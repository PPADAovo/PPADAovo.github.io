// 구글 로그인. 브라우저와 Node.js가 같은 파일을 씁니다. 서버가 없으므로 구글이 준 증명서는 빠다봇이 직접 확인합니다.
// 화면은 매번 새 열쇠 쌍을 만들고 그 지문을 nonce로 구글 증명서에 넣습니다. 증명서를 가로채도 다른 화면에서는 쓸 수 없습니다.
import {Pipe,RELAYS,seal,open,hex} from './link.mjs?v=3f74da7576'
export const CLIENT='125565227838-pc1k0qob7l2399i5jrgtvlobm8si8399.apps.googleusercontent.com'
const enc=new TextEncoder(),EC={name:'ECDH',namedCurve:'P-256'},sha=async b=>new Uint8Array(await crypto.subtle.digest('SHA-256',b))
export const b64u=b=>btoa(String.fromCharCode(...b)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
export const un64u=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
export const print=async raw=>b64u(await sha(raw))
export const raw=async key=>new Uint8Array(await crypto.subtle.exportKey('raw',key))
export const doorTopic=async door=>'ppadabot/door/'+hex(await sha(un64u(door))).slice(0,32)
// 내 비밀 열쇠와 상대의 공개 열쇠로 둘만 아는 열쇠를 만듭니다.
export async function between(mine,theirs,door,page){
  const base=await crypto.subtle.importKey('raw',await crypto.subtle.deriveBits({name:'ECDH',public:await crypto.subtle.importKey('raw',theirs,EC,false,[])},mine,256),'HKDF',false,['deriveKey'])
  const topic=await doorTopic(door),who=door+' '+b64u(page)
  const way=async(name,use)=>({topic:topic+'/'+name,key:await crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:enc.encode('ppadabot-door-v1'),info:enc.encode(name+' '+who)},base,{name:'AES-GCM',length:256},false,use)})
  return {up:await way('u',['encrypt','decrypt']),down:await way('d',['encrypt','decrypt'])}
}

// 구글에 다녀오는 동안 열쇠 쌍을 이 브라우저에 잠시 둡니다. 비밀 열쇠는 꺼내 볼 수 없는 형태입니다.
const BOX='ppadabot.google'
const shelf=(mode,work)=>new Promise((yes,no)=>{
  const o=indexedDB.open(BOX,1);o.onupgradeneeded=()=>o.result.createObjectStore('trip');o.onerror=()=>no(o.error)
  o.onsuccess=()=>{const db=o.result,t=db.transaction('trip',mode),r=work(t.objectStore('trip'));t.oncomplete=()=>{db.close();yes(r.result)};t.onabort=()=>{db.close();no(t.error)}}
})
// quiet면 구글 창을 띄우지 않고 다녀옵니다. 이미 구글에 로그인돼 있으면 그대로 이어지고, 아니면 바로 돌아옵니다.
export async function leaveForGoogle(hint='',guest=false,quiet=false){
  const pair=await crypto.subtle.generateKey(EC,false,['deriveBits']),state=hex(crypto.getRandomValues(new Uint8Array(16)))
  await shelf('readwrite',s=>s.put({pair,state,guest,quiet,at:Date.now()},'now'))
  const q={client_id:CLIENT,redirect_uri:new URL('control.html',location.href.split('#')[0]).href,response_type:'id_token',scope:'openid email',nonce:await print(await raw(pair.publicKey)),state,...(hint?{login_hint:hint}:{prompt:'select_account'}),...(quiet&&{prompt:'none'})}
  location.assign('https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams(q))
}
export const fromGoogle=hash=>/[#&](id_token|error)=/.test(hash)&&/[#&]state=/.test(hash)
export async function backFromGoogle(hash){
  const q=new URLSearchParams(hash.slice(1)),trip=await shelf('readonly',s=>s.get('now')).catch(()=>null)
  await shelf('readwrite',s=>s.delete('now')).catch(()=>{})
  const fail=s=>Object.assign(Error(s),{guest:!!trip?.guest,quiet:!!trip?.quiet})
  if(!trip||trip.state!==q.get('state')||Date.now()-trip.at>900000)throw fail('로그인을 처음부터 다시 해 주세요')
  if(q.get('error'))throw fail(q.get('error')==='access_denied'?'구글 로그인을 취소했습니다':'구글이 로그인을 받아 주지 않았습니다 ('+q.get('error').slice(0,40)+')')
  return {token:q.get('id_token'),pair:trip.pair,guest:!!trip.guest,quiet:!!trip.quiet}
}
// 들어온 연결을 이 브라우저에 기억합니다. 열쇠는 꺼내 볼 수 없는 형태라 이 사이트의 화면만 쓸 수 있고, 잠그기를 누르면 지웁니다.
// 봇마다 따로 둡니다. 1호는 봇이 하나이던 때와 같은 이름을 씁니다.
// 번호 변경 전의 같은 숫자에 남은 세션으로 다른 기기를 조작하지 않는다.
// 1호는 2027-01-02에 S7에서 S10으로 옮겼습니다. 옛 이름('stay')에는 S7의 열쇠가 남아 있어 쓰지 않습니다.
const spot=id=>id>1?'stay.device-order-v2.'+id:'stay.s10.1'
export const stay=(keys,id=1)=>(globalThis.navigator?.storage?.persist?.().catch(()=>{}),shelf('readwrite',s=>s.put({keys,at:Date.now()},spot(id)))).catch(()=>{})
export const unstay=()=>shelf('readwrite',s=>{for(let i=1;i<10;i++){s.delete(spot(i));s.delete('stay.'+i)}s.delete('stay')}).catch(()=>{})
export const stayed=(id=1)=>shelf('readonly',s=>s.get(spot(id))).then(v=>v?.keys?.up?.key&&v.keys.down?.key?v.keys:null).catch(()=>null)
export const emailOf=token=>{try{return JSON.parse(new TextDecoder().decode(un64u(token.split('.')[1]))).email||''}catch{return ''}}
// 증명서를 빠다봇에게만 보이게 보내고, 연결 키를 이 화면만 읽을 수 있게 돌려받습니다.
export async function knock({token,pair,guest},{doors,relays=RELAYS,wait=20000}){
  const page=await raw(pair.publicKey),pipes=[]
  let timer,again
  try{
    return await new Promise((yes,no)=>{
      timer=setTimeout(()=>no(Error([...refused.values()][0]||'빠다봇이 응답하지 않습니다. 빠다봇이 켜져 있고 설정에서 구글 로그인이 켜져 있는지 확인하세요')),wait)
      const sends=[],refused=new Map();again=setInterval(()=>sends.forEach(f=>f()),4000)
      for(const door of doors)between(pair.privateKey,un64u(door),door,page).then(ways=>{
        const say=async p=>{const body=await seal(ways.up,{token,...(guest&&{guest:true})}),out=new Uint8Array(65+body.length);out.set(page);out.set(body,65);p.send(ways.up.topic,out)}
        for(const url of relays){
          const p=new Pipe(url,ways.down.topic,{max:8000,onopen:()=>say(p).catch(()=>{}),onmessage:async b=>{
            const m=await open(ways.down,b);if(!m)return // 다른 화면에게 간 답이거나 가짜입니다.
            if(guest&&m.guest)return yes({door,me:m.guest})
            if(!guest&&m.key)return yes(m.key)
            if(!guest&&/관람실 말고/.test(m.why||''))return // 관람실로 물었을 때의 답이 다른 중계로 늦게 온 것입니다.
            refused.set(door,m.why||'들어갈 수 없습니다');if(refused.size===doors.length)no(Error(refused.get(door)))
          }})
          pipes.push(p);sends.push(()=>{if(p.ready)say(p).catch(()=>{})})
        }
      },no)
    })
  }finally{clearTimeout(timer);clearInterval(again);for(const p of pipes)p.close()}
}

// 봇이 여럿이면 한 번의 로그인으로 켜져 있는 봇 모두에게 물어봅니다. 하나가 답하면 나머지는 grace만큼만 더 기다리고, 그 뒤에 온 답도 on으로 알립니다.
export async function knockAll(trip,{doors,grace=3500,on=()=>{},...rest}){
  const got=new Map(),bad=[];let first;const one=new Promise(r=>{first=r})
  const all=Promise.all(doors.map(d=>knock(trip,{...rest,doors:[d]}).then(async v=>{got.set(d,v);await on(d,v);first()},e=>{bad.push(e)})))
  await Promise.race([all,one.then(()=>new Promise(r=>setTimeout(r,grace)))])
  if(!got.size)throw bad.find(e=>!/응답하지 않습니다/.test(e.message))||bad[0]
  return got
}

// 관람실에서 로그인한 사람의 통로. 연결 키는 받지 않고, 이 화면의 열쇠로 잠근 말만 빠다봇에게 보냅니다.
// doors는 이 로그인을 받아 준 봇들입니다.
export const guestStay=(pair,doors)=>shelf('readwrite',s=>s.put({pair,door:doors[0],doors,at:Date.now()},'guest'))
export const guestLeave=()=>shelf('readwrite',s=>s.delete('guest')).catch(()=>{})
export const guestStayed=()=>shelf('readonly',s=>s.get('guest')).then(v=>v?.pair?.privateKey&&v.door?{...v,doors:v.doors||[v.door]}:null).catch(()=>null)
export class GuestLine{
  constructor({pair,door},{relays=RELAYS,onme=()=>{},ongone=()=>{}}={}){
    Object.assign(this,{pipes:new Set(),wait:new Map(),last:0,me:null,onme,ongone})
    this.ready=(async()=>{
      this.page=await raw(pair.publicKey);this.ways=await between(pair.privateKey,un64u(door),door,this.page)
      for(const url of relays)this.dial(url)
    })()
    this.beat=setInterval(()=>{if(!document.hidden&&!this.me?.name)this.ask({do:'me'}).catch(()=>{})},5000)
  }
  dial(url){
    if(this.done)return
    const p=new Pipe(url,this.ways.down.topic,{max:8000,onopen:()=>{if(!this.me)this.ask({do:'me'}).catch(()=>{})},onmessage:async b=>{
      const m=await open(this.ways.down,b);if(!m||!this.wait.has(m.to))return // 다른 화면에게 간 답입니다.
      const {yes,timer}=this.wait.get(m.to);this.wait.delete(m.to);clearTimeout(timer)
      if(m.gone){this.stop();this.ongone()}else if(m.me){this.me=m.me;this.onme(m.me)}
      yes(m)
    },onclose:()=>{this.pipes.delete(p);if(!this.done)setTimeout(()=>this.dial(url),5000)}});this.pipes.add(p)
  }
  async ask(m,ms=12000){
    await this.ready;const at=this.last=Math.max(Date.now(),this.last+1),body=await seal(this.ways.up,{...m,at}),out=new Uint8Array(65+body.length);out.set(this.page);out.set(body,65)
    return await new Promise((yes,no)=>{
      this.wait.set(at,{yes,timer:setTimeout(()=>{this.wait.delete(at);no(Error('빠다봇이 응답하지 않아요. 조금 뒤에 다시 해 주세요'))},ms)})
      let sent=false;for(const p of this.pipes)if(p.ready&&p.send(this.ways.up.topic,out)!==false)sent=true
      if(!sent){clearTimeout(this.wait.get(at).timer);this.wait.delete(at);no(Error('빠다봇과 연결하는 중이에요. 잠시 뒤 다시 해 주세요'))}
    })
  }
  stop(){this.done=true;clearInterval(this.beat);for(const p of [...this.pipes])p.close();for(const v of this.wait.values())clearTimeout(v.timer);this.wait.clear()}
}
