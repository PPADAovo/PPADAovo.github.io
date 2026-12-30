// 현수막 무늬. 도면에는 '무늬_색'을 아래 겹부터 차례로 적습니다. 예: brown_banner, front+ss_white+ms_brown
// 봇(베틀로 무늬 넣기)과 건축실 화면(그리기)이 같은 파일을 씁니다. 그림은 게임 파일이 아니라 여기 규칙으로 직접 칠합니다.
export const DYE=['black','red','green','brown','blue','purple','cyan','light_gray','gray','pink','lime','yellow','light_blue','magenta','orange','white'] // 베드락 색 번호 차례
export const RGB={white:[249,255,254],light_gray:[157,157,151],gray:[71,79,82],black:[29,29,33],brown:[131,84,50],red:[176,46,38],orange:[249,128,29],yellow:[254,216,61],lime:[128,199,31],green:[94,124,22],cyan:[22,156,156],light_blue:[58,179,218],blue:[60,68,170],purple:[137,50,184],magenta:[199,78,189],pink:[243,139,170]}
// 무늬 이름표 → 우리말, 그리고 베틀에 함께 넣어야 하는 문양 아이템
export const PATTERN={bs:['아래 띠'],ts:['위 띠'],ls:['왼쪽 띠'],rs:['오른쪽 띠'],cs:['가운데 세로띠'],ms:['가운데 가로띠'],drs:['내려가는 빗금'],dls:['올라가는 빗금'],ss:['가는 세로줄'],cr:['엑스자'],sc:['십자'],ld:['왼쪽 위 대각'],rud:['오른쪽 위 대각'],lud:['왼쪽 아래 대각'],rd:['오른쪽 아래 대각'],vh:['왼쪽 절반'],vhr:['오른쪽 절반'],hh:['위 절반'],hhb:['아래 절반'],bl:['왼쪽 아래 네모'],br:['오른쪽 아래 네모'],tl:['왼쪽 위 네모'],tr:['오른쪽 위 네모'],bt:['아래 세모'],tt:['위 세모'],bts:['아래 톱니'],tts:['위 톱니'],mc:['가운데 원'],mr:['가운데 마름모'],bo:['테두리'],gra:['위부터 번짐'],gru:['아래부터 번짐'],
  cbo:['물결 테두리','bordure_indented_banner_pattern'],bri:['벽돌','field_masoned_banner_pattern'],cre:['크리퍼','creeper_banner_pattern'],sku:['해골','skull_banner_pattern'],flo:['꽃','flower_banner_pattern'],moj:['모장','mojang_banner_pattern'],glb:['지구','globe_banner_pattern'],pig:['돼지코','piglin_banner_pattern'],flw:['흐름','flow_banner_pattern'],gus:['돌풍','guster_banner_pattern']}
// 영상에서 겹겹이 맞춰 알아낸 무늬 묶음. 예전 도면의 art_ 이름도 이것으로 읽습니다.
export const ART={shoji:'ss_white+ms_brown',moon:'ss_light_gray+bri_black+cbo_white+bo_black+ms_black',lamp:'ss_orange+bri_red+cbo_yellow+bo_red+gra_orange+mc_yellow'}
export const MOST=6 // 베틀은 여섯 겹까지입니다.
const ONE=RegExp('^('+Object.keys(PATTERN).join('|')+')_('+DYE.join('|')+')$')
// 상태 글에서 무늬만 차례로: [['ss','white'],['ms','brown']]
export function layers(state=''){
  const out=[];for(const w of String(state).split('+')){const a=/^art_(\w+)$/.exec(w),list=a&&Object.hasOwn(ART,a[1])?ART[a[1]].split('+'):[w];for(const v of list){const m=ONE.exec(v);if(m)out.push([m[1],m[2]])}}
  return out.slice(0,MOST)
}
// 봇에게 보내는 짧은 글: ss15.ms3
export const code=l=>l.map(([p,c])=>p+DYE.indexOf(c)).join('.')
export const CODE=/^(?:[a-z]{2,3}(?:1[0-5]|[0-9]))(?:\.[a-z]{2,3}(?:1[0-5]|[0-9])){0,5}$/
export const uncode=s=>String(s||'').split('.').filter(Boolean).map(v=>{const m=/^([a-z]{2,3})(\d{1,2})$/.exec(v);return m&&Object.hasOwn(PATTERN,m[1])&&DYE[+m[2]]?[m[1],DYE[+m[2]]]:null}).filter(Boolean)
// ---- 그리기: 가로 20, 세로 40점. 한 점에서 무늬가 얼마나 덮는지(0~1). 가장자리 한 점은 .75로 부드럽게 둡니다.
const EDGE=.75,band=(v,a,b)=>v<a||v>b?0:v===a||v===b?EDGE:1
const WAVE=[9,7,6,6,4,4,2,1,1,0,0,1,1,2,4,4,2,1,1,0],DISC=[0,2,3,4,4,5]
function cover(p,x,y){
  const X=Math.min(x,19-x),Y=Math.min(y,39-y),k=y>>1
  switch(p){
    case 'ss':return [0,EDGE,1,EDGE,0][x%5];case 'ms':return band(y,17,22);case 'cs':return band(x,7,12)
    case 'ls':return x<6?1:x===6?EDGE:0;case 'rs':return cover('ls',19-x,y);case 'ts':return y<13?1:y===13?EDGE:0;case 'bs':return cover('ts',x,39-y)
    case 'bo':return X<2||Y<2?1:X===2||Y===2?EDGE:0
    case 'sc':return Math.max(band(x,8,11),band(y,18,21))
    case 'vh':return x<10?1:x===10?.5:0;case 'vhr':return cover('vh',19-x,y);case 'hh':return y<20?1:y===20?.5:0;case 'hhb':return cover('hh',x,39-y)
    case 'tl':return x>9||y>13?0:x===9||y===13?EDGE:1;case 'tr':return cover('tl',19-x,y);case 'bl':return cover('tl',x,39-y);case 'br':return cover('tl',19-x,39-y)
    case 'ld':return x<19-k?1:x===19-k?EDGE:0;case 'rud':return cover('ld',19-x,y);case 'lud':return cover('ld',x,39-y);case 'rd':return cover('ld',19-x,39-y)
    case 'drs':{const d=x-k;return d===3||d===-3?EDGE:Math.abs(d)<3?1:0};case 'dls':return cover('drs',19-x,y)
    case 'cr':{const f=d=>d===2||d===-2?EDGE:Math.abs(d)<2?1:0;return Math.max(f(x-k),f(19-x-k))}
    case 'bt':{if(y<20)return 0;const e=9-((y-19)>>1);return y===39?1:X>e?1:X===e?EDGE:0};case 'tt':return cover('bt',x,39-y)
    case 'bts':{const r=39-y,u=x%7,e=[-1,-1,0,0,1,1,2][r];if(r>6)return 0;if(r<2)return r===1&&u===6?0:1;const w=Math.min(u,5-u);return u===6||w<e?0:w===e?EDGE:1};case 'tts':return cover('bts',x,39-y)
    case 'mc':{const r=y<20?y-14:25-y;if(r<0)return 0;const e=9-DISC[r];return X<e?0:X===e||r===0?EDGE:1}
    case 'mr':{if(Y<8)return 0;const e=9-((Y-7)>>1);return X<e?0:X===e?EDGE:1}
    case 'gra':return 1-y/39;case 'gru':return y/39
    case 'cbo':{const w=WAVE[Y];return X<w?1:X===w||X===w+1&&/^(1|4|6|13|16)$/.test(Y)?EDGE:0}
    case 'bri':{const r=y%4;if(r===3)return 0;const u=(x+(y%8>3?3:0))%6;return u===5?0:r===2||r===1&&u===4?EDGE:1}
  }
  return 0
}
export const drawn=p=>!PATTERN[p]?.[1]||/^(cbo|bri)$/.test(p) // 그림처럼 생긴 무늬는 화면에 못 그리고 봇만 넣습니다.
const memo=new Map()
// 바탕색과 겹 → 20×40 RGBA
export function paint(base,list){
  const id=base+'|'+list.map(v=>v.join('_')).join('+');if(memo.has(id))return memo.get(id)
  const out=new Uint8Array(20*40*4),b=RGB[base]||RGB.white
  for(let y=0;y<40;y++)for(let x=0;x<20;x++){const c=[...b];for(const [p,d] of list){const a=cover(p,x,y),k=RGB[d];if(a)for(let i=0;i<3;i++)c[i]+=(k[i]-c[i])*a}const i=(y*20+x)*4;out.set([c[0]+.5,c[1]+.5,c[2]+.5,255],i)}
  memo.set(id,out);return out
}
export {cover}
