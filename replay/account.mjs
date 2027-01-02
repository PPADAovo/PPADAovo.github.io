// 공유 조작 링크를 쓰는 사람 확인. 구글로 로그인하고, 그 구글 계정과 묶은 마크 계정이 지금 서버에 들어와 있을 때만 조작한다.
// 확인은 녹화 PC와 봇이 한다. 이 화면은 물어보고 보여 주기만 한다.
import {matchRoom} from './transport.mjs?v=member2'
const CLIENT='125565227838-pc1k0qob7l2399i5jrgtvlobm8si8399.apps.googleusercontent.com',MARK=['','.','>','!','<','%','&']
const hex=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(v=>v.toString(16).padStart(2,'0')).join('')
const keep=(box,k,v)=>{try{if(v===undefined)return box.getItem(k);v===null?box.removeItem(k):box.setItem(k,v)}catch{}return null}
export function account(ask){
 const $=id=>document.getElementById(id),room=matchRoom(location.hash)?.[1]||'',KEY='ppadabot-pass-'+room
 const box=$('account'),text=$('accountText'),form=$('accountForm'),nick=$('accountNick'),login=$('accountLogin'),out=$('accountOut')
 let pass=keep(localStorage,KEY)||'',me=null,bot=1,session='',timer=0,asking=false,wanted='',shown=false
 const ready=()=>!!pass&&!!me
 function paint(say=''){
   box.hidden=!shown;for(const id of ['task','shortcuts','result'])$(id).hidden=!ready()
   login.hidden=!!pass;form.hidden=!pass||!!me||!!wanted;out.hidden=!pass
   text.textContent=say||(ready()?me.name+' 계정으로 조작 중':!pass?'조작하려면 구글로 로그인하고 내 마크 계정을 확인해 주세요. 서버에 들어와 있을 때만 조작할 수 있어요.':'서버에 들어와 있는 내 마크 닉네임을 적어 주세요.')
 }
 const forget=()=>{pass='';me=null;wanted='';clearTimeout(timer);keep(localStorage,KEY,null)}
 async function check(){
   clearTimeout(timer);if(!pass||me||asking||!shown)return
   asking=true;let wait=wanted?4000:0
   try{
     const r=await ask('me',{bot,task:{pass,nick:wanted||undefined,session}},{timeout:16000})
     if(r.me){me=r.me;wanted='';wait=0;paint()}
     else if(r.code){wait=4000;paint('게임 채팅에 이렇게 쳐 주세요 →  '+MARK[bot]+'연결 '+r.code)}
     else paint()
   }catch(e){if(e.need==='login'){forget();paint()}else{paint(e.message);if(wanted&&!/잠시 후/.test(e.message)){wanted='';wait=0;form.hidden=false}}}
   finally{asking=false;if(wait&&!me)timer=setTimeout(check,wait)}
 }
 login.onclick=()=>{
   const nonce='room.'+room+'.'+hex(16),state='room'+hex(16)
   keep(sessionStorage,'ppadabot-room',JSON.stringify({nonce,state,back:location.pathname+location.hash,at:Date.now()}))
   location.assign('https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:CLIENT,redirect_uri:new URL('../ppadabot/control.html',location.href.split('#')[0]).href,response_type:'id_token',scope:'openid email',nonce,state,prompt:'select_account'}))
 }
 form.onsubmit=e=>{e.preventDefault();wanted=nick.value.trim();if(!wanted)return nick.focus();paint('번호를 받는 중…');check()}
 out.onclick=async()=>{const was=pass;forget();paint();try{await ask('bye',{bot,task:{pass:was}})}catch{}}
 // 구글에서 돌아왔으면 증명서를 녹화 PC에 보내고 바로 지운다.
 async function back(){
   let v=null;try{v=JSON.parse(keep(sessionStorage,'ppadabot-room-back')||'null')}catch{}
   keep(sessionStorage,'ppadabot-room-back',null);if(!v)return
   if(v.error||!v.token)return paint('구글 로그인을 마치지 못했어요. 다시 눌러 주세요.')
   paint('로그인을 확인하는 중…')
   try{const r=await ask('login',{bot,task:{token:v.token,nonce:v.nonce,session}},{timeout:16000});if(r.pass){pass=r.pass;keep(localStorage,KEY,pass);paint();await check()}}catch(e){paint(e.message)}
 }
 let came=false
 return {
   ready,
   show(ctx){
     const was=bot;shown=!!ctx;if(ctx){bot=ctx.bot;session=ctx.session;if(was!==bot&&wanted){wanted='';clearTimeout(timer)}}
     paint();if(shown&&!came){came=true;back().then(()=>{if(pass&&!me)check()})}
   },
   // 일을 시킬 때마다 통행증을 붙인다. 통하지 않으면 로그인부터 다시 한다.
   async ask(name,o={},opts){
     if(name!=='task')return ask(name,o,opts)
     if(!ready())throw Error('먼저 계정을 확인해 주세요')
     try{return await ask(name,{...o,task:{...o.task,pass}},opts)}catch(e){if(e.need==='login'){me=null;paint();check()}throw e}
   }
 }
}
