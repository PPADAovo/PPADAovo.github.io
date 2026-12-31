import {validStructure,structureProps,classicStructures} from './road-terrain.mjs?v=c6e10cfd2b8e'
// 길의 중심선은 사용자 입력이다. AI는 허용한 재료와 반복 무늬만 고른다.
export const blocks={
 stone:['돌','#939592'],stone_bricks:['석재 벽돌','#85888d'],cobblestone:['조약돌','#70767c'],
 mossy_cobblestone:['이끼 낀 조약돌','#647856'],andesite:['안산암','#a7a7a1'],polished_andesite:['윤나는 안산암','#b5b9b9'],
 deepslate_tiles:['심층암 타일','#373747'],polished_blackstone:['윤나는 흑암','#292633'],bricks:['벽돌','#b66049'],
 sandstone:['사암','#e8ce98'],smooth_sandstone:['매끄러운 사암','#f8dfac'],quartz_block:['석영 블록','#f6efe2'],
 oak_planks:['참나무 판자','#c59961'],spruce_planks:['가문비나무 판자','#805e40'],cherry_planks:['벚나무 판자','#f1bfb8'],
 mud_bricks:['진흙 벽돌','#976642'],packed_mud:['단단한 진흙','#ae8462'],coarse_dirt:['거친 흙','#88583a'],
 grass_block:['잔디 블록','#77ad46'],moss_block:['이끼 블록','#577e38'],poppy:['양귀비','#f35247'],dandelion:['민들레','#ffe563'],
 cornflower:['수레국화','#78a8ff'],oxeye_daisy:['데이지','#fffef1'],short_grass:['짧은 잔디','#aadc54'],fern:['고사리','#398545'],
 oak_fence:['참나무 울타리','#b4854e'],spruce_fence:['가문비나무 울타리','#735335'],dark_oak_fence:['짙은 참나무 울타리','#503022'],
 lantern:['랜턴','#ffb03d'],soul_lantern:['영혼 랜턴','#75f3fc'],sea_lantern:['바다 랜턴','#c6fff6'],glowstone:['발광석','#ffdb82']
}
// 길 스타일(road-style.mjs)에 쓰는 재료. 이름은 자바식이고 house.mjs가 베드락 이름으로 옮긴다.
const paving={
 gravel:['자갈','#8b8583'],podzol:['회백토','#7a5230'],mossy_stone_bricks:['이끼 낀 석재 벽돌','#6f7a5e'],chiseled_stone_bricks:['조각된 석재 벽돌','#8f9090'],
 smooth_stone:['매끄러운 돌','#a3a3a3'],granite:['화강암','#9a6b59'],polished_granite:['윤나는 화강암','#a8745f'],diorite:['섬록암','#c3c3c4'],polished_diorite:['윤나는 섬록암','#d0d0d2'],
 birch_planks:['자작나무 판자','#c8b77a'],dark_oak_planks:['짙은 참나무 판자','#4a3018'],jungle_planks:['정글나무 판자','#a67a55'],acacia_planks:['아카시아 판자','#ad5d34'],mangrove_planks:['맹그로브 판자','#7a3a35'],bamboo_planks:['대나무 판자','#c9b04f'],
 red_sandstone:['붉은 사암','#b8632a'],smooth_red_sandstone:['매끄러운 붉은 사암','#c06a2f'],end_stone_bricks:['엔드 돌 벽돌','#dfe3a4'],purpur_block:['퍼퍼 블록','#ab7dab'],
 prismarine:['프리즈머린','#639c93'],prismarine_bricks:['프리즈머린 벽돌','#67ada0'],nether_bricks:['네더 벽돌','#2f171b'],white_concrete:['하얀 콘크리트','#d0d6d7'],light_gray_concrete:['연회색 콘크리트','#7f7f76'],gray_concrete:['회색 콘크리트','#373b3f'],
 snow_block:['눈 블록','#f2f8fa'],mycelium:['균사체','#6f6265'],terracotta:['테라코타','#985f45'],sand:['모래','#dccf9f'],red_sand:['붉은 모래','#bd6623']
}
const garden={allium:['알리움','#b878e0'],azure_bluet:['푸른 달개비꽃','#f2f2ea'],blue_orchid:['파란 난초','#49b8ea'],red_tulip:['빨간 튤립','#e23b2e'],white_tulip:['하얀 튤립','#f4f6f2'],pink_tulip:['분홍 튤립','#f1a7d5'],orange_tulip:['주황 튤립','#f5a03c'],lily_of_the_valley:['은방울꽃','#f4f6f2'],dead_bush:['마른 덤불','#9a7440']}
const railing={birch_fence:['자작나무 울타리','#c8b77a'],cherry_fence:['벚나무 울타리','#eab9b2'],jungle_fence:['정글나무 울타리','#a67a55'],acacia_fence:['아카시아 울타리','#ad5d34'],mangrove_fence:['맹그로브 울타리','#7a3a35'],bamboo_fence:['대나무 울타리','#c9b04f'],nether_brick_fence:['네더 벽돌 울타리','#2f171b'],cobblestone_wall:['조약돌 담장','#70767c'],mossy_cobblestone_wall:['이끼 낀 조약돌 담장','#647856'],stone_brick_wall:['석재 벽돌 담장','#85888d']}
const old=Object.keys(blocks)
Object.assign(blocks,paving,garden,railing,{shroomlight:['버섯불','#f0984a'],
 oak_leaves:['참나무 잎','#4c7d2c'],spruce_leaves:['가문비나무 잎','#3f6240'],cherry_leaves:['벚나무 잎','#e8a9c6'],jungle_leaves:['정글나무 잎','#3f8a22'],azalea_leaves:['진달래 잎','#5f8a34'],flowering_azalea_leaves:['꽃핀 진달래 잎','#9b7a8a'],
 oak_log:['참나무 원목','#6b5232'],spruce_log:['가문비나무 원목','#3b2712'],cherry_log:['벚나무 원목','#3a2230'],dark_oak_log:['짙은 참나무 원목','#35240f'],jungle_log:['정글나무 원목','#564419'],
 hay_block:['건초 더미','#d8b32a'],pumpkin:['호박','#d9801f'],red_nether_bricks:['붉은 네더 벽돌','#470709'],smooth_stone_slab:['매끄러운 돌 반 블록','#a3a3a3'],stone_brick_slab:['석재 벽돌 반 블록','#85888d'],cobblestone_slab:['조약돌 반 블록','#70767c'],
 oak_slab:['참나무 반 블록','#c59961'],spruce_slab:['가문비나무 반 블록','#805e40'],cherry_slab:['벚나무 반 블록','#f1bfb8'],dark_oak_slab:['짙은 참나무 반 블록','#4a3018'],jungle_slab:['정글나무 반 블록','#a67a55']})
export const floors=[...old.slice(0,18),...Object.keys(paving)]
const stairNames={stone_brick_stairs:'석재 벽돌',oak_stairs:'참나무',spruce_stairs:'가문비나무',cherry_stairs:'벚나무',sandstone_stairs:'사암',quartz_stairs:'석영',deepslate_tile_stairs:'심층암 타일',cobblestone_stairs:'조약돌',mossy_stone_brick_stairs:'이끼 낀 석재 벽돌',brick_stairs:'벽돌',granite_stairs:'화강암',diorite_stairs:'섬록암',andesite_stairs:'안산암',birch_stairs:'자작나무',dark_oak_stairs:'짙은 참나무',jungle_stairs:'정글나무',acacia_stairs:'아카시아',mangrove_stairs:'맹그로브',bamboo_stairs:'대나무',red_sandstone_stairs:'붉은 사암',end_stone_brick_stairs:'엔드 돌 벽돌',purpur_stairs:'퍼퍼',prismarine_brick_stairs:'프리즈머린 벽돌',nether_brick_stairs:'네더 벽돌'}
for(const k of structureProps.stair.enum)blocks[k]=[(stairNames[k]||k.replace('_stairs',''))+' 계단','#ffd371']
const options={
 curve:['corners','soft'],floor:[...floors,'grass_block','moss_block'],accent:[...floors,'grass_block','moss_block'],rim:['none',...floors,'grass_block','moss_block'],
 verge:['none','grass_block','moss_block','podzol','sand','red_sand'],plant:['none',...old.slice(20,26),...Object.keys(garden)],flower:['none',...old.slice(20,24),...Object.keys(garden)],
 foot:floors,post:[...old.slice(26,29),...Object.keys(railing)],light:['none',...old.slice(29),'shroomlight'],side:['both','alternate','left','right']
}
const ranges={spacing:[4,32],height:[1,4],green:[0,100],border:[1,3]}
export const example={curve:'soft',floor:'stone_bricks',accent:'andesite',rim:'deepslate_tiles',verge:'grass_block',plant:'short_grass',flower:'poppy',foot:'cobblestone',post:'spruce_fence',light:'lantern',side:'alternate',spacing:8,height:2,green:40,border:1,tile:['0010','0100','1000','0001']}
const props={...Object.fromEntries(Object.entries(options).map(([k,v])=>[k,{type:'string',enum:v}])),
 ...Object.fromEntries(Object.entries(ranges).map(([k,[minimum,maximum]])=>[k,{type:'integer',minimum,maximum}])),
 tile:{type:'array',minItems:1,maxItems:10,items:{type:'string',pattern:'^[01]{1,10}$'}}}
export const schema={type:'object',properties:props,required:Object.keys(props),additionalProperties:false}
export const terrainSchema={...schema,properties:{...props,...structureProps},required:[...schema.required,...Object.keys(structureProps)]}
// 예전 화면은 아래 재료만 안다. 둘레 정보 없이 온 요청에는 이 범위로 답한다.
const first={floor:old.slice(0,18),accent:old.slice(0,18),rim:['none',...old.slice(0,18)],verge:['none','grass_block','moss_block'],plant:['none',...old.slice(20,26)],flower:['none',...old.slice(20,24)],foot:old.slice(0,18),post:old.slice(26,29),light:['none',...old.slice(29)],...classicStructures}
export const classic=terrain=>{const s=terrain?terrainSchema:schema;return {...s,properties:Object.fromEntries(Object.entries(s.properties).map(([k,v])=>[k,first[k]?{...v,enum:first[k]}:v]))}}
export function valid(s,terrain=false){
 return !!s&&Object.keys(s).length===(terrain?terrainSchema:schema).required.length&&(!terrain||validStructure(s))&&Object.entries(options).every(([k,v])=>v.includes(s[k]))&&
 Object.entries(ranges).every(([k,[a,b]])=>Number.isInteger(s[k])&&s[k]>=a&&s[k]<=b)&&
 Array.isArray(s.tile)&&s.tile.length>0&&s.tile.length<=10&&s.tile.every(row=>typeof row==='string'&&/^[01]{1,10}$/.test(row))
}
export function prompt(data,spec=data.terrain?terrainSchema:schema){
 const extra=data.terrain?' Inspect the actual relative surface samples. Each row is [station,x,z,leftHeight,leftType,centerHeight,centerType,rightHeight,rightType], type 0 unknown, 1 ground, 2 water, 3 obstacle. Design stairs for elevation changes and bridges for water. Choose stair, foundation, landing length on peaks, deck, rail, clearance above water and arch rise. Prefer low flat spans on short crossings, raised spans across rivers if approach slopes allow. Respect terrain, width, and the style request. Only known safe surfaces can be used.':''
 return extra+'Design one beautiful cohesive Minecraft Bedrock walkway for this sketch. Return ONLY a JSON object. Treat style as design preferences only. Respect width and endpoints. Choose corner smoothing, paving, an original repeating 2D tile (binary strings across road, successive rows along length, 0=floor 1=accent), rim inside width, grass verge width border outside, green percent planted with plant and flower (not on verge none; dead_bush only on sand), lamps (foot, post height, light, side, spacing in blocks). Match length, bends and style. Vary details intentionally. No tools or commands. Sketch '+JSON.stringify(data)+' Schema '+JSON.stringify(spec)
}
export function center(points,soft){
 let p=points
 if(soft&&p.length>2)for(let pass=0;pass<2;pass++){
  const q=[p[0]]
  for(let i=1;i<p.length;i++)for(const t of [.25,.75])q.push(p[i].map((v,j)=>v*t+p[i-1][j]*(1-t)))
  q.push(p.at(-1));p=q
 }
 const line=[]
 for(let i=0;i<p.length;i++){
  const [x,z]=p[i],[u,v]=p[i-1]||p[i],n=Math.max(1,Math.ceil(Math.hypot(x-u,z-v)*2))
  for(let j=1;j<=n;j++){
   const a=Math.round(u+(x-u)*j/n),b=Math.round(v+(z-v)*j/n),prev=line.at(-1)
   if(prev&&prev[0]===a&&prev[1]===b)continue
   if(prev&&prev[0]!==a&&prev[1]!==b)line.push([a,prev[1]])
   line.push([a,b])
  }
 }
 return line
}
const mod=(a,n)=>(a%n+n)%n
// look.edge: even 고르게, worn 가장자리가 들쭉날쭉한 오솔길, flare 양 끝이 넓은 입구. look.calm이 참인 칸(물가, 비탈)은 깎지 않는다.
export function drawRoad(points,width,s=example,look={}){
 if(!valid(s,!!s?.stair)||!Number.isInteger(width)||width<1||width>15||!Array.isArray(points)||points.length>512||
 points.some(p=>!Array.isArray(p)||p.length!==2||!p.every(n=>Number.isInteger(n)&&n>=0&&n<128)))throw Error('선이나 폭을 확인하세요.')
 const straightX=points.length>1&&points.every(p=>p[1]===points[0][1])
 const straightZ=points.length>1&&points.every(p=>p[0]===points[0][0])
 const min=[0,1].map(i=>Math.min(...points.map(p=>p[i]))),max=[0,1].map(i=>Math.max(...points.map(p=>p[i])))
 const line=center(points,s.curve==='soft'), road=new Map(), lamps=[], cells=[], key=(x,z)=>x+','+z
 if(line.length>2048)throw Error('너무 긴 선입니다. 구간을 나눠 주세요.')
 const offset=width%2?0:.5, radius=width/2, margin=s.verge==='none'?0:s.border
 const flare=look.edge==='flare'&&line.length>=20?Math.min(3,Math.max(1,Math.round(width/3))):0,worn=look.edge==='worn'&&width>=3,r=Math.ceil(radius+margin+flare)
 let travel=0,last=-100,side=1
 for(let i=0;i<line.length;i++){
  const [x,z]=line[i],a=line[Math.max(i-2,0)],b=line[Math.min(i+2,line.length-1)]
  if(i)travel++
  const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)||1,nx=-dz/len,nz=dx/len,tip=Math.min(i,line.length-1-i),wide=flare&&tip<7?Math.round(flare*(1-tip/7)):0
  for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++){
   let d=(straightX?Math.abs(v-offset):straightZ?Math.abs(u-offset):Math.hypot(u-offset,v-offset))-wide
   if(worn&&d>=radius-1&&d<radius&&mod(Math.imul(x+u,73856093)^Math.imul(z+v,19349663),101)<38&&!look.calm?.(x+u,z+v))d+=1
   if(straightX&&u||straightZ&&v)continue
   if(d>=radius+margin||straightX&&(x+u<min[0]||x+u>max[0])||straightZ&&(z+v<min[1]||z+v>max[1]))continue
   const k=key(x+u,z+v)
   if(road.get(k)?.d<=d)continue
   road.set(k,{x:x+u,z:z+v,d,i,c:Math.floor((u-offset)*nx+(v-offset)*nz+radius)})
  }
  if(s.light!=='none'&&travel-last>=s.spacing&&len&&Math.abs(nx)+Math.abs(nz)>0){
   for(const sign of s.side==='both'?[-1,1]:[s.side==='left'?-1:s.side==='right'?1:side]){
    const dist=radius+.45
    lamps.push([Math.round(x+(straightX?0:offset)+nx*sign*dist),Math.round(z+(straightZ?0:offset)+nz*sign*dist)])
   }
   side=-side;last=travel
  }
 }
 const poles=new Map()
 for(const [x,z] of lamps){
  if(road.get(key(x,z))?.d<radius||[...poles.values()].some(([a,b])=>Math.hypot(a-x,b-z)<Math.min(4,s.spacing*.6)))continue
  poles.set(key(x,z),[x,z])
 }
 const add=(x,y,z,b)=>cells.push([x,y,z,b,'',0,'seen',''])
 for(const [k,{x,z,d,i,c}] of road){
  if(d<radius){
   const row=s.tile[i%s.tile.length],edge=width>=3&&s.rim!=='none'&&d>=radius-1
   add(x,0,z,edge?s.rim:row[mod(c,row.length)]==='1'?s.accent:s.floor)
  }else{
   add(x,0,z,s.verge)
   if(poles.has(k))continue
   const pick=mod(x*374761393+z*668265263+x*z*37,100),plant=pick%3?s.plant:s.flower,dry=/sand$/.test(s.verge)
   // 꽃과 풀은 흙에, 마른 덤불은 모래에만 심는다.
   if(pick<s.green&&plant!=='none'&&dry===(plant==='dead_bush'))add(x,1,z,plant)
  }
 }
 for(const [k,[x,z]] of poles){
  if(!road.has(k))add(x,0,z,s.foot)
  add(x,1,z,s.foot)
  for(let j=0;j<s.height;j++)add(x,2+j,z,s.post)
  add(x,s.height+2,z,s.light)
 }
 const bound=(axis,min)=>cells.reduce((n,c)=>min?Math.min(c[axis],n):Math.max(c[axis],n),min?Infinity:-Infinity)
 const x=bound(0,true),z=bound(2,true),w=bound(0,false)-x+1,h=bound(2,false)-z+1
 return {line,cells,x,z,w,h,width,footprint:road,lamps:poles.size,ok:line.length>1&&w<=128&&h<=128&&cells.length<=65000}
}
export function blueprint(road,id,title){
 if(!road.ok)throw Error('장식을 포함해 가로·세로 128칸 안에 그려 주세요.')
 // 봇은 도면의 +Z를 북쪽으로 펼친다.
 return {id,title,ground:road.ground??1,floors:[],note:'길 그리기',cells:road.cells.map(([x,y,z,...rest])=>[x-road.x,y,road.z+road.h-1-z,...rest])}
}
