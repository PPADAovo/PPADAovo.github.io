// 길 스타일과 길가 꾸밈. 스타일은 해외 건축 글과 유튜버 길을 정리한 자료에서 재료와 분위기를 참고해 봇이 놓을 수 있는 블록으로 새로 짰다.
// 핀터레스트 길 사진(2026-12-31 빠다씨 계정으로 다섯 번 검색)에서는 덤불을 띄엄띄엄 뭉쳐 놓기, 바위 무더기, 턱이 있는 화단, 지붕 달린 등, 덩굴 아치, 통나무 계단 언덕길이라는 방식만 참고했다.
// 참고: gamerempire.net 15가지, sportskeeda 10가지 두 편, theglobalgaming 8가지(OneTeam, The Mythical Sausage, ZayPixel, SheraNom), lemon8 요정 정원, minecraft.net BlueNerd 조경
export const decors={
 lamp:{keep:'울타리 기둥',arm:'거는 가로등',roof:'지붕 달린 가로등',twin:'양팔 가로등',stone:'석등',low:'낮은 등',street:'도시 가로등',none:'없음'},
 side:{none:'없음',oak_fence:'참나무 울타리',spruce_fence:'가문비 울타리',dark_oak_fence:'짙은 참나무 울타리',birch_fence:'자작나무 울타리',acacia_fence:'아카시아 울타리',bamboo_fence:'대나무 울타리',cobblestone_wall:'조약돌 담장',mossy_cobblestone_wall:'이끼 돌담',stone_brick_wall:'석재 벽돌 담장',
  oak_leaves:'참나무 생울타리',spruce_leaves:'가문비 생울타리',cherry_leaves:'벚꽃 생울타리',jungle_leaves:'정글 덤불',azalea_leaves:'진달래 생울타리',flowering_azalea_leaves:'꽃 생울타리',
  clump:'둥근 덤불 무더기',boulder:'바위 무더기',bed:'턱 있는 꽃 화단',scrap:'끊긴 울타리',wild:'덤불과 바위 섞어서'},
 gate:{none:'없음',leaf:'잎 아치',wood:'나무 아치',stone:'돌 아치',torii:'붉은 문',vine:'덩굴 돌 아치',pergola:'덩굴 퍼걸러'},
 bench:{none:'없음',seat:'벤치'},
 prop:{none:'없음',hay_block:'건초 더미',pumpkin:'호박',mossy_cobblestone:'이끼 바위',cobblestone:'돌무더기'}
}
export const bareDecor={lamp:'keep',side:'none',gate:'none',bench:'none',prop:'none'}
export const validDecor=d=>!!d&&Object.keys(d).length===5&&Object.entries(decors).every(([k,o])=>Object.hasOwn(o,d[k]))

const base={curve:'corners',floor:'stone_bricks',accent:'andesite',rim:'cobblestone',verge:'grass_block',plant:'short_grass',flower:'dandelion',foot:'cobblestone',post:'spruce_fence',light:'lantern',side:'alternate',spacing:9,height:2,green:35,border:1,tile:['0'],
 stair:'stone_brick_stairs',deck:'spruce_planks',rail:'spruce_fence',foundation:'cobblestone',clearance:1,arch:1,landing:1}
const mix=['0100101','1001000','0010010','1000100','0101000'],few=['0001000','0000000','0100000','0000010'],check=['01','10'],plank=['0','0','1']
const make=(group,id,name,note,fit,line,edge,design,decor={},least=1)=>({id,group,name,note,fit,line,edge,design:{...base,...design},decor:{...bareDecor,...decor},least})
export const groups=['바닥 무늬','마을','산책·정원','숲','동양','물가','사막·황야','눈·산','도시·판타지']
// 땅과 같은 높이로 깔았을 때도 예쁜 무늬. 입체 길에서도 쓸 수 있다.
const pave=(id,name,note,fit,floor,accent,rim,tile,edge='even',line='smooth')=>make('바닥 무늬',id,name,note,fit,line,edge,{floor,accent,rim,verge:'none',plant:'none',flower:'none',tile,foot:'stone_bricks',post:'stone_brick_wall'},{lamp:'none'},3)
export const styles=[
 pave('p-check','체크 무늬 보도','두 칸짜리 체크',['plain','birch'],'polished_andesite','polished_diorite','stone_bricks',['0011','0011','1100','1100']),
 pave('p-diamond','마름모 벽돌','벽돌 사이로 이어진 마름모',['plain','rock'],'stone_bricks','bricks','polished_andesite',['00100','01010','10001','01010']),
 pave('p-herring','헤링본 마루','비스듬히 짠 나무 무늬',['taiga','birch','dark'],'spruce_planks','oak_planks','dark_oak_planks',['1100','0110','0011','1001']),
 pave('p-wave','물결 무늬','좌우로 흐르는 물결',['desert','swamp'],'smooth_sandstone','red_sandstone','sandstone',['10000','01000','00100','00010','00100','01000']),
 pave('p-dots','점박이 돌바닥','드문드문 박힌 하얀 점',['plain','cherry'],'smooth_stone','quartz_block','polished_andesite',['0000','0100','0000','0001']),
 pave('p-star','별꽃 타일','십자 꽃이 반복되는 타일',['cherry','snow'],'polished_diorite','cherry_planks','quartz_block',['000000','001000','011100','001000','000000','100001']),
 pave('p-lattice','격자 돌바닥','진한 줄로 나눈 네모 타일',['rock','plain'],'stone_bricks','deepslate_tiles','deepslate_tiles',['1111','1000','1000','1000']),
 pave('p-steps','잔디 디딤돌','잔디 사이에 놓은 디딤돌',['plain','birch','cherry'],'grass_block','smooth_stone','none',['110','110','000']),
 make('마을','medieval','중세 마을 자갈길','자갈과 조약돌을 섞은 낡은 길',['plain','rock'],'smooth','worn',{floor:'cobblestone',accent:'gravel',rim:'mossy_cobblestone',flower:'poppy',tile:mix,post:'cobblestone_wall',foot:'stone_bricks',stair:'cobblestone_stairs',spacing:10},{prop:'cobblestone'}),
 make('마을','farm','들판 마을 울타리길','흙길에 판자를 드문드문',['plain','birch'],'smooth','worn',{floor:'packed_mud',accent:'oak_planks',rim:'coarse_dirt',flower:'cornflower',tile:few,post:'oak_fence',stair:'oak_stairs',deck:'oak_planks',rail:'oak_fence',green:45},{side:'oak_fence',lamp:'low'}),
 make('마을','harvest','수확철 농장길','건초 더미와 호박이 놓인 길',['plain'],'free','worn',{floor:'coarse_dirt',accent:'packed_mud',rim:'packed_mud',flower:'orange_tulip',tile:mix,post:'spruce_fence',stair:'oak_stairs',deck:'oak_planks'},{lamp:'arm',prop:'hay_block',bench:'seat'}),
 make('마을','english','영국 골목 벽돌길','벽돌과 화강암, 튤립',['plain','birch'],'smooth','even',{floor:'bricks',accent:'granite',rim:'polished_granite',flower:'red_tulip',tile:mix,post:'dark_oak_fence',foot:'bricks',stair:'brick_stairs',deck:'bricks',foundation:'bricks',green:50},{lamp:'arm',side:'oak_leaves'}),
 make('마을','market','장터 큰길','무늬를 넣은 넓은 돌길',['plain','desert'],'straight','flare',{floor:'stone_bricks',accent:'chiseled_stone_bricks',rim:'polished_andesite',verge:'none',tile:['000','010','000'],foot:'stone_bricks',post:'stone_brick_wall',side:'both',spacing:8},{lamp:'arm',bench:'seat',prop:'hay_block'},5),
 make('마을','flowerbed','꽃 화단 마을길','돌턱 화단이 양옆에 이어진 길',['plain','birch','cherry'],'smooth','even',{floor:'cobblestone',accent:'stone_bricks',rim:'stone_bricks',flower:'pink_tulip',plant:'oxeye_daisy',green:0,tile:mix,post:'spruce_fence',foot:'stone_bricks',stair:'cobblestone_stairs',deck:'spruce_planks',spacing:11},{lamp:'roof',side:'bed',bench:'seat'},3),
 make('마을','avenue','벽돌 마을 큰길','양팔 가로등이 늘어선 벽돌길',['plain','rock'],'smooth','flare',{floor:'bricks',accent:'granite',rim:'stone_bricks',flower:'poppy',green:30,tile:mix,post:'spruce_fence',foot:'stone_bricks',stair:'brick_stairs',deck:'bricks',foundation:'bricks',spacing:12},{lamp:'twin',side:'clump'},5),

 make('산책·정원','flower','꽃밭 산책길','꽃 생울타리와 잎 아치',['plain','birch'],'wave','even',{floor:'packed_mud',accent:'mossy_cobblestone',rim:'mossy_cobblestone',border:2,flower:'pink_tulip',green:70,tile:mix,post:'oak_fence',stair:'oak_stairs',deck:'oak_planks',rail:'oak_fence'},{lamp:'low',side:'flowering_azalea_leaves',gate:'leaf'}),
 make('산책·정원','blossom','벚꽃 산책로','분홍 생울타리와 벤치',['cherry'],'smooth','flare',{floor:'polished_diorite',accent:'cherry_planks',rim:'cherry_planks',flower:'pink_tulip',plant:'oxeye_daisy',green:45,tile:few,post:'cherry_fence',foot:'polished_diorite',stair:'cherry_stairs',deck:'cherry_planks',rail:'cherry_fence',foundation:'stone_bricks'},{lamp:'arm',side:'cherry_leaves',gate:'leaf',bench:'seat'}),
 make('산책·정원','park','공원 벽돌 산책로','벤치와 화단이 있는 길',['plain','birch'],'smooth','flare',{floor:'bricks',accent:'polished_granite',rim:'smooth_stone',flower:'white_tulip',plant:'dandelion',green:55,border:2,tile:check,post:'dark_oak_fence',foot:'smooth_stone',stair:'brick_stairs',deck:'bricks',foundation:'bricks',side:'both'},{lamp:'street',side:'oak_leaves',bench:'seat'}),
 make('산책·정원','white','하얀 정원길','석영과 하얀 꽃, 돌 아치',['plain','cherry'],'straight','flare',{floor:'polished_diorite',accent:'quartz_block',rim:'quartz_block',flower:'lily_of_the_valley',plant:'white_tulip',green:60,tile:check,post:'birch_fence',foot:'quartz_block',stair:'quartz_stairs',deck:'quartz_block',rail:'birch_fence',foundation:'stone_bricks'},{lamp:'stone',side:'azalea_leaves',gate:'stone'}),
 make('산책·정원','lake','호숫가 벤치길','쉬어 가는 나무 산책로',['birch','plain'],'smooth','even',{floor:'spruce_planks',accent:'oak_planks',rim:'coarse_dirt',flower:'blue_orchid',green:50,tile:plank,post:'spruce_fence',foot:'spruce_planks',stair:'spruce_stairs',clearance:1,arch:0},{lamp:'arm',bench:'seat'}),
 make('산책·정원','natural','자연스러운 흙길','풀이 섞인 흙길과 덤불, 바위',['plain','birch','taiga'],'smooth','worn',{floor:'coarse_dirt',accent:'grass_block',rim:'packed_mud',plant:'short_grass',flower:'dandelion',green:45,tile:['0010000','0000001','1000000','0000100','0100000'],post:'oak_fence',foot:'cobblestone',stair:'oak_stairs',deck:'oak_planks',rail:'oak_fence',spacing:12},{lamp:'roof',side:'wild'},2),
 make('산책·정원','pergola','퍼걸러 정원길','덩굴 지붕 아래로 걷는 길',['plain','birch','cherry'],'straight','even',{floor:'packed_mud',accent:'stone_bricks',rim:'mossy_cobblestone',flower:'allium',plant:'white_tulip',green:40,tile:check,post:'oak_fence',foot:'stone_bricks',stair:'oak_stairs',deck:'oak_planks',rail:'oak_fence'},{lamp:'low',side:'bed',gate:'pergola',bench:'seat'},2),
 make('산책·정원','checker','바둑판 꽃길','흙과 조약돌이 번갈아 나오는 길',['plain','birch'],'smooth','worn',{floor:'coarse_dirt',accent:'cobblestone',rim:'cobblestone',flower:'red_tulip',plant:'white_tulip',green:80,border:2,tile:check,post:'oak_fence',foot:'cobblestone',stair:'cobblestone_stairs',deck:'oak_planks',rail:'oak_fence'},{lamp:'arm',side:'clump'}),

 make('숲','cottage','코티지 가문비길','회백토와 고사리, 이끼 돌',['taiga'],'smooth','worn',{floor:'coarse_dirt',accent:'podzol',rim:'mossy_cobblestone',verge:'podzol',plant:'fern',flower:'lily_of_the_valley',green:60,tile:mix,foot:'mossy_cobblestone',stair:'spruce_stairs',foundation:'cobblestone'},{lamp:'low',side:'spruce_leaves'}),
 make('숲','fairy','요정 숲길','버섯불과 잎 아치',['dark'],'wave','worn',{floor:'coarse_dirt',accent:'dark_oak_planks',rim:'podzol',verge:'moss_block',plant:'allium',flower:'azure_bluet',green:50,tile:few,post:'dark_oak_fence',light:'shroomlight',foot:'dark_oak_planks',stair:'dark_oak_stairs',deck:'dark_oak_planks',rail:'dark_oak_fence'},{side:'flowering_azalea_leaves',gate:'leaf'}),
 make('숲','ruin','이끼 낀 유적길','부서진 듯 이끼 낀 석재',['dark','swamp','birch'],'free','worn',{floor:'mossy_stone_bricks',accent:'cobblestone',rim:'mossy_cobblestone',verge:'moss_block',plant:'fern',flower:'none',tile:mix,post:'cobblestone_wall',foot:'mossy_cobblestone',stair:'mossy_stone_brick_stairs',deck:'mossy_stone_bricks',rail:'cobblestone_wall',foundation:'mossy_stone_bricks'},{lamp:'stone',prop:'mossy_cobblestone',gate:'stone'}),
 make('숲','overgrown','덩굴에 덮인 옛길','이끼와 풀이 파고든 돌길과 덩굴 아치',['dark','birch','swamp'],'free','worn',{floor:'mossy_cobblestone',accent:'moss_block',rim:'mossy_stone_bricks',verge:'moss_block',plant:'fern',flower:'azure_bluet',green:55,tile:['0110100','1001000','0010011','1000100'],post:'cobblestone_wall',foot:'mossy_cobblestone',stair:'mossy_stone_brick_stairs',deck:'mossy_stone_bricks',rail:'cobblestone_wall',foundation:'mossy_stone_bricks'},{lamp:'stone',side:'wild',gate:'vine'}),
 make('숲','jungle','정글 탐험길','정글 판자와 우거진 덤불',['birch'],'wave','worn',{floor:'jungle_planks',accent:'coarse_dirt',rim:'mossy_cobblestone',plant:'fern',flower:'none',green:70,tile:mix,post:'jungle_fence',foot:'mossy_cobblestone',stair:'jungle_stairs',deck:'jungle_planks',rail:'jungle_fence'},{lamp:'arm',side:'jungle_leaves'}),
 make('숲','birchwood','자작나무 숲 판자길','밝은 판자와 들꽃',['birch'],'smooth','even',{floor:'birch_planks',accent:'packed_mud',rim:'coarse_dirt',flower:'oxeye_daisy',green:55,tile:plank,post:'birch_fence',foot:'cobblestone',stair:'birch_stairs',deck:'birch_planks',rail:'birch_fence'},{lamp:'arm',side:'birch_fence'}),

 make('동양','zen','일본 정원 자갈길','자갈과 이끼, 석등',['cherry','plain'],'wave','even',{floor:'gravel',accent:'andesite',rim:'mossy_cobblestone',verge:'moss_block',plant:'fern',flower:'azure_bluet',green:25,tile:few,post:'bamboo_fence',foot:'andesite',stair:'andesite_stairs',deck:'spruce_planks'},{lamp:'stone',side:'bamboo_fence'}),
 make('동양','shrine','붉은 문 참배길','길을 따라 선 붉은 문',['cherry','taiga'],'straight','even',{floor:'stone_bricks',accent:'polished_andesite',rim:'mossy_stone_bricks',verge:'moss_block',plant:'fern',flower:'none',green:30,tile:['010','000'],foot:'stone_bricks',stair:'stone_brick_stairs',deck:'stone_bricks',foundation:'stone_bricks'},{lamp:'stone',gate:'torii'}),
 make('동양','sakura','벚꽃 계단 참배길','나무 계단과 붉은 문, 벚꽃 덤불',['cherry'],'terrain','worn',{floor:'packed_mud',accent:'cherry_planks',rim:'moss_block',verge:'moss_block',plant:'pink_tulip',flower:'pink_tulip',green:50,tile:few,post:'spruce_fence',foot:'cobblestone',stair:'spruce_stairs',deck:'spruce_planks',landing:2},{lamp:'roof',side:'clump',gate:'torii'},2),
 make('동양','hanok','한옥 마을 돌담길','흙길 양옆의 낮은 돌담',['plain','birch'],'smooth','even',{floor:'packed_mud',accent:'polished_andesite',rim:'andesite',flower:'cornflower',green:30,tile:few,post:'dark_oak_fence',foot:'andesite',stair:'andesite_stairs',deck:'dark_oak_planks',rail:'dark_oak_fence',foundation:'andesite'},{lamp:'arm',side:'cobblestone_wall'}),
 make('동양','bamboo','대나무 오솔길','대나무 판자와 울타리',['birch','swamp'],'wave','even',{floor:'bamboo_planks',accent:'gravel',rim:'gravel',verge:'podzol',plant:'fern',flower:'none',tile:plank,post:'bamboo_fence',foot:'bamboo_planks',stair:'bamboo_stairs',deck:'bamboo_planks',rail:'bamboo_fence'},{lamp:'low',side:'bamboo_fence',gate:'wood'}),

 make('물가','pier','부두 판자길','난간과 등이 있는 나무 부두',['desert','swamp'],'straight','even',{floor:'spruce_planks',accent:'oak_planks',rim:'dark_oak_planks',verge:'none',tile:plank,foot:'dark_oak_planks',stair:'spruce_stairs',arch:0,clearance:1},{lamp:'arm',side:'spruce_fence'}),
 make('물가','marsh','늪지 나무 다리길','맹그로브 판자를 이은 길',['swamp'],'wave','worn',{floor:'mangrove_planks',accent:'mud_bricks',rim:'packed_mud',verge:'moss_block',plant:'fern',flower:'blue_orchid',green:35,tile:plank,post:'mangrove_fence',foot:'mangrove_planks',stair:'mangrove_stairs',deck:'mangrove_planks',rail:'mangrove_fence',arch:0},{lamp:'low'}),
 make('물가','ocean','바닷빛 프리즈머린길','바다 랜턴이 비추는 길',['desert'],'smooth','flare',{floor:'prismarine_bricks',accent:'prismarine',rim:'quartz_block',verge:'none',light:'sea_lantern',tile:mix,post:'birch_fence',foot:'prismarine_bricks',stair:'prismarine_brick_stairs',deck:'prismarine_bricks',rail:'birch_fence',foundation:'prismarine'},{lamp:'keep'}),

 make('사막·황야','oasis','사막 마을 사암길','사암과 자작나무, 마른 덤불',['desert'],'smooth','worn',{floor:'smooth_sandstone',accent:'birch_planks',rim:'sandstone',verge:'sand',plant:'dead_bush',flower:'none',green:18,tile:few,post:'oak_fence',foot:'sandstone',stair:'sandstone_stairs',deck:'smooth_sandstone',rail:'birch_fence',foundation:'sandstone'},{lamp:'low',prop:'none'}),
 make('사막·황야','west','서부 개척길','붉은 사암과 울타리',['desert','rock'],'free','worn',{floor:'smooth_red_sandstone',accent:'red_sandstone',rim:'terracotta',verge:'red_sand',plant:'dead_bush',flower:'none',green:18,tile:mix,post:'spruce_fence',foot:'red_sandstone',stair:'red_sandstone_stairs',deck:'smooth_red_sandstone',foundation:'red_sandstone'},{lamp:'arm',side:'spruce_fence',prop:'hay_block'}),
 make('사막·황야','savanna','사바나 길','아카시아 판자를 섞은 흙길',['plain','desert'],'smooth','worn',{floor:'packed_mud',accent:'acacia_planks',rim:'coarse_dirt',flower:'orange_tulip',green:45,tile:mix,post:'acacia_fence',foot:'acacia_planks',stair:'acacia_stairs',deck:'acacia_planks',rail:'acacia_fence'},{lamp:'arm',side:'acacia_fence'}),

 make('눈·산','snow','눈 궁전길','눈과 섬록암의 하얀 길',['snow'],'straight','flare',{floor:'polished_diorite',accent:'snow_block',rim:'smooth_stone',verge:'none',tile:check,foot:'polished_diorite',post:'stone_brick_wall',stair:'diorite_stairs',deck:'stone_bricks',rail:'stone_brick_wall',foundation:'stone_bricks'},{lamp:'stone',gate:'stone'}),
 make('눈·산','lodge','눈밭 통나무길','가문비 판자와 낮은 등',['snow','taiga'],'smooth','worn',{floor:'spruce_planks',accent:'gravel',rim:'cobblestone',verge:'none',tile:mix,foot:'spruce_planks',stair:'spruce_stairs'},{lamp:'low',side:'spruce_fence'}),
 make('눈·산','climb','산길 돌계단','지형을 따라 오르는 돌길',['rock'],'terrain','worn',{floor:'cobblestone',accent:'smooth_stone',rim:'andesite',verge:'none',tile:mix,post:'cobblestone_wall',foot:'cobblestone',stair:'cobblestone_stairs',deck:'stone_bricks',rail:'cobblestone_wall',landing:2},{lamp:'stone',prop:'cobblestone'}),
 make('눈·산','logstair','통나무 계단 언덕길','언덕을 따라 오르는 나무 계단과 등',['rock','taiga','plain'],'terrain','even',{floor:'packed_mud',accent:'spruce_planks',rim:'coarse_dirt',plant:'fern',flower:'none',green:40,tile:few,post:'spruce_fence',foot:'cobblestone',stair:'spruce_stairs',deck:'spruce_planks',rail:'spruce_fence',landing:2,spacing:8},{lamp:'roof',side:'scrap'},2),

 make('도시·판타지','sidewalk','현대 도시 보도','밝은 보도블록과 가로수',['plain'],'straight','even',{floor:'light_gray_concrete',accent:'smooth_stone',rim:'white_concrete',flower:'white_tulip',green:20,tile:check,foot:'smooth_stone',post:'stone_brick_wall',stair:'andesite_stairs',deck:'stone_bricks',rail:'stone_brick_wall',foundation:'stone_bricks',side:'both',spacing:10},{lamp:'street',side:'azalea_leaves',bench:'seat'}),
 make('도시·판타지','road','차도','회색 도로와 인도 턱',['plain'],'straight','even',{floor:'gray_concrete',accent:'white_concrete',rim:'smooth_stone',verge:'none',tile:['0'],foot:'smooth_stone',post:'stone_brick_wall',stair:'andesite_stairs',deck:'stone_bricks',rail:'stone_brick_wall',foundation:'stone_bricks',side:'both',spacing:12},{lamp:'street'},7),
 make('도시·판타지','end','엔드 도시길','엔드 돌과 퍼퍼',['nether'],'straight','even',{floor:'end_stone_bricks',accent:'purpur_block',rim:'purpur_block',verge:'none',light:'sea_lantern',tile:few,foot:'purpur_block',post:'birch_fence',stair:'end_stone_brick_stairs',deck:'end_stone_bricks',rail:'birch_fence',foundation:'end_stone_bricks'},{lamp:'keep'}),
 make('도시·판타지','fortress','네더 요새길','네더 벽돌과 영혼 랜턴',['nether'],'smooth','worn',{floor:'polished_blackstone',accent:'nether_bricks',rim:'nether_bricks',verge:'none',light:'soul_lantern',tile:mix,foot:'nether_bricks',post:'nether_brick_fence',stair:'nether_brick_stairs',deck:'nether_bricks',rail:'nether_brick_fence',foundation:'nether_bricks'},{lamp:'arm',prop:'cobblestone'})
]
// 차도는 폭에 맞춰 가운데 점선을 긋는다.
export function fitted(style,width){
 if(style.id!=='road'||width<5||width>10)return style.design
 const dash=Array.from({length:width},(_,i)=>i===Math.floor(width/2)?'1':'0').join(''),none='0'.repeat(width)
 return {...style.design,tile:[dash,dash,none,none]}
}

// ---- 길가 꾸밈 ----
const key=(x,z)=>x+','+z,near8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],near4=near8.slice(0,4)
const dirName={'1,0':'right','-1,0':'left','0,1':'front','0,-1':'back'}
const soft=/^(short_grass|fern|dandelion|poppy|cornflower|oxeye_daisy|allium|azure_bluet|blue_orchid|.*_tulip|lily_of_the_valley|dead_bush)$/
const noise=(a,b)=>((Math.imul(a,73856093)^Math.imul(b,19349663))>>>0)%100
const family=n=>/cherry/.test(n)?'cherry':/spruce/.test(n)?'spruce':/dark_oak/.test(n)?'dark_oak':/jungle/.test(n)?'jungle':'oak'
const bush=d=>/cherry/.test(d.post+d.accent+d.deck)?'cherry_leaves':/spruce|snow/.test(d.stair+d.floor)?'spruce_leaves':/jungle/.test(d.post)?'jungle_leaves':d.floor==='moss_block'||/mossy/.test(d.floor)?'azalea_leaves':'oak_leaves'
const wood=d=>['cherry','spruce','dark_oak','jungle','oak'].find(w=>[d.post,d.deck,d.stair].some(n=>n.startsWith(w+'_')))||'oak'
// columns는 'x,z' → 칸 목록(절대 높이), core는 'x,z' → {y,wet,part}. path는 획마다의 중심선이다. 땅이 확실한 곳에만 놓는다.
export function decorate({columns,core,paths,land,decor,design}){
 const checks=[],used=new Set(),lit=[],out={lamps:0,gates:0,benches:0,seats:0,checks}
 if(!validDecor(decor))return out
 const spot=(x,z)=>x>=0&&z>=0&&x<128&&z<128?land[x+z*128]:null
 // 길 바로 곁 한 줄
 const ring=new Map()
 for(const [k,c] of core){
  const [x,z]=k.split(',').map(Number)
  for(const [i,[dx,dz]] of near8.entries()){
   const q=key(x+dx,z+dz)
   if(core.has(q))continue
   const was=ring.get(q)
   if(!was||i<4&&!was.side||i<4===was.side&&c.y>was.y)ring.set(q,{x:x+dx,z:z+dz,y:c.y,side:i<4,wet:c.wet||!!was?.wet})
   else if(c.wet)was.wet=true
  }
 }
 // 길머리와 길끝은 막지 않는다. 앞이 다른 길로 이어지면 저절로 길 칸이 된다.
 const open=new Set()
 for(const p of paths){
  const n=p.length-1
  for(const [e,b] of [[p[0],p[Math.min(4,n)]],[p[n],p[Math.max(0,n-4)]]]){
   const dx=e.x-b.x,dz=e.z-b.z,l=Math.hypot(dx,dz)||1
   for(const [k,r] of ring){const u=r.x-e.x,v=r.z-e.z;if(Math.hypot(u,v)<12&&(u*dx+v*dz)/l>.4)open.add(k)}
  }
 }
 const push=(x,y,z,b,state='')=>{const k=key(x,z);if(!columns.has(k))columns.set(k,[]);const col=columns.get(k);if(!col.some(c=>c[1]===y))col.push([x,y,z,b,state,0,'seen',''])}
 // 설 자리의 첫 빈칸. 다른 꾸밈, 다리 난간, 가로등, 모르는 땅이면 null
 function stand(r,apply){
  const k=key(r.x,r.z),t=spot(r.x,r.z)
  if(used.has(k)||r.wet||!t||t.kind!=='land')return null
  const col=columns.get(k),hard=col?.filter(c=>!soft.test(c[3]))||[]
  if(hard.some(c=>/fence|wall|lantern|light|glowstone|leaves|stairs/.test(c[3])))return null
  const top=hard.length?Math.max(...hard.map(c=>c[1])):t.y
  if(top>r.y||top<r.y-1||hard.length>1&&top===r.y&&col.some(c=>c[1]>r.y&&!soft.test(c[3])))return null
  if(apply){
   used.add(k)
   if(col)columns.set(k,hard);else checks.push([r.x,r.z,t.y,t.kind])
   // 길섶이 없으면 길과 같은 높이로 받침을 놓아 꾸밈이 땅에 묻혀 보이지 않게 한다.
   if(top<r.y)push(r.x,r.y,r.z,design.rim!=='none'?design.rim:design.foot)
  }
  return r.y+1
 }
 const inward=r=>near4.find(([dx,dz])=>core.has(key(r.x+dx,r.z+dz)))
 // 축과 나란하고 평평한 구간에서만 아치와 벤치를 놓는다.
 const flat=(p,i,n=2)=>{
  if(i-n<0||i+n>=p.length)return null
  const a=p[i-n],b=p[i+n],dx=Math.sign(b.x-a.x),dz=Math.sign(b.z-a.z)
  if(!dx===!dz)return null
  for(let j=i-n;j<=i+n;j++)if(p[j].y!==p[i].y||p[j].wet||(dx?p[j].z!==p[i].z:p[j].x!==p[i].x))return null
  return [dx,dz]
 }
 const beside=(p,i,sx,sz)=>{for(let n=1;n<13;n++){const x=p[i].x+sx*n,z=p[i].z+sz*n,k=key(x,z);if(!core.has(k))return ring.has(k)?{...ring.get(k),y:p[i].y,far:n}:null}return null}
 const seek=(p,i,room,fn)=>{for(let d=0;d<=room;d++)for(const j of d?[i-d,i+d]:[i])if(j>=0&&j<p.length&&fn(j))return true;return false}

 if(decor.gate!=='none')for(const p of paths){
  const every=decor.gate==='torii'?9:26,last=p.length-4
  // 퍼걸러는 다섯 칸을 이어 덮는다. 기둥 넷과 들보, 위에 얹은 덩굴.
  let crown=decor.gate
  if(crown==='pergola'){
   const was=out.gates
   for(let i=6;i<p.length-6;i+=18)seek(p,i,5,j=>{
    const d=flat(p,j,3)
    if(!d)return false
    const [nx,nz]=[-d[1],d[0]],w=wood(design),y=p[j].y,rows=[-2,-1,0,1,2].map(n=>[beside(p,j+n,nx,nz),beside(p,j+n,-nx,-nz),p[j+n]])
    if(rows.some(([a,b])=>!a||!b||a.far+b.far>11||a.far!==rows[0][0].far||b.far!==rows[0][1].far))return false
    const posts=[rows[0][0],rows[0][1],rows[4][0],rows[4][1]]
    if(posts.some(r=>stand(r)===null)||rows.some(([a,b])=>[a,b].some(r=>{const t=spot(r.x,r.z);return !t||t.kind==='blocked'||t.y>y+1})))return false
    for(const r of posts){const from=stand(r,true);for(let h=from;h<=y+4;h++)push(r.x,h,r.z,w+'_log')}
    for(const [n,[a,b,c]] of rows.entries()){
     if(n&&n<4)for(const r of [a,b])push(r.x,y+4,r.z,w+'_fence')
     const span=[];for(let m=-b.far+1;m<a.far;m++)span.push([c.x+nx*m,c.z+nz*m])
     if(n%2===0)for(const [x,z] of span)push(x,y+4,z,w+'_fence')
     for(const [x,z] of [...n%2?[]:span,[a.x,a.z],[b.x,b.z]])if(noise(x,z)<62)push(x,y+5,z,bush(design))
     if(n===2&&design.light!=='none'){const [x,z]=span[span.length>>1];push(x,y+3,z,/^(soul_)?lantern$/.test(design.light)?design.light:'lantern','hanging')}
    }
    out.gates++;return true
   })
   if(out.gates>was)continue
   crown='leaf' // 곧은 데가 없는 길에는 퍼걸러 대신 잎 아치를 세운다.
  }
  for(let i=3;i<=last;i=i+every>last&&i<last-8?last:i+every)seek(p,i,3,j=>{
   const d=flat(p,j,1)
   if(!d)return false
   const [nx,nz]=[-d[1],d[0]],a=beside(p,j,nx,nz),b=beside(p,j,-nx,-nz),y=p[j].y
   if(!a||!b||a.far+b.far>13||stand(a)===null||stand(b)===null)return false
   const kind=crown,w=wood(design),high=kind==='torii'?y+5:y+4
   const span=[];for(let n=-b.far;n<=a.far;n++)span.push([p[j].x+nx*n,p[j].z+nz*n,n])
   if(span.some(([x,z])=>{const t=spot(x,z);return !t||t.kind==='blocked'||t.y>y+1}))return false
   const post=kind==='torii'?'red_nether_bricks':kind==='vine'?'mossy_stone_bricks':kind==='stone'?'stone_brick_wall':w+'_log'
   for(const r of [a,b]){const from=stand(r,true);for(let h=from;h<=high;h++)push(r.x,h,r.z,post)}
   const inner=span.slice(1,-1)
   if(kind==='torii'){
    for(const [x,z] of inner)push(x,y+4,z,'red_nether_bricks')
    const wide=[...span];for(const [r,n] of [[a,a.far+1],[b,-b.far-1]]){const x=p[j].x+nx*n,z=p[j].z+nz*n,t=spot(x,z);if(r&&t&&t.kind!=='blocked'&&t.y<y+5)wide.push([x,z,n])}
    for(const [x,z] of wide){if(!spot(x,z))continue;const k=key(x,z);if(!columns.has(k)){const t=spot(x,z);checks.push([x,z,t.y,t.kind])}push(x,y+6,z,'nether_bricks')}
   }else{
    const top=kind==='leaf'?design.verge==='none'||!/leaves/.test(decor.side)?family(w+'_')+'_leaves':decor.side:kind==='stone'?'stone_bricks':kind==='vine'?'mossy_stone_bricks':w+'_planks'
    for(const [x,z] of span)push(x,y+5,z,/dark_oak_leaves/.test(top)?'oak_leaves':top)
    // 돌 아치를 덩굴이 타고 넘는 모양
    if(kind==='vine'){for(const [x,z] of span)if(noise(x,z)<70)push(x,y+6,z,bush(design));for(const r of [a,b]){const [dx,dz]=inward(r)||[0,0];if(dx||dz)push(r.x+dx,y+4,r.z+dz,'stone_bricks')}}
    if(kind==='leaf')for(const r of [a,b]){const [dx,dz]=inward(r)||[0,0];if(dx||dz)push(r.x+dx,y+4,r.z+dz,/dark_oak_leaves/.test(top)?'oak_leaves':top)}
    if(design.light!=='none'){const [x,z]=span[Math.floor(span.length/2)];push(x,y+4,z,/lantern$/.test(design.light)&&design.light!=='sea_lantern'?design.light:'lantern','hanging')}
   }
   out.gates++;return true
  })
 }
 // 길을 등지지 않는 의자. 곧은 곳이면 둘을 나란히, 굽은 곳이면 하나만 놓는다.
 if(decor.bench!=='none')for(const [n,p] of paths.entries())for(let i=9,s=n%2?1:-1;i<p.length-4;i+=18,s=-s)seek(p,i,5,j=>{
  const a=p[Math.max(0,j-2)],b=p[Math.min(p.length-1,j+2)],[ax,az]=Math.abs(b.x-a.x)>=Math.abs(b.z-a.z)?[1,0]:[0,1],nx=-az*s,nz=ax*s
  const r=beside(p,j,nx,nz)
  if(!r||r.y!==ring.get(key(r.x,r.z)).y||!core.has(key(r.x-nx,r.z-nz))||open.has(key(r.x,r.z))||stand(r)===null)return false
  const seat=/_planks$/.test(design.deck)&&design.stair.startsWith(design.deck.replace('_planks',''))?design.stair:'spruce_stairs'
  const pair=[1,-1].map(m=>ring.get(key(r.x+ax*m,r.z+az*m))).find(q=>q&&q.y===r.y&&core.has(key(q.x-nx,q.z-nz))&&!open.has(key(q.x,q.z))&&stand(q)!==null)
  for(const q of [r,pair])if(q){push(q.x,stand(q,true),q.z,seat,dirName[nx+','+nz]+'+bottom');out.seats++}
  out.benches++;return true
 })
 if(!['keep','none'].includes(decor.lamp)&&design.light!=='none'){
  let s=1
  for(const p of paths)for(let i=2,n=0;i<p.length-1;i+=design.spacing+[0,1,-1][n++%3]){ // 간격을 조금씩 달리해 자연스럽게 놓는다.
   const signs=design.side==='both'?[1,-1]:design.side==='left'?[-1]:design.side==='right'?[1]:[s=-s]
   for(const sign of signs)seek(p,i,3,j=>{
    const a=p[Math.max(0,j-1)],b=p[Math.min(p.length-1,j+1)],dx=b.x-a.x,dz=b.z-a.z
    const [nx,nz]=Math.abs(dx)>=Math.abs(dz)?[0,Math.sign(dx)||1]:[-Math.sign(dz),0]
    const r=beside(p,j,nx*sign,nz*sign)
    if(!r||r.wet||r.y!==p[j].y&&Math.abs(r.y-p[j].y)>1||lit.some(q=>q.y===sign&&Math.hypot(q.x-r.x,q.z-r.z)<4||Math.hypot(q.x-r.x,q.z-r.z)<2))return false
    const from=stand(r)
    if(from===null)return false
    const to=inward(r),kind=decor.lamp
    if(/^(arm|roof|twin)$/.test(kind)&&!to)return false
    // 양팔은 길 바깥쪽에도 등을 걸 자리가 있을 때만
    const back=kind==='twin'&&[r.x-to[0],r.z-to[1]],yard=back&&spot(...back)
    if(back&&(!yard||yard.kind!=='land'||yard.y>r.y+1||core.has(key(...back))||columns.has(key(...back))))return false
    stand(r,true);lit.push({x:r.x,z:r.z,y:sign})
    const glow=design.light
    if(kind==='arm'){
     for(let h=from;h<=r.y+4;h++)push(r.x,h,r.z,design.post)
     push(r.x+to[0],r.y+4,r.z+to[1],design.post);push(r.x+to[0],r.y+3,r.z+to[1],glow,'hanging')
    }else if(kind==='roof'||kind==='twin'){
     // 돌 받침 위에 기둥을 세우고 등 위를 나무 지붕으로 덮는다.
     const hang=/^(soul_)?lantern$/.test(glow)?glow:'lantern',lid=wood(design)+'_slab',arms=[to,...back?[[-to[0],-to[1]]]:[]]
     push(r.x,from,r.z,/_fence|_wall/.test(design.foot)?'cobblestone':design.foot);for(let h=from+1;h<=r.y+4;h++)push(r.x,h,r.z,design.post)
     push(r.x,r.y+5,r.z,lid,'bottom')
     for(const [dx,dz] of arms){push(r.x+dx,r.y+4,r.z+dz,design.post);push(r.x+dx,r.y+3,r.z+dz,hang,'hanging');push(r.x+dx,r.y+5,r.z+dz,lid,'bottom')}
     if(back)checks.push([...back,yard.y,yard.kind])
    }else if(kind==='stone'){
     push(r.x,from,r.z,'cobblestone_wall');push(r.x,from+1,r.z,/^(soul_)?lantern$/.test(glow)?'glowstone':glow);push(r.x,from+2,r.z,'stone_brick_slab','bottom')
    }else if(kind==='low'){push(r.x,from,r.z,wood(design)+'_log');push(r.x,from+1,r.z,glow)
    }else{for(let h=from;h<from+4;h++)push(r.x,h,r.z,'stone_brick_wall');push(r.x,from+4,r.z,'sea_lantern');push(r.x,from+5,r.z,'smooth_stone_slab','bottom')}
    out.lamps++;return true
   })
  }
 }
 if(decor.prop!=='none')for(const [n,p] of paths.entries())for(let i=7,s=n%2?-1:1;i<p.length-3;i+=16,s=-s)seek(p,i,4,j=>{
  const a=p[Math.max(0,j-1)],b=p[Math.min(p.length-1,j+1)],flip=Math.abs(b.x-a.x)>=Math.abs(b.z-a.z),r=beside(p,j,flip?0:s,flip?s:0)
  if(!r||open.has(key(r.x,r.z))||stand(r)===null)return false
  const from=stand(r,true);push(r.x,from,r.z,decor.prop)
  if(decor.prop==='hay_block'&&noise(r.x,r.z)<40)push(r.x,from+1,r.z,decor.prop)
  return true
 })
 // 길가를 한 줄로 두르지 않고 띄엄띄엄 놓는 꾸밈들
 if(/^(clump|boulder|bed|scrap|wild)$/.test(decor.side)){
  const kind=decor.side,ok=q=>q&&!open.has(key(q.x,q.z))&&!core.has(key(q.x,q.z))&&stand(q)!==null
  const outer=(r,to)=>({x:r.x-to[0],z:r.z-to[1],y:r.y,wet:false})
  const lay=(q,b,state)=>{const h=stand(q,true);push(q.x,h,q.z,b,state);return h}
  for(const [n,p] of paths.entries())for(const s of [1,-1]){
   const list=p.map((_,j)=>{const a=p[Math.max(0,j-1)],b=p[Math.min(p.length-1,j+1)],flip=Math.abs(b.x-a.x)>=Math.abs(b.z-a.z),r=beside(p,j,flip?0:s,flip?s:0),to=r&&inward(r);return r&&to&&r.y===p[j].y?{r,to,along:flip?[1,0]:[0,1]}:null})
   for(let i=2+noise(n+7,s)%4,t=0;i<list.length-2;t++){
    const v=list[i],dice=noise((v?.r.x??i)*3+s,(v?.r.z??t)*5+t)
    if(kind==='bed'||kind==='scrap'){
     // 화단은 여섯 칸, 끊긴 울타리는 세 칸씩 잇는다.
     const long=kind==='bed'?6:3
     for(let j=i;j<Math.min(i+long,list.length-2);j++){
      const q=list[j];if(!q||!ok(q.r))continue
      if(kind==='scrap'){lay(q.r,/_fence$/.test(design.rail)?design.rail:/_fence$/.test(design.post)?design.post:wood(design)+'_fence');continue}
      const o=outer(q.r,q.to);if(!ok(o))continue
      lay(q.r,'stone_brick_slab','bottom');const h=lay(o,'grass_block'),pick=noise(o.x,o.z)
      if(pick<82)push(o.x,h+1,o.z,pick<46&&design.flower!=='none'?design.flower:soft.test(design.plant)&&!/dead_bush/.test(design.plant)?design.plant:'short_grass')
     }
     i+=long+(kind==='bed'?3:3+dice%4);continue
    }
    if(v&&ok(v.r)){
     const o=outer(v.r,v.to),m=dice%2?1:-1,side={...v.r,x:v.r.x+v.along[0]*m,z:v.r.z+v.along[1]*m},far=outer(side,v.to)
     const rock=kind==='boulder'||kind==='wild'&&t%3===1,leaf=bush(design),stones=/mossy/.test(design.rim+design.floor)?['mossy_cobblestone','cobblestone']:/sand|terracotta/.test(design.floor)?[design.floor,design.rim]:['andesite','cobblestone']
     const cells=[o,far,...ring.has(key(side.x,side.z))?[side]:[]].filter(ok)
     const h=lay(v.r,rock?stones[0]:leaf)
     for(const [c,q] of cells.entries())if(stand(q)===h){lay(q,rock?stones[(c+1)%2]:leaf);if(!c)push(q.x,h+1,q.z,rock?'cobblestone_slab':leaf,rock?'bottom':'')}
    }
    i+=(kind==='boulder'?9:5)+dice%5
   }
  }
 }else if(decor.side!=='none'){
  const leaf=/leaves$/.test(decor.side)
  for(const [k,r] of ring){
   if(open.has(k)||leaf&&noise(r.x>>1,r.z>>1)<22)continue // 생울타리는 군데군데 비워 덤불처럼 보이게 한다.
   const from=stand(r)
   if(from===null)continue
   stand(r,true);push(r.x,from,r.z,decor.side)
   if(leaf&&noise(r.x,r.z)<14)push(r.x,from+1,r.z,decor.side)
  }
 }
 return out
}
// 이미 만든 길 한 줄에 꾸밈을 더한다. 건축실의 평면 편집기에서 쓴다.
export function dress(road,land,design,decor){
 if(!road?.ok||!decor)return road
 const up=road.terrain?road.baseY:63,columns=new Map(),core=new Map()
 const path=road.profile||road.line.map(([x,z])=>({x,z,y:63,wet:false}))
 for(const c of road.cells){const k=key(c[0],c[2]);if(!columns.has(k))columns.set(k,[]);columns.get(k).push([c[0],c[1]+up,...c.slice(2)])}
 for(const [k,c] of road.footprint)if(c.d<road.width/2)core.set(k,{y:path[c.i].y,wet:!!path[c.i].wet})
 const more=decorate({columns,core,paths:[path],land,decor,design}),cells=[...columns.values()].flat()
 let low=Infinity,x=Infinity,z=Infinity,x1=-Infinity,z1=-Infinity
 for(const c of cells){low=Math.min(low,c[1]);x=Math.min(x,c[0]);x1=Math.max(x1,c[0]);z=Math.min(z,c[2]);z1=Math.max(z1,c[2])}
 for(const c of cells)c[1]-=low
 const w=x1-x+1,h=z1-z+1
 return {...road,cells,x,z,w,h,baseY:low,...(road.terrain&&{ground:road.baseY+road.ground-low}),lamps:road.lamps+more.lamps,checks:[...(road.checks||[]),...more.checks],ok:w<=128&&h<=128&&cells.length<=65000}
}
