'use strict'
const types = {
  나무: {block:/^(?!stripped_)[a-z_]+_log$|^(?:crimson|warped)_stem$/, tier:0},
  돌: {block:/^(stone|deepslate)$/, drop:/^(cobblestone|cobbled_deepslate|stone|deepslate)$/, tier:1},
  석탄: {block:/^(deepslate_)?coal_ore$/, drop:/^coal$/, tier:1},
  철: {block:/^(deepslate_)?iron_ore$/, drop:/^raw_iron$/, tier:2},
  구리: {block:/^(deepslate_)?copper_ore$/, drop:/^raw_copper$/, tier:2},
  청금석: {block:/^(deepslate_)?lapis_ore$/, drop:/^lapis_lazuli$/, tier:2},
  금: {block:/^(deepslate_)?gold_ore$/, drop:/^raw_gold$/, tier:3},
  레드스톤: {block:/^(lit_)?(deepslate_)?redstone_ore$/, drop:/^redstone$/, tier:3},
  에메랄드: {block:/^(deepslate_)?emerald_ore$/, drop:/^emerald$/, tier:3},
  다이아: {block:/^(deepslate_)?diamond_ore$/, drop:/^diamond$/, tier:3}
}
const isDrop = (k,s)=>types[k].block.test(s)||!!types[k].drop?.test(s)
const clean = x=>String(x??'').normalize('NFC').replace(/§.|[\p{Cc}\p{Cf}]/gu,' ').trim().slice(0,100)
// 봇이 내보내는 모든 답변에서 이모티콘을 뺍니다.
const plain = x=>String(x??'').replace(/[0-9#*]\ufe0f?\u20e3/gu,'')
  .replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\u200d\ufe0f\u20e3\u{e0020}-\u{e007f}]/gu,'')
  .replace(/\((?:\^[_.]?\^;?|>[_.]?<|[ㅠㅜ]{2,}|T[_.]?T|-_+-)\)/g,'')
  .replace(/(?:\^[_.]?\^;?|[ㅠㅜ]{2,}|[:;=]-?[)(])+(?=\s|[!?.~,;]|$)/g,'')
  .replace(/(?<![A-Za-z0-9])(?:[:;=]-?[DPp]|T[_.]?T|>[_.]?<|-_+-)+(?=\s|[!?.~,;]|$)/g,'').replace(/ {2,}/g,' ').replace(/ +([!?.,])(?![가-힣A-Za-z0-9])/g,'$1').trim()
// 외부 채팅은 여기서만 명령으로 전환합니다. 호출명만으로는 작동하지 않습니다.
// 받침 없는 글자를 고쳐 치다 남은 홀소리를 합칩니다. “가져거ㅏ”는 “가져가”, “가져ㄱㅏ”는 “가져가”입니다(빠다씨 화면, 2026-12-28 10:15).
const mend=s=>s.replace(/([가-힣])ㅏ(?=\s|[!?.~]|$)/g,(v,c)=>{const k=c.charCodeAt(0)-0xAC00;return k%28||Math.floor(k%588/28)!==4?v:String.fromCharCode(0xAC00+Math.floor(k/588)*588)}).replace(/([ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ])([ㅏ-ㅣ])(?=\s|[!?.~]|$)/g,(v,a,b)=>String.fromCharCode(0xAC00+'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'.indexOf(a)*588+(b.charCodeAt(0)-0x314F)*28))
function addressed(input){
  const t=mend(clean(input))
  if(/^\\>>\s*학습(?:\s*(?:종료|상태))?\s*$/.test(t))return t.slice(1)
  if(/^>>\s*[^.>＞\s]/.test(t))return t
  return /^[.>]\s*[^.>＞\s]/.test(t)?t.slice(1).trim().replace(/(?<=[가-힣0-9])\s*[\\\]\[`|;=+₩'"ㄱ-ㅎㅏ-ㅣ]+$/,''):null // 엔터 옆 글쇠가 같이 눌린 것은 뗍니다.
}
function named(input){
  const t=clean(input)
  const direct=t.match(/^!?(?:빠다\s*봇|ppadabot|봇|광부)(?:아|야)[\s,:!~.，：]*(.+)$/i)
  if(direct)return direct[1].trim()
  const m=t.match(/^!?\s*(?:빠다\s*봇(?:아|야)?|PPADABOT(?:아|야)?|광부(?:야)?|봇(?:아|야)?)(?:$|[\s,:!~.，：]+)([\s\S]*)$/i)
  return m?m[1].trim():null
}
// 친추, 나 친추해줘, 친추 이름, 이름 친추해줘, 친추 목록, 친추 수락 이름
const ADD='(?:친추|친구\\s*추가)',PLEASE='(?:\\s*좀)?(?:\\s*(?:해\\s*줘요?|해\\s*주세요|해\\s*줄래|해라?|부탁해?|걸어\\s*줘|보내\\s*줘))?'
const pals=[
  [RegExp('^'+ADD+'\\s*(?:취소|그만)'+PLEASE+'$'),()=>({how:'cancel'})],
  [RegExp('^'+ADD+'\\s*(?:하지\\s*마(?:요|세요|라)?|안\\s*(?:해(?:요)?|할\\s*래)|말아(?:\\s*줘(?:요)?)?)$'),()=>({how:'cancel'})],
  [RegExp('^'+ADD+'\\s*(?:요청\\s*)?(?:목록|확인)$|^(?:받은\\s*)?친구\\s*요청(?:\\s*(?:목록|확인))?$'),()=>({how:'list'})],
  [RegExp('^'+ADD+'\\s*(?:요청\\s*)?수락(?:\\s*해\\s*줘)?(?:\\s+(.{1,32}))?$'),m=>({how:'accept',name:m[1]})],
  [RegExp('^(?:(?:나|저)(?:도|를|랑)?\\s*)?'+ADD+PLEASE+'$|^(?:(?:나|저|우리)(?:랑|하고)?\\s*)?친구\\s*(?:하자|할래|맺자|해\\s*줘)$'),()=>({how:'me'})],
  [RegExp('^'+ADD+'\\s+(.{1,32}?)'+PLEASE+'$'),m=>({how:'add',name:m[1]})],
  [RegExp('^(.{1,32}?)(?:님)?(?:이?랑|을|를)?\\s+'+ADD+PLEASE+'$'),m=>({how:'add',name:m[1]})]
]
function befriend(body){
  const s=body.replace(/[\s!?.~,]+$/,'')
  for(const [re,to] of pals){const m=s.match(re);if(m)return to(m)}
  return null
}
const actions={
  멈춰:'stop',멈춰줘:'stop',멈춰줘요:'stop',멈춰주세요:'stop',멈춰라:'stop',스톱:'stop',중지:'stop',그만:'stop',그만해:'stop',정지:'stop',정지해:'stop',
  상태:'status',상태알려줘:'status',뭐해:'status',지금뭐해:'status',뭐하고있어:'status',도움:'help',도움말:'help',명령어:'help',
  이리와:'come',이리와줘:'come',이리와봐:'come',여기로와:'come',와:'come',
  집:'base',집설정:'base',집지정:'base',여기가집이야:'base',여기집이야:'base',채굴장:'quarry',채굴장지정:'quarry',채굴장설정:'quarry',여기가채굴장이야:'quarry',여기채굴장이야:'quarry',
  복귀:'back',기지로가:'back',집으로가:'back',기지로돌아와:'back',돌아와:'back',돌아와줘:'back',줘:'give',건네줘:'give',
  따라와:'follow',따라와줘:'follow',따라와라:'follow',나따라와:'follow',같이와:'follow',같이와줘:'follow',나랑같이와:'follow',
  기지:'base',기지설정:'base',여기가기지야:'base',가방:'bag',가방보여줘:'bag',인벤:'bag',인벤토리:'bag',어디야:'where',어디있어:'where'
}
// 정해 둔 말이 아니어도 뜻이 분명한 말투는 알아듣습니다. 띄어쓰기와 문장 부호를 뺀 글로 견줍니다.
const TAIL='(?:줘|라|봐|요|고|니까|니깐|구|주세요|세요|렴|줄래|주라){0,4}',HEY='(?:야|좀|제발|빨리|얼른|다시|계속|이제|일단|그냥|지금|당장|어서)*'
const ways=[
  [/^(?:이제|좀|당장|야)*(?:그만(?:좀)?(?:때려|때리|싸워|싸우|패|부숴|부셔|부수|죽여)|(?:때리|싸우|패|부수|죽이|공격하)지(?:는|좀)?(?:마|말))(?:라|고|아|줘|요|세요)*$/,'stop'],
  [/^(?:이제|좀|당장)?(?:그만(?:캐|캐라|캐줘|파|가|움직여)|(?:채굴|이동|작업|따라가기)(?:을|를)?그만해줘|잠깐만|기다려줘|스탑)$/,'stop'],
  [/^(?:지금|하던거|하던|작업|이동|채굴|캐는거|따라오기|일|전부|다|좀|빨리|당장)*(?:취소|중단|중지|정지|멈춰|그만|대기)(?:해|해줘|해주세요|해라|해봐|해줄래|줘|라)?$/,'stop'],
  [/^(?:농사|밭일|수확|채굴|땅파기|굴파기|캐기)(?:을|를|은|는)?(?:이제|좀)?(?:그만|멈춰|멈추|중지|중단|취소|정지)(?:해|하고|줘|라|두고|둬)*$/,'stop'],
  [/^(?:그자리에|거기서|여기서|거기|여기|가만히|잠깐만?)(?:가만히|잠깐|좀)?(?:기다려|있어|멈춰|대기해|서있어)(?:줘|라|주세요)?$/,'stop'],
  [/^(?:이제)?(?:다시)?(?:일해|움직여|정지해제|대기해제|쉬는거그만|일어나)(?:줘|라)?$/,'resume'],
  [/^(?:지금|다시|이제|빨리|어서)?(?:기지|집|베이스)(?:에|로|으로)?(?:복귀해?|돌아가|돌아와|가|와)(?:줘|라|세요|주세요|봐)?$/,'back'],
  [/^(?:지금|다시|이제|빨리|어서|가서)*(?:채굴장|광산|채석장)(?:에|로|으로)?(?:가|돌아가|이동해|이동|와)(?:줘|라|세요|주세요|봐|자)?$/,'toquarry'],
  [/^(?:여기|여길|여기를|여기에|이곳을|이곳|현재위치를|지금위치를|이자리를)?(?:를|을|가|이)?(?:채굴장|광산|채석장)(?:을|를|으로|로|이야|이라고)?(?:여기로|여기)?(?:설정|지정|등록|저장|정해|하자|바꿔|해|이야)*(?:줘|주세요|라|봐)?$/,'quarry'],
  [/^(?:여기|여길|여기를|여기에|이곳을|이곳|현재위치를|지금위치를|이자리를)?(?:를|을|가|이)?(?:기지|집|베이스)(?:을|를|으로|로|이야|이라고)?(?:여기로|여기)?(?:설정|지정|등록|저장|정해|하자|바꿔|이야)(?:해)?(?:줘|주세요|라|봐)?$/,'base'],
  [/^(?:나한테|내게|나에게|나좀)?(?:캐온거|캔거|캐온것|자원|아이템|물건)?(?:을|를)?(?:나한테|내게|나에게)?(?:좀)?(?:전달해|건네|넘겨|가져다)?(?:줘|줘요|주라|주세요|줄래)$/,'give'],
  [/^(?:내|네|니)?(?:인벤토리|인벤|가방)(?:좀)?(?:열어|보여|알려)(?:줘|주세요|봐|줄래)?$/,'bag'],
  [/^(?:지금|현재)?(?:상태|체력|허기|뭐하는중|뭐하는중이야|뭐하니|뭐하냐)(?:좀)?(?:알려줘|보여줘|어때|몇이야)?$/,'status'],
  [/^(?:현재|지금|너)?(?:위치|좌표)(?:좀)?(?:알려줘|어디야|보여줘)$/,'where'],
  [RegExp('^'+HEY+'(?:나|날|저|나를|저를)?(?:그만따라(?:와|오|다녀|다니)|따라(?:오|다니)지(?:마|말))'+TAIL+'$'),'stop'],
  [RegExp('^'+HEY+'(?:멈춰|멈추|스톱|스탑|정지|그만|가만히?있어|움직이지마|거기서|기다려)'+HEY+'(?:해|하)?'+TAIL+'$'),'stop'],
  [RegExp('^'+HEY+'(?:나|날|저|절|나를|저를|나만|내뒤|내뒤를)?'+HEY+'(?:잘|쭉)?따라(?:와|오|다녀|다니|붙어)'+TAIL+'$'),'follow'],
  [RegExp('^'+HEY+'(?:이리|이리로|일루|일로|여기|여기로|이쪽|이쪽으로|나한테|나한테로|내쪽으로|내옆으로|내앞으로|내게|나에게|내위치로|내앞에|내옆에|나있는곳으로|이쪽으로좀)'+HEY+'(?:와|오)'+TAIL+'$|^'+HEY+'(?:와줘|와봐|오라고|오라니까|와라)$'),'come']
]
const mineAliases={원목:'나무',통나무:'나무',조약돌:'돌',돌멩이:'돌',철광석:'철',철원석:'철',석탄광석:'석탄',구리광석:'구리',구리원석:'구리',금광석:'금',금원석:'금',황금:'금',레드스톤광석:'레드스톤',청금석광석:'청금석',에메랄드광석:'에메랄드',다이아몬드:'다이아',다이아광석:'다이아',다이아몬드광석:'다이아'}
const mineNumbers={한:1,하나:1,두:2,둘:2,세:3,셋:3,네:4,넷:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9,열:10}
for(const [i,ten] of ['','열','스물','서른','마흔','쉰','예순'].entries()){
  if(!i)continue
  for(const [unit,n] of Object.entries({...mineNumbers,'':0}))if(n<10)mineNumbers[ten+unit]=10*i+n
}
Object.assign(mineNumbers,{스무:20,반세트:32,한세트:64,한셋:64,한스택:64,반스택:32,한뭉치:64})
const mineKind=[...Object.keys(types),...Object.keys(mineAliases)].join('|')
const mineAmount='(?:[0-9]+|'+Object.keys(mineNumbers).join('|')+')'
const count='(?<amount>'+mineAmount+')(?:개|블록)?(?:만|정도|쯤|를|을)?'
const bring='(?:가져와|가져다|갖다|가져|갖고와|들고와|갖다와|가져오|가져다주|가져다줘)'
const mineVerb='(?:(?:캐러|구하러|하러|따러)(?:가|가자|갔다|갔다와|가줘|가라|가봐)|(?:캐|케|따|구해|해|찾아|베어|베|잘라|모아|채굴해|파)(?:다|다가|서|고|와|오|오기)?(?:나한테|내게)?(?:'+bring+'|와|주고와)?|채굴|'+bring+')'
const mineEnding='(?:줘|줘요|주세요|줄래|주라|주렴|라|봐|보자|라니까|라고|요|줘봐|줘라|와줘|달라고|달라니까|오라고|부탁해)?'
const resource='(?<kind>'+mineKind+')(?:을|를|좀)?'
const start='^'+HEY+'(?:가서|근처에서|나한테|내게|나에게)?(?:좀)?'
const end='(?:좀|빨리|얼른)?'+mineVerb+mineEnding+'$'
const kindFirst=new RegExp(start+resource+'(?:좀)?(?:'+count+')?'+end)
const amountFirst=new RegExp(start+'(?<amount>'+mineAmount+')(?:개|블록)(?:만)?'+resource+end)
const shortOrder=new RegExp('^(?:가서|근처에서)?'+resource+'(?:'+count+')?(?:좀)?(?:줘|주세요|주라|부탁해)?$')
const verbFirst=new RegExp(start+resource+'(?:좀)?'+mineVerb+mineEnding+count+'$')
// 농사 말투. 작물 이름이 있으면 그 작물만 돌봅니다.
const crop={밀:'밀',당근:'당근',감자:'감자',비트:'비트',비트루트:'비트',사탕무:'비트',사탕수수:'사탕수수',수수:'사탕수수',선인장:'선인장',대나무:'대나무',호박:'호박',수박:'수박',코코아콩:'코코아',코코아:'코코아',스위트베리:'스위트베리',달콤한열매:'스위트베리',베리:'스위트베리',발광열매:'발광열매',글로우베리:'발광열매',버섯:'버섯',토치플라워:'토치플라워',횃불꽃:'토치플라워',피처플랜트:'피처플랜트',네더사마귀:'네더사마귀',네더와트:'네더사마귀'}
function field(s){
  if(/^(?:여기서)?기존(?:밭|농작지)(?:만|을)?(?:계속|한번)?(?:돌봐|관리해|농사해)(?:줘)?$/.test(s))return {action:'farm',crop:null,forever:!s.includes('한번'),make:false,existing:true,here:true}
  if(/^(?:여기서)?새밭만들어계속농사해줘$/.test(s))return {action:'farm',crop:null,forever:true,make:true,irrigate:true,here:true}

  const DO='(?:해|하|지어|짓|시작|좀|계속|줘|라|봐|요|고|주세요|자|기|와|서|니까|니깐|는데|구)*',once=/한번|한바퀴|1번|이번만|거두기만|수확만|까지만/.test(s),forever=!once&&/계속|알아서|자동|쭉|맨날|매일/.test(s) // “농사해”는 그만하라고 할 때까지 이어서 합니다. 한 번만 하라고 하면 한 바퀴만 돕니다.
  if(/^(?:물옆에|여기|여기에|여기다|근처에|좀|이제|새|가서)*밭(?:을|를|좀)*(?:만들|일궈|일구|갈아|가꿔|파)(?:어|고|서|가지고)*(?:농사|씨|씨앗)[가-힣]*$/.test(s))return {action:'farm',crop:null,forever,make:true,size:12}
  if(/^(?:물옆에|여기|여기에|여기다|근처에|좀|이제|새)*밭(?:을|를|도|좀|하나|한개|더|크게|작게)*(?:만들|일궈|일구|갈아|가꿔|파)(?:어|줘|라|봐|요|주세요|고|서)*$/.test(s))return {action:'farm',crop:null,forever:false,make:true,size:s.includes('크게')?24:s.includes('작게')?6:12}
  if(RegExp('^(?:이제|좀|계속|알아서|자동으로|가서|여기서|근처에서|쭉|매일|맨날|너가|네가|니가)*(?:농사일|농사|밭일|밭농사|농장일)(?:을|를|좀|일)?'+DO+'$').test(s.replace(/한번만?|한바퀴만?|이번만/,'')))return {action:'farm',crop:null,forever:!once,make:false}
  // “씨앗 캐서 심어”, “빈 밭 채워”, “밭에 빈칸 다 심어”
  if(/^(?:그럼|이제|좀|빨리|가서|풀에서|풀캐서|너가|네가|직접)*(?:밀|밭)?씨앗?(?:을|를|도|좀|더|부터)*(?:캐|구해|찾아|모아|얻어|주워|따|만들어)(?:와|가지고|고|서|다가|와서|온다음에?)*(?:좀|다|다시|밭에|빈칸에|빈밭에|빈데에?|거기에?)*(?:심|뿌려|채워)[가-힣]*$/.test(s)||/^(?:이제|좀|빨리|가서|저|이|여기)*(?:빈|비어있는|비어진|안심은|남은)?(?:밭|농장|밭고랑|경작지)(?:에|의)?(?:있는)?(?:빈|비어있는)?(?:칸|데|곳|자리|밭)?(?:을|를|에|도|좀|다|전부|모두|싹)*(?:씨앗|작물)?(?:을|를|좀|다)*(?:심|채워|메꿔|메워|채우)[가-힣]*$/.test(s)&&!/물|흙/.test(s))return {action:'farm',crop:null,forever:!once,make:false,seeds:true}
  const m=s.match(RegExp('^(?:이제|좀|계속|알아서|자동으로|가서|근처에서|다자란|다익은|익은|쭉)*('+Object.keys(crop).join('|')+'|농작물|작물|곡식|밭|씨앗|씨)(?:들)?(?:을|를|좀|전부|다|모두|계속|에)*(?:다자란거|익은거|씨앗)?(?:만|을|를|좀|전부|다)*(?:수확|거둬|거두|따|캐|심|키워|키우|재배|농사|돌봐|돌보|가꿔|가져)(?:어|해|하|지어|와|다|줘|라|봐|요|고|주세요|자|기|서|계속)*$'))
  if(!m)return m
  const k=crop[m[1]]||null,c={action:'farm',crop:k,forever:forever||!once&&/농사|키워|키우|재배|돌봐|돌보|가꿔/.test(s),make:false}
  // “캐와”, “따와”는 거둬서 가져오라는 말이라 거둔 것을 도로 다 심지 않습니다. “심어”는 심는 일입니다.
  if(/심/.test(s)&&/^(사탕수수|선인장|대나무|호박|수박|코코아|스위트베리|발광열매|버섯)$/.test(k))c.sow=true
  else if(!c.forever&&/^(사탕수수|선인장|대나무|호박|수박|스위트베리)$/.test(k))c.cut=true
  return c
}
// 싸우기, 부수기, 포털, 도구 만들기. 짧은 반말과 부탁하는 말을 함께 알아듣습니다.
const ASK='(?:줘|주라|주세요|라|라고|봐|버려|버리|봐줘|달라고|요|고|와|자|좀)*'
const foes={몬스터:null,몹:null,적:null,괴물:null,소:'소',젖소:'소',돼지:'돼지',양:'양',닭:'닭',토끼:'토끼',좀비:'좀비',허스크:'좀비',드라운드:'좀비',스켈레톤:'스켈레톤',스켈:'스켈레톤',해골:'스켈레톤',거미:'거미',크리퍼:'크리퍼',슬라임:'슬라임',마녀:'마녀',팬텀:'팬텀',약탈자:'약탈자',주민:'주민',마을주민:'주민',상인:'상인',엔더맨:'엔더맨',벌:'벌',꿀벌:'벌',늑대:'늑대',여우:'여우',염소:'염소',말:'말',박쥐:'박쥐',앵무새:'앵무새',오징어:'오징어',블레이즈:'블레이즈',가스트:'가스트',피글린:'피글린',호글린:'호글린',벡스:'벡스',골렘:'골렘',철골렘:'골렘',북극곰:'북극곰',동물:'동물',가축:'동물',날아다니는애:null,날아다니는거:null}
for(const k in {"스트레이":["stray"],"보그드":["bogged"],"파치드":["parched"],"허스크":["husk"],"드라운드":["drowned"],"익사체":["drowned"],"좀비주민":["zombie_villager","zombie_villager_v2"],"프로스트바이트":["frostbite"],"얼음좀비":["frostbite"],"위더스켈레톤":["wither_skeleton"],"동굴거미":["cave_spider"],"좀벌레":["silverfish"],"엔더마이트":["endermite"],"마그마큐브":["magma_cube"],"변명자":["vindicator"],"소환사":["evocation_illager"],"파괴수":["ravager"],"난폭한피글린":["piglin_brute"],"피글린브루트":["piglin_brute"],"좀비피글린":["zombie_pigman"],"조글린":["zoglin"],"브리즈":["breeze"],"셜커":["shulker"],"가디언":["guardian","elder_guardian"],"엘더가디언":["elder_guardian"],"워든":["warden"],"위더":["wither"],"엔더드래곤":["ender_dragon"],"드래곤":["ender_dragon"],"크리킹":["creaking"],"라마":["llama","trader_llama"],"판다":["panda"]})foes[k]=k // 스트레이, 엔더마이트처럼 하나하나 부르는 이름은 대응표(mobs.js)에 있습니다.
const foeNames=Object.keys(foes).sort((a,b)=>b.length-a.length)
const gear={곡괭이:'곡괭이',곡갱이:'곡괭이',도끼:'도끼',삽:'삽',검:'검',칼:'검',괭이:'괭이'},grades={나무:1,돌:2,철:3}
const gearWord='(나무|돌|철)?(곡괭이|곡갱이|도끼|삽|검|칼|괭이)',SOFT='(?:너가|네가|니가|직접|좀|가서|그럼|빨리|얼른|이제|알아서|스스로|일단|먼저)*'
const hit='(?:때려|때리|공격해|공격하|패|죽여|죽이|처치해|처치하|잡아|잡으|잡|싸워|싸우|물리쳐|없애|사냥해|사냥하|조져|족쳐|썰어|베어)'
function deed(s){
  let m=s.match(RegExp('^'+SOFT+'(?:저|이|그|주변|근처|앞에|옆에|여기)?(?:에)?(?:있는)?('+foeNames.join('|')+')(?:들)?(?:을|를|이랑|랑|하고|좀|다|전부|모두)*([0-9]+|한|두|세|네|다섯)?(?:마리)?(?:만|좀|다|전부)*'+hit+ASK+'$'))
  if(m)return {action:'fight',target:foes[m[1]],...(m[2]&&{n:Math.min(20,Number({한:1,두:2,세:3,네:4,다섯:5}[m[2]]||m[2]))})}
  if(RegExp('^'+SOFT+'(?:고기|식량)(?:을|를|좀)*(?:구해|구하|잡아|모아|가져)'+ASK+'$').test(s))return {action:'fight',target:'동물',n:2}
  if(RegExp('^'+SOFT+'(?:저거|쟤|저놈|저새끼|저것|이거|이놈|얘|걔|그거|저기|좀|막|같이|다|전부)*(?:을|를|좀|막)*(?:때려|때리|공격해|공격하|패|죽여|처치해|싸워|싸우|물리쳐|조져|족쳐)'+ASK+'$').test(s))return {action:'fight',target:null,look:true}
  if(RegExp('^'+SOFT+'(?:이거|이것|요거|저거|저것|그거|그것|여기|저기|거기|앞에|내앞에|내가보는|보는|이|저|그|있는|거|것|블록|블럭|벽|칸|한칸)*(?:을|를|좀|만)*(?:부숴|부셔|부수|부서|뿌셔|뿌수|깨|깨부숴|캐|파|없애|치워|철거해|제거해)'+ASK+'$').test(s)&&!/^(?:캐|파|없애|치워|깨)/.test(s.replace(RegExp('^'+SOFT),'')))return {action:'break'}
  if(RegExp('^'+SOFT+'(?:저|이|그|여기|저기|근처|있는)*(?:지옥|네더|엔더|엔드)?(?:포탈|포텔|포털|문|차원문)(?:을|를|로|에|안에|안으로|좀|한번)*(?:타|타고|들어가|들어와|들어|넘어가|넘어와|건너가|이용해|가)'+ASK+'$|^'+SOFT+'(?:지옥|네더|오버월드|지상)(?:으로|로|에)?(?:가|가자|넘어가|넘어와|들어가|와)'+ASK+'$').test(s))return {action:'portal'}
  m=s.match(RegExp('^'+SOFT+gearWord+'(?:을|를|하나|한개|1개|좀|부터|만|도)*(?:만들어|만들|제작해|제작|조합해|조합|크래프팅해)'+ASK+'$'))
  if(m)return {action:'make',tool:gear[m[2]],...(m[1]&&{tier:grades[m[1]]})}
  return null
}
// “X -18 Y 73 Z -30 부숴”, “-18 73 -30에 있는 점프맵 철거해”, “X -18 Z -30 이거 부숴”. 좌표를 말하면 보고 있지 않아도 됩니다(빠다씨, 2026-12-29 17:52).
function razeAt(body){
  const t=body.normalize('NFC').replace(/[xyzXYZ]\s*[:=]?\s*(?=-?\d)/g,' ').replace(/[(),]/g,' ').trim()
  const m=t.match(/^(?:좌표)?\s*(-?\d{1,8})\s+(-?\d{1,8})(?:\s+(-?\d{1,8}))?\s*(?:좌표)?\s*([^\d]*)$/);if(!m||m[3]!==undefined&&Math.abs(+m[2])>400)return null
  const s=m[4].replace(/[\s!?？.~，,。]+/g,'')
  if(!RegExp('^(?:에|의|에서|근처|쪽|위|위에|있는|떠|공중|이|저|그|이거|저거|그거|여기|거기|거|것|블록|블럭|구조물|점프맵|파쿠르|발판|다리|통째로|전부|모두|싹|다|좀|가서|을|를)*(?:부숴|부셔|부수|부서|뿌셔|뿌수|깨|없애|치워|철거해|철거|제거해|제거)'+ASK+'$').test(s))return null
  return {action:'break',x:+m[1],y:m[3]===undefined?null:+m[2],z:+(m[3]??m[2])}
}
// “도끼 만들어서 나무 캐와”, “나무 캐와 도끼 만들어서”처럼 도구를 곁들인 지시
const withGear=RegExp('(?:^|(?<=[^가-힣]|와|줘|라|고))'+gearWord+'(?:을|를|로|으로|부터|하나|좀)*(?:만들어서|만들어|만들고|만든다음|만든다음에|들고|갖고|가지고|챙겨서|써서|쓰고)')
function commandBody(input){
  const text=addressed(input)??clean(input)
  return named(text)??text
}
const HERE=/^(?:야|너|그럼|그냥|좀|빨리|얼른)*(?:(?:여기|이리|일로|이쪽|이쪽으로|여기로|내옆|내앞|내쪽)(?:에서|에|으로|로)?(?:와서|서)|이쪽에서|이리와|여기)(?:좀(?!비))?/
function parse(input){
  const c=plainParse(input)
  if(c.action!=='talk'&&!(c.action==='farm'&&/^\s*[.>]?\s*(여기|이쪽|내)/.test(clean(input))))return c
  // “여기서 …”는 말한 사람 곁으로 가서 하라는 뜻입니다.
  const s=commandBody(input).replace(/[\s!?？.~，,。]+/g,''),m=s.match(HERE)
  if(m&&s.length>m[0].length&&!/[?？]/.test(input)){
    const rest=plainParse(s.slice(m[0].length))
    if(['mine','farm','fight','cook','craft','make','break','portal','collect'].includes(rest.action))return {...rest,here:true}
  }
  if(/^(?:야|너|넌|지금|거기서|여기서|혼자|빠다봇)*(?:뭐|뭘|머)(?:좀)?(?:해|함|하니|하냐|하노|하고있어|하고있냐|하고있니|하고있음|하는거야|하는거냐|하는중이야|하는중|하는데)$/.test(s))return {action:'status'}
  return c
}
function plainParse(input){
  const body=commandBody(input)
  const question=/[?？]/.test(body)
  const s=body.replace(/[\s!?？.~，,。]+/g,'')
  const action=actions[s]
  if(typeof action==='string'&&(!question||['status','help','bag','where'].includes(action)))return {action}
  for(const [re,name] of ways)if((!question||['status','bag','where'].includes(name))&&re.test(s))return {action:name}
  const pal=befriend(body.replace(/？+$/,''))
  if(pal&&(!question||pal.how==='list'))return {action:'friend',...pal}
  if(question)return {action:'talk'}
  if(/^(?:탈출|갇힌곳에서나와|머리위흙한칸파고나와)(?:해|해줘|해라)?$/.test(s))return {action:'escape'}
  if(/안해|않|하지마|지마|지말|말고|말아|아니|취소|싫|하지않/.test(s))return {action:'talk'}
  if(/^(?:네가|니가|직접|가서|저기|옆에있는)*(?:침대|리스폰|스폰|부활지점)(?:를|을|에서|에|로)?(?:한번|한번만|좀|직접|가서|우클릭|눌러서|클릭해서|리스폰|스폰|부활|재생성|지점|포인트|위치|설정|지정|등록|눌러|클릭|잡아|해|줘|라|주세요|해라|하라고)+$/.test(s))return {action:'bed'}
  if(/^(?:알아서|직접|좀)*(?:생)?(?:고기|생선)(?:를|을)?(?:좀)?구워(?:서)?(?:먹어|먹자|먹으라고|먹기)?(?:줘|라|주세요)?$/.test(s))return {action:'cook',eat:s.includes('먹')}
  if(/^(?:내가|네가|니가|너가|내|네|니|여기|거기|주변|근처|바닥|떨어진|떨어뜨린|떨군|흘린|죽어서|죽고|죽은곳|죽은자리|에|있는|던진|준|거|것|템|아이템|물건|짐|드롭|좀|이거|저거|전부|모두|다|을|를)*(?:주워|줍기|주워와|주워라|주워봐|주우라고|주어|줏어|줍자|회수해|챙겨)(?:줘|와|라|봐|주세요|줘라|달라고)?$/.test(s))return {action:'collect'}
  const spotted=razeAt(body);if(spotted)return spotted
  const farm=field(s);if(farm)return farm
  const act=deed(s);if(act)return act
  const g=s.match(withGear)||s.match(RegExp('^'+gearWord+'(?:로|으로)'))
  if(g&&s.length>g[0].length){
    const rest=plainParse(s.slice(0,g.index)+s.slice(g.index+g[0].length))
    if(rest.action==='mine')return {...rest,tool:gear[g[2]],...(g[1]&&{toolTier:grades[g[1]]})}
  }
  const loot=s.match(/^(?:가서|좀|알아서|빨리)*(?:자원|광물|광석|재료)(?:을|를|좀|이나|도)*([0-9]+)?(?:개)?(?:만)?(?:캐|구해|모아|가져|채굴|캐러)[가-힣]*$/)
  if(loot)return loot[1]||/^(?:가서|좀|알아서|빨리)*재료/.test(s)?{action:'mine',kind:'철',n:Math.min(64,Number(loot[1])||8)}:{action:'mine',kind:'광물',n:999,dive:true,open:true} // “광물 캐”는 1자굴과 가지굴을 파며 보이는 광물을 다 캐라는 말입니다.
  const craft=s.replace(/^(?:너가|네가|니가|직접|좀|가서|그럼|괭이빼고)+/,'')
  const make=craft.match(/^(침대(?:바로)?옆(?:에|으로)?)?(상자|체스트|돌도구|돌도구세트|돌검|돌칼|돌곡괭이|돌도끼|돌삽)(?:을|를|한개|1개|하나|한세트|세트|4종|네가지|4가지|전부|다|만|좀|괭이빼고)*(만들어|만들고|만들어서|만들라(?:고)?|제작해|제작|조합해|설치해|놓아|놔|둬)(?:서|줘|라|줘라|주세요|와|주고|놓고|침대(?:바로)?옆에?|설치해|놔|둬|놓아|갖다놔|놓으라고|놓아줘|하라고|달라고)*$/)
  if(make){
    const item=({체스트:'상자',돌도구세트:'돌도구',돌칼:'돌검'})[make[2]]||make[2]
    return {action:'craft',item,place:item!=='상자'?false:craft.includes('침대')?true:/설치|놓|놔|둬/.test(craft)?'here':false}
  }
  // “좌표 100 64 -20으로 이동해”, “x 100 z -20 가”, “100 -20으로 와”
  const spot=body.normalize('NFC').replace(/[xyzXYZ]\s*[:=]?\s*(?=-?\d)/g,' ').replace(/[(),]/g,' ').trim().match(/^(?:좌표|이동|가|여기|저기)?\s*(-?\d{1,8})\s+(-?\d{1,8})(?:\s+(-?\d{1,8}))?\s*(?:좌표)?\s*(?:으로|로|까지|에)?\s*(?:좀|빨리)?\s*(?:이동|가|와|가자|달려|뛰어)?\s*(?:해|해줘|해주세요|줘|줄래|봐|라|주세요|와|있어)*[!.~]*$/)
  if(spot&&(spot[3]!==undefined||/이동|가|와|좌표|로|까지|달려|뛰어|[xzXZ]/.test(body)))return spot[3]!==undefined?{action:'move',x:+spot[1],y:+spot[2],z:+spot[3]}:{action:'move',x:+spot[1],y:null,z:+spot[2]}
  const xyz=body.match(/^(?:이동|좌표|가줘|가)?\s*(-?\d{1,8})[ ,]+(-?\d{1,4})[ ,]+(-?\d{1,8})\s*(?:으로|로|까지)?\s*(?:이동(?:해|해줘|해주세요)?|가|가줘|가봐|가주세요|와|와줘)?[!.]*$/)
  if(xyz)return {action:'move',x:+xyz[1],y:+xyz[2],z:+xyz[3]}
  if(/^(이동|좌표)/.test(body))return {action:'coords'}
  if(/\d[\s.,~，。!]+\d/.test(body))return {action:'talk'}
  const m=kindFirst.exec(s)||amountFirst.exec(s)||shortOrder.exec(s)||verbFirst.exec(s)
  if(!m)return {action:'talk'}
  const {kind:resource,amount}=m.groups
  const kind=mineAliases[resource]??resource
  const n=Number(mineNumbers[amount]??amount??(kind==='다이아'?1:8))
  return n>=1&&n<=640?{action:'mine',kind,n}:{action:'limit'}
}

// 관람실은 일치하는 동작 이름만 보냅니다. 게임 명령 문자열은 보내지 않습니다.
function visitorAction(input){
  const body=addressed(input)
  if(body?.startsWith('>>'))return 'restricted'
  if(!body)return classifyVisit(input)==='chat'?'chat':'prefix'
  const kind=classifyVisit(body)
  return kind==='chat'?'help':kind
}
function classifyVisit(input){
  const body=commandBody(input)
  const s=body.replace(/[\s!,.~，。]+/g,'')
  if(/^(?:좀|한번|나한테|다시)?(?:인사|인사하자|웅크려인사)(?:좀|한번)?(?:해)?(?:줘|줘요|주세요|줄래|봐|라)?$/.test(s))return 'wave'
  if(/^(?:지금|다시|한번)?(?:주변을?|주위를?|근처를?|사방을?)?(?:좀|한번)?(?:둘러봐|둘러보|살펴봐|살펴보|둘러보기|둘러봐봐|둘러봐주|둘러보고와)(?:줘|줘요|주세요|줄래|라)?$/.test(s))return 'look'
  if(/^(?:현재|지금|너)?(?:체력|허기|피|배고픔|상태)(?:은|는|가|이)?(?:어때|알려줘|얼마야|몇이야|몇남았어|얼마나남았어)?[?？]?$/.test(s))return 'status'
  const {action}=parse(input)
  if(action==='help'||action==='status')return action
  if(action!=='talk'||/^(?:전원|봇|원격|GPT)?(?:켜기|끄기|켜|꺼|종료|로그아웃|설정|재시작)$/i.test(s))return 'restricted'
  return 'chat'
}
export {visitorAction}
