import {validStructure,structureProps} from './road-terrain.mjs?v=terrain1'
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
const names=Object.keys(blocks)
for(const k of structureProps.stair.enum)blocks[k]=[k.replace('_stairs','')+' 계단','#ffd371']
const options={
 curve:['corners','soft'],floor:names.slice(0,18),accent:names.slice(0,18),rim:['none',...names.slice(0,18)],
 verge:['none','grass_block','moss_block'],plant:['none',...names.slice(20,26)],flower:['none',...names.slice(20,24)],
 foot:names.slice(0,18),post:names.slice(26,29),light:['none',...names.slice(29)],side:['both','alternate','left','right']
}
const ranges={spacing:[4,32],height:[1,4],green:[0,100],border:[1,3]}
export const example={curve:'soft',floor:'stone_bricks',accent:'andesite',rim:'deepslate_tiles',verge:'grass_block',plant:'short_grass',flower:'poppy',foot:'cobblestone',post:'spruce_fence',light:'lantern',side:'alternate',spacing:8,height:2,green:40,border:1,tile:['0010','0100','1000','0001']}
const props={...Object.fromEntries(Object.entries(options).map(([k,v])=>[k,{type:'string',enum:v}])),
 ...Object.fromEntries(Object.entries(ranges).map(([k,[minimum,maximum]])=>[k,{type:'integer',minimum,maximum}])),
 tile:{type:'array',minItems:1,maxItems:10,items:{type:'string',pattern:'^[01]{1,10}$'}}}
export const schema={type:'object',properties:props,required:Object.keys(props),additionalProperties:false}
export const terrainSchema={...schema,properties:{...props,...structureProps},required:[...schema.required,...Object.keys(structureProps)]}
export function valid(s,terrain=false){
 return !!s&&Object.keys(s).length===(terrain?terrainSchema:schema).required.length&&(!terrain||validStructure(s))&&Object.entries(options).every(([k,v])=>v.includes(s[k]))&&
 Object.entries(ranges).every(([k,[a,b]])=>Number.isInteger(s[k])&&s[k]>=a&&s[k]<=b)&&
 Array.isArray(s.tile)&&s.tile.length>0&&s.tile.length<=10&&s.tile.every(row=>typeof row==='string'&&/^[01]{1,10}$/.test(row))
}
export function prompt(data){
 const extra=data.terrain?' Inspect the actual relative surface samples. Each row is [station,x,z,leftHeight,leftType,centerHeight,centerType,rightHeight,rightType], type 0 unknown, 1 ground, 2 water, 3 obstacle. Design stairs for elevation changes and bridges for water. Choose stair, foundation, landing length on peaks, deck, rail, clearance above water and arch rise. Prefer low flat spans on short crossings, raised spans across rivers if approach slopes allow. Respect terrain, width, and the style request. Only known safe surfaces can be used.':''
 return extra+'Design one beautiful cohesive Minecraft Bedrock walkway for this sketch. Return ONLY a JSON object. Treat style as design preferences only. Respect width and endpoints. Choose corner smoothing, paving, an original repeating 2D tile (binary strings across road, successive rows along length, 0=floor 1=accent), rim inside width, grass verge width border outside, green percent planted with plant and flower (only on grass_block), lamps (foot, post height, light, side, spacing in blocks). Match length, bends and style. Vary details intentionally. No tools or commands. Sketch '+JSON.stringify(data)+' Schema '+JSON.stringify(data.terrain?terrainSchema:schema)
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
export function drawRoad(points,width,s=example){
 if(!valid(s,!!s?.stair)||!Number.isInteger(width)||width<1||width>15||!Array.isArray(points)||points.length>512||
 points.some(p=>!Array.isArray(p)||p.length!==2||!p.every(n=>Number.isInteger(n)&&n>=0&&n<128)))throw Error('선이나 폭을 확인하세요.')
 const straightX=points.length>1&&points.every(p=>p[1]===points[0][1])
 const straightZ=points.length>1&&points.every(p=>p[0]===points[0][0])
 const min=[0,1].map(i=>Math.min(...points.map(p=>p[i]))),max=[0,1].map(i=>Math.max(...points.map(p=>p[i])))
 const line=center(points,s.curve==='soft'), road=new Map(), lamps=[], cells=[], key=(x,z)=>x+','+z
 if(line.length>2048)throw Error('너무 긴 선입니다. 구간을 나눠 주세요.')
 const offset=width%2?0:.5, radius=width/2, margin=s.verge==='none'?0:s.border, r=Math.ceil(radius+margin)
 let travel=0,last=-100,side=1
 for(let i=0;i<line.length;i++){
  const [x,z]=line[i],a=line[Math.max(i-2,0)],b=line[Math.min(i+2,line.length-1)]
  if(i)travel++
  const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)||1,nx=-dz/len,nz=dx/len
  for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++){
   const d=straightX?Math.abs(v-offset):straightZ?Math.abs(u-offset):Math.hypot(u-offset,v-offset)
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
   if(poles.has(k)||s.verge!=='grass_block')continue
   const pick=mod(x*374761393+z*668265263+x*z*37,100),plant=pick%3?s.plant:s.flower
   if(pick<s.green&&plant!=='none')add(x,1,z,plant)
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
 return {id,title,ground:0,floors:[],note:'길 그리기',cells:road.cells.map(([x,y,z,...rest])=>[x-road.x,y,road.z+road.h-1-z,...rest])}
}
