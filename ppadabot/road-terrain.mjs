// 땅의 맨 위 블록 자리가 포장 높이다. 길은 땅을 파고 같은 높이로 깔린다(빠다씨 지시, 2026-12-31 21:38: “바닥에 딱 붙게 해. 한 칸 튀어나오게 하지 말고”). 되돌리지 마세요. 원본 월드와 절대 좌표는 브라우저에 둔다.
const key=(x,z)=>x+','+z
const dirs=[[1,0,'right'],[-1,0,'left'],[0,1,'front'],[0,-1,'back']]
const plants=/^(short_grass|tall_grass|tallgrass|fern|large_fern|snow_layer|seagrass|kelp|waterlily|leaf_litter|dandelion|poppy|blue_orchid|cornflower|oxeye_daisy|red_shrub|wildflowers|pink_petals|.*_tulip|.*_flower|(?:soul_|copper_)?torch|(?:soul_|copper_)?wall_torch|.*_sapling|.*_mushroom|(?:.*_)?carpet|deadbush|dead_bush|bush|firefly_bush|short_dry_grass|tall_dry_grass|allium|azure_bluet|houstonia|bamboo|bamboo_sapling|reeds|sugar_cane|cactus|azalea|flowering_azalea|(?:crimson|warped|hanging)_roots|(?:crimson|warped)_fungus|nether_sprouts|(?:small_|big_)?dripleaf(?:_block)?|(?:cave|weeping|twisting)_vines.*|(?:open|closed)_eyeblossom|lily_of_the_valley|wither_rose|torchflower|rose_bush|lilac|peony|sunflower|double_plant|vine|glow_lichen|web|cobweb)$/
const ground=/^(grass_block|grass|grass_path|dirt_path|.*dirt|mud|gravel|.*sand|.*sandstone|stone|granite|andesite|diorite|deepslate|tuff|calcite|clay|snow|snow_block|moss_block|podzol|mycelium|terracotta|.*_terracotta|netherrack|end_stone|bedrock|(?:blue_|packed_)?ice|packed_mud|.*_ore)$/
// 이미 깔린 길과 마당 바닥. 바로 밑이 땅이면 장애물이 아니라 디디고 다닐 땅으로 본다. 지붕은 밑이 땅이 아니라서 걸러진다.
const paved=/^(.*_planks|.*bricks?|brick_block|(?:mossy_)?cobblestone|smooth_stone|.*concrete|polished_.*|.*_tiles|smooth_.*|cut_.*|chiseled_.*|quartz_block|purpur_block|.*blackstone|.*basalt|prismarine|dark_prismarine|obsidian|.*_wool|coal_block|hay_block)$/
const solid=n=>paved.test(n)&&!/(_stairs|_slab|_wall|_fence|_door|_button|_plate)$/.test(n)
const bloom=/^(pink_petals|wildflowers|fern|large_fern|snow_layer|blue_orchid|poppy|dandelion|cornflower|oxeye_daisy|waterlily)$/
const classify=n=>/^(air|cave_air|void_air)$/.test(n)||plants.test(n)?null:/^(flowing_)?water$/.test(n)?'water':ground.test(n)?'land':'blocked'
export function surfaces(lands,cx,cz,texture=false){
 const out=Array(128*128).fill(null)
 for(const L of lands){
  if(!L)continue
  // 꽃과 풀은 지표로 치지 않지만 어울리는 길을 추천할 때 쓰도록 이름은 남긴다.
  const grows=texture?L.p.map(n=>{const k=n.split('#')[0].replace(/^minecraft:/,'');return bloom.test(k)?k:''}):null
  const [w,h,d]=L.s,[ox,oy,oz]=L.o,floors=L.p.map(n=>solid(n.split('#')[0].replace(/^minecraft:/,''))),kind=L.p.map(n=>classify(n.split('#')[0].replace(/^minecraft:/,'')))
  for(let z=Math.max(0,oz-cz+64);z<Math.min(128,oz+d-cz+64);z++)
   for(let x=Math.max(0,ox-cx+64);x<Math.min(128,ox+w-cx+64);x++){
    const i=x+z*128,q=x+cx-64-ox+(z+cz-64-oz)*w
    let plant=''
    for(let y=h-1;y>=0;y--){
     let k=kind[L.v[q+y*w*d]]
     if(k==='blocked'&&y&&floors[L.v[q+y*w*d]]&&kind[L.v[q+(y-1)*w*d]]==='land')k='land'
     if(!k){if(grows)plant||=grows[L.v[q+y*w*d]];continue}
     // 가까운 지형의 위쪽이 잘렸다면 넓은 지도에서 확인한 더 높은 지표를 보존한다.
     if(!out[i]||out[i].y<oy+h){
      out[i]={y:oy+y,kind:k}
      if(texture){
       const name=L.p[L.v[q+y*w*d]].replace(/^minecraft:/,'')
       if(/^[a-z0-9_]{1,80}(?:#[0-9]{1,3})?$/.test(name))out[i].block=name
       if(plant)out[i].plant=plant
      }
     }
     // 나무나 울타리에 가렸으면 그 밑의 땅도 찾아 둔다. 부수고 짓겠다고 하면 이 높이에 길을 놓는다.
     if(texture&&k==='blocked'&&out[i]?.y===oy+y)for(let u=y-1;u>=0;u--)if(kind[L.v[q+u*w*d]]==='land'){out[i].floor=oy+u;break}
     break
    }
   }
 }
 return out
}
// 상자, 화로처럼 안에 물건이 있거나 되돌리기 어려운 것은 부수지 않는다. 봇(house.js breakable)도 같은 것을 지킨다.
export const guarded=n=>/chest|shulker|barrel|furnace|smoker|hopper|dropper|dispenser|brewing_stand|lectern|jukebox|campfire|decorated_pot|bookshelf|beehive|bee_nest|crafter|sign$|frame$|banner$|command_block|bedrock|portal|barrier|structure_block|lava|spawner|^tnt|^fire$|vault|ender_|beacon|^trial_|^unknown|^(?:unlit_)?redstone_(?:wall_)?torch|^(?:wheat|potatoes|carrots|beetroots?|melon_stem|pumpkin_stem|sweet_berry_bush|farmland)(?:#|$)/.test(n||'')
// 부수고 짓기로 한 뒤의 땅. 가린 것 밑의 땅 높이를 쓰고, 모르면 가장 가까운 땅에 맞춘다.
export function cleared(land){
 const out=land.slice(),from=new Map(),line=[]
 for(let i=0;i<land.length;i++)if(land[i]?.kind==='land'){from.set(i,[land[i],0]);line.push(i)}
 for(let n=0;n<line.length;n++){
  const i=line[n],[t,far]=from.get(i),x=i%128,z=i>>7
  if(far>=12)continue
  for(const [a,b] of dirs)if(x+a>=0&&z+b>=0&&x+a<128&&z+b<128){const j=i+a+b*128,v=land[j];if(from.has(j)||v?.kind!=='blocked'||guarded(v.block))continue;from.set(j,[t,far+1]);line.push(j);out[j]={y:Math.abs((v.floor??1e9)-t.y)<=4?v.floor:Math.min(t.y,v.y),kind:'land',...(t.block&&{block:t.block}),felled:v.block||'blocked'}}
 }
 return out
}
const get=(land,x,z)=>x>=0&&z>=0&&x<128&&z<128?land[z*128+x]:null
const defaults={stair:'stone_brick_stairs',deck:'spruce_planks',rail:'spruce_fence',foundation:'cobblestone',clearance:1,arch:0,landing:1}
export const classicStructures={
 stair:['stone_brick_stairs','oak_stairs','spruce_stairs','cherry_stairs','sandstone_stairs','quartz_stairs','deepslate_tile_stairs'],
 deck:['oak_planks','spruce_planks','cherry_planks','stone_bricks','deepslate_tiles','smooth_sandstone','quartz_block'],
 rail:['oak_fence','spruce_fence','dark_oak_fence'],foundation:['stone_bricks','cobblestone','andesite','sandstone','deepslate_tiles']
}
export const structures={
 stair:[...classicStructures.stair,'cobblestone_stairs','mossy_stone_brick_stairs','brick_stairs','granite_stairs','diorite_stairs','andesite_stairs','birch_stairs','dark_oak_stairs','jungle_stairs','acacia_stairs','mangrove_stairs','bamboo_stairs','red_sandstone_stairs','end_stone_brick_stairs','purpur_stairs','prismarine_brick_stairs','nether_brick_stairs'],
 deck:[...classicStructures.deck,'birch_planks','dark_oak_planks','jungle_planks','acacia_planks','mangrove_planks','bamboo_planks','bricks','mossy_stone_bricks','smooth_red_sandstone','prismarine_bricks','end_stone_bricks','nether_bricks'],
 rail:[...classicStructures.rail,'birch_fence','cherry_fence','jungle_fence','acacia_fence','mangrove_fence','bamboo_fence','nether_brick_fence','cobblestone_wall','stone_brick_wall'],
 foundation:[...classicStructures.foundation,'mossy_stone_bricks','bricks','red_sandstone','end_stone_bricks','nether_bricks','prismarine'],
 clearance:[1,2,3],arch:[0,1,2,3],landing:[1,2,3]
}
export const structureProps=Object.fromEntries(Object.entries(structures).map(([k,v])=>[k,{type:typeof v[0]==='number'?'integer':'string',enum:v}]))
export const validStructure=s=>Object.entries(structures).every(([k,v])=>v.includes(s[k]))
export function cleanSamples(a){
 if(!Array.isArray(a)||a.length<2||a.length>256||a.some(row=>!Array.isArray(row)||row.length!==9||row.some((v,i)=>!Number.isInteger(v)||Math.abs(v)>2048||i>=3&&i%2===0&&(v<0||v>3))))throw Error('지형 형식 오류')
 return a
}
export function sample(land,line,width){
 const [x0,z0]=line[0],base=get(land,x0,z0)?.y??0
 const rows=[],stride=Math.ceil((line.length-1)/255)
 for(let i=0;i<line.length;i+=stride){
  const [x,z]=line[i],a=line[Math.max(i-1,0)],b=line[Math.min(i+1,line.length-1)],dx=b[0]-a[0],dz=b[1]-a[1]
  const r=(Math.floor(width/2)+1)/(Math.hypot(dx,dz)||1),row=[i,x-x0,z-z0]
  for(const side of [-1,0,1]){
   const t=get(land,x+Math.round(-side*dz*r),z+Math.round(side*dx*r))
   row.push(t?t.y-base:0,!t?0:t.kind==='land'?1:t.kind==='water'?2:3)
  }
  rows.push(row)
  if(i+stride>=line.length&&i<line.length-1)i=line.length-1-stride
 }
 return rows
}
// least는 다른 획과 만나는 칸이 적어도 지켜야 할 높이
export function fitRoad(raw,land,design,lift=0,least=null){
 const {line,footprint}=raw
 if(line.length<2)return raw
 const s=validStructure(design)?design:defaults
 const misses=[],cols=new Map(),profile=line.map(([x,z])=>({x,z,y:-Infinity,wet:false,top:get(land,x,z)}))
 const offsets=new Map(),lamps=new Set()
 for(const c of raw.cells)if(c[1]){
  const k=key(c[0],c[2])
  if(c[1]>1)lamps.add(k)
  if(!offsets.has(k))offsets.set(k,[])
  offsets.get(k).push(c)
 }
 const check=(x,z)=>{
  const t=get(land,x,z)
  if(!t||t.kind==='blocked'){misses.push([x,z,t?'장애물':'미확인']);return null}
  return t
 }
 for(const [k,f] of footprint)if(f.d<raw.width/2){
  const t=check(f.x,f.z)
  if(!t)continue
  const r=profile[f.i],wet=t.kind==='water'
  r.y=Math.max(r.y,t.y+lift+(wet?s.clearance:0),least?.get(k)??-Infinity);r.wet||=wet
  cols.set(k,{...f,t})
 }
 const failed=why=>({...raw,ok:false,misses,why,profile,terrain:true})
 if(misses.length){
  const n=k=>misses.filter(m=>m[2]===k).length,walls=n('장애물'),dark=n('미확인')
  return failed([walls&&'길에 장애물이 '+walls+'칸 있어요. 빨간 곳을 비켜 그려 주세요.',dark&&'아직 못 본 땅이 '+dark+'칸 있어요. 봇을 가까이 보내 주세요.'].filter(Boolean).join(' '))
 }
 // 중복 중심점은 가장 가까운 실제 단면을 따른다.
 for(const p of profile)if(!Number.isFinite(p.y)){
  const q=cols.get(key(p.x,p.z))
  if(!q)return failed('중심선의 지표를 다시 확인하세요.')
  p.y=profile[q.i].y;p.wet=profile[q.i].wet
 }
 const spans=[]
 for(let i=0;i<profile.length;i++)if(profile[i].wet){
  let j=i,deck=profile[i].y
  while(j+1<profile.length&&profile[j+1].wet)deck=Math.max(deck,profile[++j].y)
  deck=Math.max(deck,profile[i-1]?.y??deck,profile[j+1]?.y??deck)
  spans.push([i,j])
  for(let n=i;n<=j;n++)profile[n].y=deck+Math.min(s.arch,Math.floor(Math.min(n-i,j-n)/3))
  // 다리에 닿는 땅 한 칸을 다리 높이로 올려 계단이 땅을 딛게 한다. 물 위에서 오르면 대각선으로만 이어져 봇이 붙일 데가 없다.
  for(const e of [i-1,j+1])if(profile[e])profile[e].y=Math.max(profile[e].y,deck)
  i=j
 }
 // 인접한 단면은 최대 한 칸만 높아진다. 겹치는 구간과 급커브도 같은 규칙을 적용한다.
 const edges=profile.map(()=>new Set())
 function join(a,b){if(a!==b){edges[a].add(b);edges[b].add(a)}}
 for(let i=1;i<line.length;i++)join(i,i-1)
 for(const c of cols.values())for(const [dx,dz] of dirs){
  const other=cols.get(key(c.x+dx,c.z+dz))
  if(other)join(c.i,other.i)
 }
 for(const [i,p] of profile.entries())join(i,cols.get(key(p.x,p.z)).i)
 const queue=profile.map((_,i)=>i).sort((a,b)=>profile[b].y-profile[a].y)
 for(let at=0;at<queue.length;at++){
  const i=queue[at]
  for(const j of edges[i])if(profile[j].y<profile[i].y-1){profile[j].y=profile[i].y-1;queue.push(j)}
 }
 // 상단에 계단 두 개가 정면으로 맞닿는 뾰족한 봉우리를 피하고 짧은 쉼터를 낸다.
 for(let i=1;i<profile.length-1;i++)if(profile[i].y>profile[i-1].y&&profile[i].y>profile[i+1].y){
  for(let j=1;j<=s.landing&&i+j<profile.length;j++)profile[i+j].y=Math.max(profile[i+j].y,profile[i].y)
 }
 for(let at=0;at<queue.length;at++){
  const i=queue[at]
  for(const j of edges[i])if(profile[j].y<profile[i].y-1){profile[j].y=profile[i].y-1;queue.push(j)}
 }
 const paving=new Map(raw.cells.filter(c=>!c[1]).map(c=>[key(c[0],c[2]),c[3]]))
 const cells=[],paint=[],rail=new Map(),checks=[],all=new Set()
 let stairs=0,lights=0,low=Infinity,high=-Infinity
 function add(x,y,z,b,state=''){
  const k=x+','+y+','+z
  if(all.has(k))return
  all.add(k);low=Math.min(low,y);high=Math.max(high,y)
  cells.push([x,y,z,b,state,0,'seen',''])
 }
 function support(x,z,t,y){
  checks.push([x,z,t.y,t.kind])
  if(t.kind==='water')return
  if(y-t.y>13){misses.push([x,z,'급경사']);return}
  for(let h=t.y+1;h<y;h++)add(x,h,z,s.foundation)
 }
 for(const [k,c] of cols){
  const {x,z,t,i}=c,{wet,y}=profile[i]
  support(x,z,t,y)
  const step=dirs.find(([dx,dz])=>{
   const near=cols.get(key(x-dx,z-dz))
   return near&&profile[near.i].y===y-1
  })
  const b=step?s.stair:wet?s.deck:paving.get(k)
  if(step)stairs++
  add(x,y,z,b,step?step[2]+'+bottom':'')
  paint.push([x,0,z,b,step?.[2]||'',wet])
  if(wet)for(const [dx,dz] of dirs){
   const a=x+dx,b=z+dz,k2=key(a,b)
   if(cols.has(k2))continue
   const prev=line[Math.max(0,i-1)],next=line[Math.min(line.length-1,i+1)]
   if((i===0||i===line.length-1)&&dx*(next[0]-prev[0])+dz*(next[1]-prev[1]))continue
   const t=get(land,a,b)
   if(!t||t.kind==='blocked'){misses.push([a,b,'난간']);continue}
   if(t.y>=y)continue // 물가의 땅이 다리보다 높거나 같으면 난간이 필요 없다.
   if(!rail.has(k2)||rail.get(k2).y<y)rail.set(k2,{x:a,z:b,y,t})
  }
 }
 if(misses.length)return failed('급경사 또는 난간을 놓을 공간을 확인하세요. 선을 길게 돌리거나 폭을 줄여 주세요.')
 const lamp=(k,x,y,z)=>{
  for(const [,dy,,b] of offsets.get(k)||[]){add(x,y+dy,z,b);paint.push([x,dy,z,b])}
  if(lamps.has(k))lights++
 }
 for(const [k,{x,z,y,t}] of rail){
  support(x,z,t,y);add(x,y,z,s.deck);add(x,y+1,z,s.rail);paint.push([x,0,z,s.rail,'rail',true])
  if(lamps.has(k))lamp(k,x,y+1,z)
 }
 for(const [k,b] of paving){
  if(cols.has(k)||rail.has(k))continue
  const [x,z]=k.split(',').map(Number),t=get(land,x,z)
  if(t?.kind!=='land')continue
  const f=footprint.get(k)
  if(f&&profile[f.i].wet)continue
  const y=f?profile[f.i].y:t.y+lift
  if(y<t.y||y-t.y>3+lift)continue
  support(x,z,t,y);add(x,y,z,b);paint.push([x,0,z,b]);lamp(k,x,y,z)
 }
 if(misses.length||high-low>=128||cells.length>65000||high>319)return failed('높이 또는 블록 수 제한을 넘습니다. 구간을 나눠 주세요.')
 const bounds=[0,2].map(i=>cells.reduce(([a,b],c)=>[Math.min(a,c[i]),Math.max(b,c[i])],[Infinity,-Infinity]))
 const [[x,x1],[z,z1]]=bounds,w=x1-x+1,h=z1-z+1
 for(const c of cells)c[1]-=low
 return {...raw,cells,paint,x,z,w,h,ok:w<=128&&h<=128,terrain:true,baseY:low,ground:profile.reduce((m,p)=>Math.max(m,p.y),low)-low+1,checks,profile,stairs,spans,lamps:lights,samples:sample(land,line,raw.width)}
}
export function stillMatches(r,land){
 return r.checks?.every(([x,z,y,k])=>{const t=get(land,x,z);return t?.y===y&&t.kind===k})===true
}


export function relief(land){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128
 const g=canvas.getContext('2d')
 for(let i=0;i<land.length;i++){
  const t=land[i]
  if(!t)continue
  const slope=Math.max(-2,Math.min(2,t.y-(land[i-128]?.y??t.y)))
  g.fillStyle=t.kind==='water'?'#3288d3':t.kind==='blocked'?'#8a645c':'hsl(96 32% '+(43+slope*8+(t.y%5))+'%)'
  g.fillRect(i%128,i>>7,1,1)
 }
 return canvas
}
export function profileView(canvas,r){
 const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height
 g.clearRect(0,0,w,h)
 if(!r?.ok||!r.profile)return
 const lo=Math.min(...r.profile.map(p=>p.top.y))-1,hi=Math.max(...r.profile.map(p=>p.y))+1
 const sx=w/r.profile.length,sy=h/(hi-lo)
 for(let i=0;i<r.profile.length;i++){
  const {top,y,wet}=r.profile[i],x=i*sx
  g.fillStyle=top.kind==='water'?'#3081ba':'#537c4b'
  g.fillRect(x,(hi-top.y)*sy,Math.ceil(sx),h)
  g.fillStyle=wet?'#ffc671':'#85edbb'
  g.fillRect(x,(hi-y)*sy,Math.ceil(sx),Math.max(4,sy*.34))
 }
}
export function destination(r,x,z){return [x-64+r.x+Math.floor(r.w/2),r.baseY+(r.ground||0),z-64+r.z+r.h+2]}
// 봇이 보여 준 도면과 같은 블록·크기·방향일 때만 요청한 시작점으로 정렬한다.
export function sameShape(plan,h){
 if(!h||plan.size.some((n,i)=>h.s[i]!==n))return false
 if(h.v.reduce((count,v)=>count+(v?1:0),0)!==plan.cells.length/4)return false
 const [w,H,d]=plan.size
 for(let i=0;i<plan.cells.length;i+=4){
  const [x,y,z,k]=plan.cells.slice(i,i+4)
  if(h.p[h.v[x+(d-1-z)*w+y*w*d]]?.split('#')[0]!==plan.pal[k].b)return false
 }
 return true
}

// 조작실 안에서 주변 지형까지 포함해 네 방향으로 본다. 도면에는 지표를 넣지 않는다.
export function drawScene(canvas,road,land,blocks,turn){
 const ctx=canvas.getContext('2d'),n=canvas.width
 const columns=new Map(),ground=[]
 const rotate=(x,z)=>[[x,z],[-z,x],[-x,-z],[z,-x]][turn]
 const project=(x,y,z)=>{
  const [a,b]=rotate(x,z)
  return [a*.86-b*.51,(a*.51+b*.86)*.50-y*.87]
 }
 const column=(x,z)=>{
  const k=key(x,z)
  if(!columns.has(k)){
   const [a,b]=rotate(x,z)
   columns.set(k,{x,z,depth:a*.51+b*.86,list:[]})
  }
  return columns.get(k)
 }
 for(let x=road.x-5;x<road.x+road.w+5;x++)for(let z=road.z-5;z<road.z+road.h+5;z++){
  const p=get(land,x,z)
  if(!p)continue
  const c=column(x,z)
  c.earth=Math.max(road.baseY-6,Math.min(road.baseY+road.h+12,p.y))
  c.kind=p.kind;c.block=p.block||''
  ground.push(c.earth)
 }
 for(const [x,y,z,b,dir] of road.cells)column(x,z).list.push([y+road.baseY,b,dir])
 let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity
 const bottom=ground.reduce((m,h)=>Math.min(m,h),road.baseY)-2
 const sorted=[...columns.values()].sort((a,b)=>a.depth-b.depth)
 for(const {x,z,list,earth} of sorted){
  list.sort((a,b)=>a[0]-b[0])
  for(const y of [bottom,list.at(-1)?.[0]+1||earth+1]){
   const [a,b]=project(x,y,z);x0=Math.min(x0,a);x1=Math.max(x1,a);z0=Math.min(z0,b);z1=Math.max(z1,b)
  }
 }
 const scale=(n-68)/Math.max(x1-x0+2,z1-z0+2)
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#152a2a';ctx.fillRect(0,0,n,n)
 ctx.setTransform(scale,0,0,scale,n/2-scale*(x1+x0)/2,n/2-scale*(z1+z0)/2)
 const poly=(pts,color,shadow)=>{
  ctx.beginPath()
  for(const [x,z] of pts)ctx.lineTo(x,z)
  ctx.closePath();ctx.fillStyle=color;ctx.fill()
  if(shadow){ctx.fillStyle=shadow;ctx.fill()}
  ctx.strokeStyle='#0d191626';ctx.lineWidth=.55/scale;ctx.stroke()
 }
 function cube(x,y,z,w,h,d,color){
  const [u,v]=project(x,y+h,z)
  const [a,b]=rotate(w,0),[c,e]=rotate(0,d)
  const l=[a*.86-b*.51,(a*.51+b*.86)*.5],r=[c*.86-e*.51,(c*.51+e*.86)*.5]
  const p=[[u,v],[u+l[0],v+l[1]],[u+l[0]+r[0],v+l[1]+r[1]],[u+r[0],v+r[1]]]
  for(const edge of [l[1]>0?1:3,r[1]>0?2:0]){
   const f=p[edge],g=p[(edge+1)%4]
   poly([f,g,[g[0],g[1]+h*.87],[f[0],f[1]+h*.87]],color,edge%2?'#06162560':'#06162538')
  }
  poly(p,color)
 }
 for(const {x,z,list,earth,kind,block} of sorted){
  if(kind){
   const color=kind==='water'?'#408cc4':kind==='blocked'?/cherry_leaves/.test(block)?'#e8a9c6':/leaves|azalea/.test(block)?'#47763f':'#836652':/sand/.test(block)?(x+z)%2?'#d8c894':'#ddcf9f':/snow|ice/.test(block)?(x+z)%2?'#dfe9ee':'#e8f0f3':/^(stone|andesite|granite|diorite|tuff|gravel|deepslate)/.test(block)?(x+z)%2?'#85888a':'#8c8f91':(x+z)%2?'#749957':'#799f58'
   cube(x,bottom,z,1,earth+1-bottom,1,color)
  }
  for(const [y,b,dir] of list){
   const color=blocks[b][1]
   if(b.endsWith('_stairs')){
    const xAxis=/left|right/.test(dir)
    cube(x,y,z,1,.5,1,'#cbbf9e')
    cube(x+(/right/.test(dir)?.5:0),y+.5,z+(/front/.test(dir)?.5:0),xAxis?.5:1,.5,xAxis?1:.5,'#e3d6b7')
   }else if(b.endsWith('_slab')){cube(x,y,z,1,.5,1,color)
   }else if(/_(fence|wall)$/.test(b)){
    cube(x+.34,y,z+.34,.32,1,.32,color)
    for(const [dx,dz] of [[1,0],[0,1]]){
     const near=columns.get(key(x+dx,z+dz))
     if(near?.list.some(([h,v])=>h===y&&/_(fence|wall)$/.test(v)))for(const h of [.28,.7])cube(x+.43,y+h,z+.43,dx+.14,.16,dz+.14,color)
    }
   }else if(/^(poppy|short_grass|fern|cornflower|oxeye_daisy|dandelion|allium|azure_bluet|blue_orchid|.*_tulip|lily_of_the_valley|dead_bush)$/.test(b))cube(x+.33,y,z+.33,.34,.55,.34,color)
   else if(/^(soul_)?lantern$/.test(b))cube(x+.18,y,z+.18,.64,.8,.64,color)
   else cube(x,y,z,1,1,1,color)
  }
 }
 ctx.setTransform(1,0,0,1,0,0)
}
