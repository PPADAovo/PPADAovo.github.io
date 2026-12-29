// 미리보기의 app.mjs를 만듭니다: node ppadabot-next/build.mjs
// 원본 ppadabot/app.mjs를 읽어 아래에 적은 곳만 바꿉니다. 원본이 바뀌면 다시 돌리면 되고, 고칠 자리를 못 찾으면 어디인지 말하고 멈춥니다.
// 나머지 모듈(3D, 가방 셈, 연결, 도면)은 복사하지 않고 ../ppadabot의 것을 그대로 불러옵니다.
import {readFileSync,writeFileSync} from 'node:fs'
const from=new URL('../ppadabot/app.mjs',import.meta.url),to=new URL('app.mjs',import.meta.url)
let s=readFileSync(from,'utf8').replace(/\r\n/g,'\n')
function swap(what,a,b,times=1){
  const n=s.split(a).length-1
  if(n!==times)throw Error('원본에서 고칠 자리가 '+n+'곳입니다(기대 '+times+'곳): '+what)
  s=s.replaceAll(a,()=>b)
}
// 주소
s=s.replace(/(from ')\.\//g,'$1../ppadabot/').replace(/watch\.html#/g,'../ppadabot/watch.html#')
// 구글은 등록한 주소로만 돌려보내므로 로그인은 원래 조작실에서 합니다. 같은 사이트라 로그인은 여기서도 이어집니다.
swap('구글 로그인 가져오기','import {leaveForGoogle,','import {')
swap('화면 도구 가져오기','const $=id=>document.getElementById(id)\n',"import {installConsole} from './console.mjs'\nlet shell=null\nconst leaveForGoogle=async()=>{location.assign('../ppadabot/control.html')}\nconst $=id=>document.getElementById(id)\n")
swap('말없이 로그인','if(doors.length&&hinted()&&!peeked(QUIET))','if(false)')
swap('로그인 안내',"btn('Google로 로그인',()=>go(mail),back.length?'':'go')","h('p',{},'미리보기는 원래 조작실의 로그인을 함께 씁니다. 원래 조작실에서 로그인한 다음 이 주소를 다시 열어 주세요.'),btn('원래 조작실에서 로그인',()=>go(mail),back.length?'':'go'),btn('연습용으로 둘러보기',()=>{location.hash='#demo';location.reload()})")
// 3D 화면의 여백은 새 배치가 정합니다.
swap('화면 맞추기',s.slice(s.indexOf('  const foot=!shown?0:small?'),s.indexOf('  scene.wake(500)\n}\naddEventListener(\'resize\',fit)')),'  if(shell)shell.fit(shown);else scene.insets={l:0,r:0,t:0,b:0}\n')
swap('뜨는 판 자리',"Math.min($('hud').getBoundingClientRect().top,$('acts').getBoundingClientRect().top)","(shell?shell.floor():innerHeight)")
// 봇 고르기는 왼쪽 목록이 맡습니다.
swap('봇 단추 줄',"{paintBots();$('top').append(botBar)}",'paintBots()')
// 가방: 터치로도 절반과 한 개를 들 수 있게 합니다. 보내는 명령(all, half, one)은 그대로입니다.
swap('들 때 수량',"lift(b,right?'half':'all')","lift(b,right?'half':shell?.take||'all')")
swap('끌 때 수량',"lift(p.b,p.right?'half':'all')","lift(p.b,p.right?'half':shell?.take||'all')")
swap('든 수량 표시',"return carry?.how==='half'?Math.ceil(n/2):n","return carry?.how==='half'?Math.ceil(n/2):carry?.how==='one'?Math.min(1,n):n")
swap('고른 칸 표시',"  if(carry)b.classList.add('picked')\n","  if(carry)b.classList.add('picked')\n  shell?.bag()\n")
swap('살핀 칸 표시',"  placeTip()\n}\n// 제작법은","  placeTip();shell?.bag()\n}\n// 제작법은")
swap('버리기 단추',"$('drop-one').onclick=()=>drop(inspected)\n$('drop-all').onclick=()=>drop(inspected,true)","$('drop-one').onclick=()=>drop(shell.cell())\n$('drop-all').onclick=()=>drop(shell.cell(),true)")
swap('손에 들기 단추',"  const b=inspected,it=itemAt(b)\n  if(!it)return\n  if(b.parentElement","  const b=shell.cell(),it=itemAt(b)\n  if(!it)return\n  if(b.parentElement")
swap('가방 명령 시작',"async function bagSay(t){\n  if(!online||!state.connected||!bagReady)return feedback('가방 연결을 확인하세요')\n","async function bagSay(t){\n  if(!online||!state.connected||!bagReady)return feedback('가방 연결을 확인하세요')\n  shell?.sent(t)\n")
swap('가방 명령 실패',"}catch(e){feedback(e.message||'가방 동작을 처리하지 못했습니다')}","}catch(e){shell?.failed();feedback(e.message||'가방 동작을 처리하지 못했습니다')}")
swap('가방 소식',"  inventoryKey=key\n  const selected","  inventoryKey=key;shell?.synced()\n  const selected")
// 화면이 바뀔 때마다 새 패널에도 알립니다.
swap('상태 표시 끝',"  away(ok)\n}\nfunction swapAccount","  away(ok);shell?.update(motion)\n}\nfunction swapAccount")
swap('옆 판 여닫기',"$('sheet').scrollTop=0}fit()}","$('sheet').scrollTop=0}fit();shell?.update()}")
swap('새 패널 붙이기','const stayedBots=async()=>',`function seatTo(v){if(scene?.group){try{localStorage.setItem(groupKey(),'off')}catch{}}seat=v;try{localStorage.setItem('pb.view',v)}catch{}scene?.show(v);paintGroup()}
shell=installConsole({h,btn,icon,itemName,itemAt,wearOf,magicOf,bag,groups,bots,soon,markOf,scene,toast,send,flip,sheet,nextView,seatTo,openBag,showRecipes,fit,phone,bothButton,groupButton,groupAvailable,workSequence,swap,isOff,drop,
  bagSay,floatItem,crowd,watchPage,
  get bot(){return bot},get mode(){return mode},get state(){return state},get live(){return live},get online(){return online},get liveAt(){return liveAt},get seat(){return seat},get view(){return VIEWS[seat]},
  get inspected(){return inspected},get carry(){return carry},get page(){return page},feeds,minimap,mapButton})
fit()
const stayedBots=async()=>`)
if(process.argv.includes('--showcase')){ // 다른 사이트 안에 끼워 보여 주는 연습용 판. 봇과 연결하지 않고 늘 연습용 세계로 엽니다.
  swap('겹침 막기',"if(top!==self)document.body.replaceChildren('이 화면은 다른 사이트 안에서 열 수 없습니다.')",'')
  s=s.slice(0,s.lastIndexOf('if(top===self){'))+'demo()\n'
  process.stdout.write(s)
}else{writeFileSync(to,'// build.mjs가 ../ppadabot/app.mjs에서 만든 파일입니다. 직접 고치지 말고 build.mjs를 고친 뒤 다시 돌리세요.\n'+s);console.log('app.mjs를 만들었습니다')}
