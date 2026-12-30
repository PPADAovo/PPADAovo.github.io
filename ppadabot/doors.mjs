// 사이트에서 고를 수 있는 빠다봇. door는 구글 로그인을 받아 줄 그 휴대폰의 공개 열쇠입니다. 비밀이 아니며, 다른 봇이 빠다봇인 척하지 못하게 화면이 이것과 맞춰 봅니다.
// 휴대폰을 더하면 설치 버튼이 적어 둔 logs/door-모델.txt의 글자를 여기에 넣습니다. id는 관람실 방송 번호이고 gpt-live.js의 phones와 맞춥니다.
// 기기 순서. 번호별 공개 열쇠는 실제 조작실과 대조한다.
const made=[
  {id:1,name:'1호',phone:'갤럭시 S7',door:'BMXq1Xd5M5iRY1neFn5MMctBZUv4qw82i8F5bEl6nEeSUK86SEKVTmGBJrkiYid7sOWXCRrvOFQxBtxy-lPDokE'},
  {id:2,name:'2호',phone:'갤럭시 S10 플러스',door:'BLpNRo3V5qlIHVwplM3OZUkaq4WyrPXxlSZLIsStFf2HIxmI0qY_YnPN9gM5DJTPqFZOpl862VAE4DGXdJu6-L4'},
  {id:3,name:'3호',phone:'갤럭시 S10 플러스',door:'BACHCe_Xu_xxaOtSgZF6nQkM-ohGim8cWCOSKIUGmT4ru61iECh2yokzyZ9vOQXeTbVD23-4VA4eG4MCfXktMHU'},
  {id:4,name:'4호',phone:'갤럭시 S20 울트라',door:'BLj1TfYpuyyKWF7_SDd3R1kvDIlgfxtR7Ge6A_Iaoysd_voL1RLqHy0D5oELuURnKgti0xZ6sUaXR9PZjdE_2ic'},
  {id:5,name:'5호',phone:'갤럭시 S20 울트라',door:'BCVz6by8euq_q9N5Upcz9QrrjVI2hAi3U9tgOBe8QzjdAtTktoZsXB2ydpp5x7TqctGyIfL8n-k9kFbtAymEjkA'},
  {id:6,name:'6호',phone:'갤럭시 S20 울트라',door:'BPU-hITF-IyMwJzN5krHTl5cQZTPBDkrkpewPju3XOxw29YP4-7A7Z0O2-WnqYcVDFRyfnrXa0rVdiCameUxkGo'}
]
// 봇의 판 번호. 봇의 코드를 고쳐 내보낼 때마다 올립니다. 사이트가 이 번호와 봇이 말한 번호를 견줘 옛날 판인 봇을 알려 줍니다(빠다씨, 2026-12-27: 1호만 옛날 판이라 같은 말을 못 알아들음).
export const BUILD=2026123019
export const bots=made.filter(b=>b.door)
// 자리는 있지만 아직 휴대폰에 안 깐 봇. 단추만 흐리게 보이고, 누르면 무엇이 남았는지 말합니다(빠다씨, 2026-12-27 19:00: “사이트에 사호 모드가 없으니까 그것도 추가하고”).
export const soon=made.filter(b=>!b.door)
export const doors=bots.map(b=>b.door)
// 조작실에 친 말이 누구에게 하는 말인지 가립니다. 점(.)은 1호, >는 2호, !는 3호이고 “.2호 돌 캐와”, “.둘 다 멈춰”처럼 이름을 불러도 됩니다. “모두”는 앞 글자가 무엇이든 다 같이 듣습니다. 게임 채팅의 규칙(crew.js)과 같습니다. named는 이름을 부른 말입니다.
const HEART=/^\s*[<＜]\s*(?:3(?:\s*[^\d\s가-힣]*$|\s+[^\d\s-])|[-=~_](?!\d))/
// “둘이서”, “세 대로”, “5명이서”의 수. 그런 말이 없으면 0
const many=s=>{const m=s.match(/^(?:너희|니네|너네)?\s*([2-9]|둘|두|셋|세|넷|네|다섯|여섯)\s*(?:다|이서|이|대|명)/);return m?+m[1]||{둘:2,두:2,셋:3,세:3,넷:4,네:4,다섯:5,여섯:6}[m[1]]:0}
// 집 짓기는 한 봇이 나머지를 불러 나눠 짓습니다(team.js). 저마다 따로 시키면 봇마다 다른 자리에 짓습니다.
export const housing=s=>/(?:집|저택|하우스|기지|도면|건물|건축)/.test(s)&&/(?:지어|짓|건축|건설|이어)/.test(s)
// 게임과 조작실에서 똑같이 인식하는 단체 사진 명령
export function poseCommand(body){
  const s=String(body??'').replace(/\s+/g,'').replace(/[!~.。！]+$/,'')
  if(/^(?:모두|다들|전원)?각자(?:조약돌위에(?:올라가서|서)?|한명씩)?포즈(?:를)?(?:잡아(?:줘|라|봐|주세요)?|취해(?:줘|라|봐|주세요)?)$/.test(s))return 'pose'
  if(/^(?:모두|다들|전원)?(?:각자)?포즈(?:를)?(?:풀어(?:줘|라|주세요)?|해제(?:해|해줘)?|그만|끝)$/.test(s))return 'unpose'
  return ''
}
export function called(text,ironQuestion=false){
  const m=String(text).match(/^\s*([.>＞!！<＜%％&＆])\s*([^.>＞!！<＜%％&＆?？\s][\s\S]*)$/);if(!m||/[%％&＆]/.test(m[1])&&!bots.some(b=>b.id===(/[%％]/.test(m[1])?5:6))||/[!！]/.test(m[1])&&!bots.some(b=>b.id===3)||/[<＜]/.test(m[1])&&(!bots.some(b=>b.id===4)||HEART.test(text)))return null
  if(poseCommand(m[2]))return {ids:bots.map(b=>b.id),text:'.'+m[2],named:true}
  if(/^(?:(?:모두|다들|둘이|둘다)?분업(?:해|해줘|하자)?|한(?:명|마리|나).{0,6}광질.{0,12}평지화(?:해|해줘|하자)?|분업취소)$/.test(m[2].replace(/\s/g,''))||ironQuestion&&/^(?:(?:철(?:광질|보급)?|광질)?(?:은|는)?[1-6]호?|취소|아니)$/.test(m[2].replace(/\s/g,'')))return {ids:bots.map(b=>b.id),text:'.'+m[2],named:true}
  const both=m[2].match(/^(?:(?:너희|니네|너네)?\s*(?:(?:둘|셋|넷|다섯|여섯)\s*(?:다|이서|이)|(?:[2-9]|두|세|네|다섯|여섯)\s*(?:대|명)\s*(?:다|이서|서|이|가|로)(?:\s*같이)?)|너희(?:들)?|얘들아?|모두(?:들)?(?!\s*(?:한테|에게|께|버려|버리|없애|부숴|부셔|부수|지워|태워|불태|팔아))|다들|전원)(?:야|는|가)?(?:[\s,:!~.]+|(?=[가-힣]))/),one=both?null:m[2].match(/^(?:빠다\s*봇\s*)?([1-9])호(?:(?:야|는|도|가|이|님)?[\s,:!~.]+|(?=[가-힣])(?!한테|에게|께|를|을|랑|하고|의|님))/)
  const hit=both||one,rest=hit&&m[2].slice(hit[0].length).trim();if(rest&&(both||bots.some(b=>b.id===+one[1])))return {ids:both?bots.map(b=>b.id).slice(0,many(both[0])||9):[+one[1]],text:'.'+rest,named:true}
  const id=m[1]==='.'?1:/[!！]/.test(m[1])?3:/[<＜]/.test(m[1])?4:/[%％]/.test(m[1])?5:/[&＆]/.test(m[1])?6:2;return bots.some(b=>b.id===id)?{ids:[id],text:'.'+m[2]}:null
}
// 그 봇에게 시킬 때 앞에 붙이는 글자
// 게이머태그 앞에 붙일 표. 봇이 알려 준 것(marks)을 먼저 쓰고, 옛 판이라 안 알려 주면 이름으로 압니다. 사람이면 빈 글자입니다.
// 새로 배정한 계정과 제외한 계정은 예전 기기에서 온 표시보다 우선한다.
const assigned={5:'PPADA0w0',6:'PPADA OvO8802'}
function markFor(name,marks){
  const tag=String(name??'').trim()
  if(/^ppada\s*owo$/i.test(tag))return ''
  if(/^ppada0w0$/i.test(tag))return '%'
  if(/^ppada\s*ovo\s*#?8802$/i.test(tag))return '&'
  return marks?.[name]||(/^ppada\s*bot\d*$/i.test(name)?'.':/^ppada\s*0o0$/i.test(name)?'>':/^ppada\s*o0o(?:\s*#?\d+)?$/i.test(name)?'!':/^ppada\s*ovo$/i.test(name)?'<':'')
}
export function assignmentNote(id,state,w){
  if(!assigned[id]||state.connected||state.account||state.tag||state.accountMove)return ''
  const off=w?.power==='off'&&w.text==='켜면 로그인부터 시작합니다.'
  if(!off&&![id+'호 빠다봇',id+'호 봇 계정으로 로그인','로그인하지 못했습니다'].includes(w?.title))return ''
  return id+'호 계정은 '+assigned[id]+'입니다.'+(id===5?' w 양쪽은 숫자 0입니다.':'')
}
export const badge=(name,marks)=>{const m=markFor(name,marks),i=MARK.indexOf(m);return m?(i>0?i+'호 ':'')+'('+m+') ':''}
const MARK=['','.','>','!','<','%','&']
export const markOf=id=>MARK[id]||'.'
// 조작실 머리 위 닉네임 아래에 작게 적는 글자. “1호 (.)”(빠다씨 지시, 2026-12-27 17:48). 사람이면 빈 글자입니다.
export const rankOf=id=>id+'호 ('+markOf(id)+')'
export const rank=(name,marks)=>{const id=MARK.indexOf(markFor(name,marks));return id>0?rankOf(id):''}
// 앞 글자가 붙은 말인지. !는 3호가 있을 때만 앞 글자입니다.
export const marked=t=>/^\s*[%％&＆]\s*[^%％&＆\s]/.test(t)&&!!called(t)||/^\s*[.>＞]/.test(t)||/^\s*[!！]\s*[^!！?？\s]/.test(t)&&bots.some(b=>b.id===3)||/^\s*[<＜]\s*[^<＜\s]/.test(t)&&!HEART.test(t)&&bots.some(b=>b.id===4)
// 어느 봇을 볼지는 이 브라우저에만 기억합니다.
const KEY='pb.bot.device-order-v2'
export const chosen=()=>{let id=0;try{id=Number(localStorage.getItem(KEY))}catch{}return bots.find(b=>b.id===id)||bots[0]}
export const choose=id=>{try{localStorage.setItem(KEY,String(id));return true}catch{return false}}
