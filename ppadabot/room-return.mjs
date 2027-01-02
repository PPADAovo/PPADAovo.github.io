// 공유 조작 화면(replay)에서 구글로 간 사람을 돌려보낸다. 구글에 등록된 돌아올 주소가 조작실 하나뿐이라 여기를 거친다.
// 증명서는 이 탭에만 잠깐 두고 주소창에서는 바로 지운다.
const hash=location.hash
if(/[#&]state=room[a-f0-9]{32}(&|$)/.test(hash)){
  history.replaceState(null,'',location.pathname)
  try{
    const q=new URLSearchParams(hash.slice(1)),v=JSON.parse(sessionStorage.getItem('ppadabot-room')||'null');sessionStorage.removeItem('ppadabot-room')
    if(v&&v.state===q.get('state')&&Date.now()-v.at<900000&&/^\/replay\/(index\.html)?#control=[a-f0-9]{24}\.[a-f0-9]{64}(&(live|replay))?$/.test(v.back)){
      sessionStorage.setItem('ppadabot-room-back',JSON.stringify(q.get('id_token')?{token:q.get('id_token'),nonce:v.nonce}:{error:true}));location.replace(v.back)
    }
  }catch{}
}
