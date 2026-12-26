// 사이트에서 고를 수 있는 빠다봇. door는 구글 로그인을 받아 줄 그 휴대폰의 공개 열쇠입니다. 비밀이 아니며, 다른 봇이 빠다봇인 척하지 못하게 화면이 이것과 맞춰 봅니다.
// 휴대폰을 더하면 설치 버튼이 적어 둔 logs/door-모델.txt의 글자를 여기에 넣습니다. id는 관람실 방송 번호이고 gpt-live.js의 phones와 맞춥니다.
export const bots=[
  {id:1,name:'1호',phone:'갤럭시 S7',door:'BMXq1Xd5M5iRY1neFn5MMctBZUv4qw82i8F5bEl6nEeSUK86SEKVTmGBJrkiYid7sOWXCRrvOFQxBtxy-lPDokE'},
  {id:2,name:'2호',phone:'갤럭시 S20',door:'BLj1TfYpuyyKWF7_SDd3R1kvDIlgfxtR7Ge6A_Iaoysd_voL1RLqHy0D5oELuURnKgti0xZ6sUaXR9PZjdE_2ic'}
]
export const doors=bots.map(b=>b.door)
// 어느 봇을 볼지는 이 브라우저에만 기억합니다.
const KEY='pb.bot'
export const chosen=()=>{let id=0;try{id=Number(localStorage.getItem(KEY))}catch{}return bots.find(b=>b.id===id)||bots[0]}
export const choose=id=>{try{localStorage.setItem(KEY,String(id));return true}catch{return false}}
