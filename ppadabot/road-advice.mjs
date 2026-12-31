// 둘레의 지표를 읽어 길의 선, 가장자리, 재료를 추천한다. 계산은 이 브라우저 안에서만 하고 아무것도 보내지 않는다.
// GPT나 Claude에 물을 때도 여기서 간추린 블록 이름과 개수만 쓴다. 좌표는 넣지 않는다.
import {blocks,center,valid,terrainSchema} from './road.mjs?v=344220188272'
import {styles,fitted,bareDecor,decors,validDecor} from './road-style.mjs?v=344220188272'
export const lines={free:'그린 대로',smooth:'부드럽게',straight:'곧게',wave:'구불구불',terrain:'지형 따라'}
export const edges={even:'고르게',worn:'오솔길',flare:'입구 넓게'}
const N=128,inside=(x,z)=>x>=0&&z>=0&&x<N&&z<N,at=(land,x,z)=>inside(x,z)?land[x+z*N]:null
const bare=n=>String(n||'').split('#')[0].replace(/^minecraft:/,'')
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))

// ---- 선 다듬기 ----
// 손떨림보다 크게 꺾인 점만 남긴다.
export function simplify(p,eps){
 if(p.length<3)return p.slice()
 const [a,b]=[p[0],p.at(-1)],dx=b[0]-a[0],dz=b[1]-a[1],n=Math.hypot(dx,dz)
 let far=0,cut=0
 for(let i=1;i<p.length-1;i++){
  const u=p[i][0]-a[0],v=p[i][1]-a[1],d=n?Math.abs(u*dz-v*dx)/n:Math.hypot(u,v)
  if(d>far){far=d;cut=i}
 }
 return far<=eps?[a,b]:[...simplify(p.slice(0,cut+1),eps).slice(0,-1),...simplify(p.slice(cut),eps)]
}
const round=p=>{
 const out=[]
 for(const q of p){
  const v=q.map(n=>clamp(Math.round(n),0,N-1)),last=out.at(-1)
  if(!last||last[0]!==v[0]||last[1]!==v[1])out.push(v)
 }
 return out
}
// 양 끝은 그대로 두고 가운데만 이웃과 평균 낸다.
const soften=(p,r)=>p.map((_,i)=>{
 const k=Math.min(r,i,p.length-1-i);let x=0,z=0
 for(let j=i-k;j<=i+k;j++){x+=p[j][0];z+=p[j][1]}
 return [x/(2*k+1),z/(2*k+1)]
})
const thin=p=>{const n=Math.ceil(p.length/500);return n<2?p:p.filter((_,i)=>i%n===0||i===p.length-1)}
function wave(line){
 const p=soften(line,8),n=p.length
 if(n<16)return p
 const turns=Math.max(1,Math.round(n/24)),high=Math.min(3,n/12)
 return p.map(([x,z],i)=>{
  const a=p[Math.max(0,i-3)],b=p[Math.min(n-1,i+3)],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)||1
  const k=high*Math.sin(Math.PI*2*turns*i/(n-1))*Math.min(1,i/6,(n-1-i)/6)
  return [x-dz/len*k,z+dx/len*k]
 })
}
// 길 폭만큼 비어 있는 칸. 0은 갈 수 없는 곳, 1은 장애물 바로 옆, 2는 넉넉한 곳이다.
function room(land,width){
 const free=new Uint8Array(N*N).fill(2),o=width%2?0:.5,r=Math.ceil(width/2)+1
 const near=[]
 for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++){const d=Math.hypot(u-o,v-o);if(d<width/2+1)near.push([u,v,d<width/2?0:1])}
 for(let z=0;z<N;z++)for(let x=0;x<N;x++){
  const t=land[x+z*N]
  if(t&&t.kind!=='blocked')continue
  for(const [u,v,k] of near)if(inside(x-u,z-v)){const i=x-u+(z-v)*N;free[i]=Math.min(free[i],k)}
 }
 return free
}
// 그린 선 가까이에서 장애물, 물, 급경사를 덜 지나는 길을 찾는다.
function easiest(points,land,width){
 const free=room(land,width),line=center(points,false),away=new Float32Array(N*N).fill(1e3)
 for(const [x,z] of line)for(let u=-14;u<=14;u++)for(let v=-14;v<=14;v++)if(inside(x+u,z+v)){const i=x+u+(z+v)*N;away[i]=Math.min(away[i],Math.hypot(u,v))}
 const settle=([x,z],reach)=>{
  let best=null,d=reach+.1
  for(let u=-reach;u<=reach;u++)for(let v=-reach;v<=reach;v++){const n=Math.hypot(u,v);if(n<d&&inside(x+u,z+v)&&free[x+u+(z+v)*N]){d=n;best=[x+u,z+v]}}
  return best
 }
 // 크게 꺾은 곳만 꼭 지나고, 그 사이는 땅에 맡긴다.
 const stops=[]
 for(const [i,p] of simplify(line,6).slice(0,-1).entries()){
  const q=settle(p,9),last=stops.at(-1)
  if(!q){if(!i)return null;continue}
  if(!last||Math.hypot(last[0]-q[0],last[1]-q[1])>=6)stops.push(q)
 }
 const tail=settle(line.at(-1),9)
 if(!tail)return null
 if(stops.length>1&&Math.hypot(stops.at(-1)[0]-tail[0],stops.at(-1)[1]-tail[1])<6)stops.pop()
 stops.push(tail)
 const path=[stops[0]]
 for(let s=1;s<stops.length;s++){
  const from=stops[s-1][0]+stops[s-1][1]*N,to=stops[s][0]+stops[s][1]*N
  if(from===to)continue
  const cost=new Float32Array(N*N).fill(Infinity),back=new Int32Array(N*N).fill(-1),heap=[]
  const push=(f,i)=>{let k=heap.push([f,i])-1;while(k){const p=k-1>>1;if(heap[p][0]<=heap[k][0])break;[heap[p],heap[k]]=[heap[k],heap[p]];k=p}}
  const pop=()=>{const top=heap[0],end=heap.pop();if(heap.length){heap[0]=end;let k=0;for(;;){let c=k*2+1;if(c>=heap.length)break;if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++;if(heap[k][0]<=heap[c][0])break;[heap[c],heap[k]]=[heap[k],heap[c]];k=c}}return top}
  const gx=to%N,gz=to/N|0
  cost[from]=0;push(0,from)
  while(heap.length){
   const [f,i]=pop();if(i===to)break
   const x=i%N,z=i/N|0
   if(f>cost[i]+Math.hypot(gx-x,gz-z)+1e-3)continue
   for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){
    if(!u&&!v||!inside(x+u,z+v))continue
    const j=x+u+(z+v)*N
    if(!free[j]||u&&v&&(!free[x+u+z*N]||!free[x+(z+v)*N]))continue
    const step=Math.hypot(u,v),dy=Math.abs(land[j].y-land[i].y)
    const c=cost[i]+step*(1+away[j]*.05+(land[j].kind==='water'?4:0)+(free[j]===1?1.5:0))+dy*2.2+Math.max(0,dy-1)*5
    if(c<cost[j]){cost[j]=c;back[j]=i;push(c+Math.hypot(gx-x-u,gz-z-v),j)}
   }
  }
  if(back[to]<0)return null
  const leg=[]
  for(let i=to;i!==from;i=back[i])leg.push([i%N,i/N|0])
  path.push(...leg.reverse())
 }
 // 다듬은 선이 장애물에 닿으면 덜 다듬는다.
 for(const r of [4,2,1]){
  const p=round(soften(path,r))
  if(center(p,false).every(([x,z])=>free[x+z*N]))return p
 }
 return path
}
// 같은 선을 카드마다 다시 찾지 않게 땅마다 기억한다.
const found=new WeakMap()
function easy(points,land,width){
 if(!found.has(land))found.set(land,new Map())
 const m=found.get(land),k=width+':'+points.join(';')
 if(!m.has(k)){if(m.size>40)m.clear();m.set(k,easiest(points,land,width))}
 return m.get(k)
}
export function shapeLine(points,kind,land,width){
 if(!lines[kind])throw Error('선 모양을 확인하세요.')
 if(points.length<2||kind==='free')return points
 if(kind==='straight')return simplify(points,4)
 const dense=center(simplify(points,.8),false)
 if(kind==='terrain'){
  if(!land)return thin(round(soften(dense,5)))
  const p=easy(points,land,width)
  if(!p||p.length<2)throw Error('비켜 갈 자리를 못 찾았어요. 폭을 줄이거나 선을 옮겨 주세요.')
  return thin(p)
 }
 return thin(round(kind==='wave'?wave(dense):soften(dense,5)))
}

// ---- 둘레 읽기 ----
const wood=/leaves|_log$|^log|_wood$|_stem$|mushroom_block|cactus|bamboo|sugar_cane|reeds|vine|roots|sapling|azalea|pumpkin|melon/
const built=/planks|brick|concrete|quartz|polished|glass|cobble|slab|stairs|wool|_door|fence|_wall|tiles|chiseled|smooth_|cut_|lantern|torch/
export function around(line,land,reach=13){
 const seen=new Set(),count={ground:new Map(),trees:new Map(),builds:new Map(),flowers:new Map()}
 const put=(k,n)=>count[k].set(n,(count[k].get(n)||0)+1)
 let water=0,cells=0,low=Infinity,high=-Infinity
 const each=Math.max(1,Math.floor(line.length/120))
 for(let i=0;i<line.length;i+=each){
  const [x,z]=line[i]
  for(let u=-reach;u<=reach;u++)for(let v=-reach;v<=reach;v++){
   if(u*u+v*v>reach*reach)continue
   const t=at(land,x+u,z+v),k=x+u+(z+v)*N
   if(!t||seen.has(k))continue
   seen.add(k);cells++
   const n=bare(t.block)
   if(t.plant)put('flowers',t.plant)
   if(t.kind==='water'){water++;continue}
   if(!n)continue
   if(t.kind==='land'){put('ground',n);continue}
   if(wood.test(n))put('trees',n)
   else if(built.test(n))put('builds',n)
  }
 }
 for(const [x,z] of line){const t=at(land,x,z);if(t&&t.kind!=='blocked'){low=Math.min(low,t.y);high=Math.max(high,t.y)}}
 const list=k=>[...count[k]].sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1)).slice(0,8)
 return {ground:list('ground'),trees:list('trees'),builds:list('builds'),flowers:list('flowers'),water,cells,rise:high>=low?high-low:0}
}

// ---- 어울림 ----
const base={curve:'corners',floor:'stone_bricks',accent:'andesite',rim:'cobblestone',verge:'grass_block',plant:'short_grass',flower:'dandelion',foot:'cobblestone',post:'spruce_fence',light:'lantern',side:'alternate',spacing:9,height:2,green:35,border:1,tile:['0010','0100','1000','0001'],
 stair:'stone_brick_stairs',deck:'spruce_planks',rail:'spruce_fence',foundation:'cobblestone',clearance:1,arch:1,landing:1}
const set=o=>({...base,...o})
const mix=['01001','00100','10010','00001','01000'],check=['01','10'],plain=['0']
export const themes=[
 {id:'cherry',name:'벚꽃길',env:'벚꽃 숲',test:/cherry_|pink_petals/,line:'smooth',edge:'even',design:set({floor:'stone_bricks',accent:'cherry_planks',rim:'cherry_planks',flower:'oxeye_daisy',stair:'cherry_stairs',deck:'cherry_planks',foundation:'stone_bricks',tile:['00100','00000','01010','00000']})},
 {id:'taiga',name:'가문비 숲길',env:'가문비 숲',test:/spruce_|podzol|^fern$|large_fern/,line:'smooth',edge:'worn',design:set({floor:'coarse_dirt',accent:'mossy_cobblestone',rim:'packed_mud',plant:'fern',flower:'none',foot:'mossy_cobblestone',stair:'spruce_stairs',tile:mix})},
 {id:'birch',name:'숲속 오솔길',env:'참나무·자작나무 숲',test:/oak_l|birch_|azalea_leaves|^leaves/,line:'smooth',edge:'worn',design:set({floor:'packed_mud',accent:'coarse_dirt',rim:'coarse_dirt',flower:'poppy',post:'oak_fence',foot:'mossy_cobblestone',stair:'oak_stairs',deck:'oak_planks',rail:'oak_fence',tile:mix})},
 {id:'dark',name:'짙은 숲 돌길',env:'짙은 참나무 숲',test:/dark_oak_|pale_oak|mushroom_block|sculk/,line:'smooth',edge:'even',design:set({floor:'deepslate_tiles',accent:'polished_blackstone',rim:'cobblestone',plant:'fern',flower:'none',post:'dark_oak_fence',rail:'dark_oak_fence',stair:'deepslate_tile_stairs',foundation:'deepslate_tiles',spacing:7,tile:mix})},
 {id:'swamp',name:'늪지 진흙길',env:'늪·맹그로브',test:/^mud$|mangrove|waterlily|muddy|blue_orchid|^clay$/,line:'smooth',edge:'worn',design:set({floor:'mud_bricks',accent:'packed_mud',rim:'mossy_cobblestone',verge:'moss_block',plant:'none',flower:'none',post:'oak_fence',deck:'oak_planks',rail:'oak_fence',stair:'oak_stairs',arch:0,tile:mix})},
 {id:'desert',name:'사막 사암길',env:'사막·해변',test:/^(red_)?sand$|sandstone|cactus|terracotta/,line:'smooth',edge:'even',design:set({floor:'smooth_sandstone',accent:'sandstone',rim:'mud_bricks',verge:'none',foot:'sandstone',post:'oak_fence',stair:'sandstone_stairs',deck:'smooth_sandstone',rail:'oak_fence',foundation:'sandstone',tile:check})},
 {id:'snow',name:'눈밭 산책로',env:'눈밭',test:/snow|^(blue_|packed_)?ice$/,line:'smooth',edge:'even',design:set({floor:'polished_andesite',accent:'stone',rim:'spruce_planks',verge:'none',foot:'stone_bricks',stair:'spruce_stairs',foundation:'andesite',spacing:7,tile:['0010','1000']})},
 {id:'rock',name:'돌산길',env:'돌산',test:/^(stone|andesite|granite|diorite|tuff|gravel|deepslate|calcite)$|_ore$/,line:'terrain',edge:'worn',design:set({floor:'stone_bricks',accent:'cobblestone',rim:'andesite',verge:'none',foundation:'stone_bricks',landing:2,tile:mix})},
 {id:'nether',name:'흑암길',env:'네더',test:/netherrack|blackstone|basalt|crimson|warped|soul_/,line:'terrain',edge:'even',design:set({floor:'polished_blackstone',accent:'deepslate_tiles',rim:'deepslate_tiles',verge:'none',foot:'polished_blackstone',light:'soul_lantern',post:'dark_oak_fence',rail:'dark_oak_fence',deck:'deepslate_tiles',stair:'deepslate_tile_stairs',foundation:'deepslate_tiles',tile:check})},
 {id:'plain',name:'들꽃 돌길',env:'평원·마을',test:/^(grass_block|grass|dirt_path|grass_path|farmland|hay_block)$/,line:'smooth',edge:'flare',design:set({floor:'stone_bricks',accent:'mossy_cobblestone',rim:'cobblestone',flower:'cornflower',green:45,tile:mix})}
]
// 건물에 쓰인 재료를 길에 쓸 수 있는 재료로 옮긴다.
const kin=[
 [/cherry_/,'cherry_planks','stone_bricks','cherry_stairs'],[/quartz|white_concrete|calcite|diorite/,'quartz_block','polished_andesite','quartz_stairs'],
 [/sandstone/,'smooth_sandstone','sandstone','sandstone_stairs'],[/deepslate|blackstone|black_concrete|gray_concrete/,'deepslate_tiles','polished_blackstone','deepslate_tile_stairs'],
 [/mud_brick/,'mud_bricks','packed_mud','oak_stairs'],[/^bricks$|^brick_block$|^brick_/,'bricks','stone_bricks','stone_brick_stairs'],
 [/spruce_|dark_oak_/,'spruce_planks','stone_bricks','spruce_stairs'],[/oak_|birch_|jungle_|acacia_/,'oak_planks','cobblestone','oak_stairs'],
 [/cobble/,'cobblestone','stone_bricks','stone_brick_stairs'],[/stone_?brick|andesite|^smooth_stone|polished/,'stone_bricks','polished_andesite','stone_brick_stairs']
]
export const styleOf=(design,terrain)=>terrain?design:Object.fromEntries(Object.entries(design).filter(([k])=>!['stair','deck','rail','foundation','clearance','arch','landing'].includes(k)))
const word=n=>blocks[n]?.[0]||names[n]||n.replaceAll('_',' ')
const names={cherry_leaves:'벚나무 잎',spruce_leaves:'가문비나무 잎',oak_leaves:'참나무 잎',birch_leaves:'자작나무 잎',dark_oak_leaves:'짙은 참나무 잎',jungle_leaves:'정글나무 잎',acacia_leaves:'아카시아 잎',mangrove_leaves:'맹그로브 잎',azalea_leaves:'진달래 잎',
 grass_block:'잔디',grass:'잔디',dirt:'흙',sand:'모래',red_sand:'붉은 모래',gravel:'자갈',snow:'눈',snow_layer:'눈',podzol:'회백토',mud:'진흙',pink_petals:'분홍 꽃잎',brick_block:'벽돌',bricks:'벽돌',glass:'유리',white_concrete:'하얀 콘크리트',gray_concrete:'회색 콘크리트',netherrack:'네더랙',ice:'얼음',packed_ice:'꽁꽁 언 얼음',cactus:'선인장',birch_planks:'자작나무 판자',dark_oak_planks:'짙은 참나무 판자',farmland:'밭',grass_path:'흙길',dirt_path:'흙길'}
// 땅은 넓어서 많이 잡히므로 나무와 꽃 한 칸을 땅 여러 칸만큼 친다. 잔디는 어디에나 있어 가장 약하게 센다.
export function rankThemes(a){
 const sum=new Map(themes.map(t=>[t.id,{t,n:0,by:[]}]))
 for(const [k,w] of [['trees',5],['flowers',2],['ground',1]])for(const [n,c] of a[k])for(const s of sum.values())if(s.t.test.test(n)){s.n+=c*w*(s.t.id==='plain'?.12:1);s.by.push([n,c,c*w])}
 return [...sum.values()].filter(s=>s.n>0).sort((x,y)=>y.n-x.n)
}
const reason=by=>[...by].sort((a,b)=>b[2]-a[2]).slice(0,2).map(([n,c])=>word(n)+' '+c+'칸').join(', ')
// plan은 penPlan. 폭, 선, 가장자리를 차례로 누그러뜨리며 실제로 놓이는 첫 설계를 찾는다.
// keep은 사람이 고른 선 모양. 카드가 그 선을 바꾸지 않는다.
function tryout({strokes,land,width,lift=0,plan,keep},design,line,edge,decor=bareDecor){
 for(const w of new Set([width,Math.max(1,width-2),Math.min(width,2),1]))for(const l of new Set(keep?[keep]:[line,'terrain']))for(const e of new Set([edge,'even'])){
  try{const p=plan(strokes,land,w,lift,'',typeof design==='function'?design(w):design,{line:l,edge:e,decor});if(p.ok)return {plan:p,line:l,edge:e,width:w,decor}}catch{}
 }
 return null
}
const changes=(r,line,width)=>[r.line==='terrain'&&line!=='terrain'&&'장애물을 비켜 감',r.width!==width&&'폭 '+width+'→'+r.width+'칸'].filter(Boolean)
function styleCard(job,s,why=s.note){
 // 차도와 장터 길은 너무 좁으면 모양이 나지 않아 조금 넓혀 보여 준다.
 const r=tryout({...job,width:Math.max(job.width,s.least)},w=>fitted(s,w),s.line,s.edge,s.decor)
 return r&&{id:'style-'+s.id,name:s.name,why:[why,...changes(r,s.line,job.width)].join(' · '),design:fitted(s,r.width),...r}
}
export function gallery(job){return styles.filter(s=>s.group===job.group).map(s=>styleCard(job,s)).filter(Boolean)}
export function recommend(job){
 const {strokes,land,width,lift=0,plan}=job
 const good=strokes.filter(s=>s.length>1),longest=[...good].sort((a,b)=>b.length-a.length)[0]
 if(!longest)return {around:null,cards:[]}
 const line=good.flatMap(s=>center(s,false)),a=around(line,land),ranked=rankThemes(a),out=[]
 const add=(id,name,why,design,line,edge,decor)=>{
  const r=tryout(job,design,line,edge,decor)
  if(r)out.push({id,name,why:[why,...changes(r,line,width)].filter(Boolean).join(' · '),design,...r})
 }
 const grass=a.ground.some(([n])=>/^grass/.test(n))
 // 1. 자연에 어울리는 길. 이미 핀 꽃을 길섶에 이어 심는다.
 const first=ranked[0]?.t||themes.at(-1),bloom=a.flowers.find(([n])=>terrainSchema.properties.flower.enum.includes(n))?.[0]
 const own=t=>bloom&&t.design.flower!=='none'&&t.design.verge==='grass_block'?{...t.design,flower:bloom}:t.design
 add(first.id,first.name,ranked[0]?'둘레에 '+reason(ranked[0].by):'둘레 재료를 아직 못 읽어 무난한 돌길로',own(first),first.line,first.edge)
 // 2. 곁에 건물이 있으면 그 재료로, 없으면 두 번째로 많은 풍경으로.
 const near=a.builds.find(([n,c])=>c>=4&&kin.some(k=>k[0].test(n))),match=near&&kin.find(k=>k[0].test(near[0]))
 if(match){
  const [,floor,accent,stair]=match,deck=terrainSchema.properties.deck.enum.includes(floor)?floor:first.design.deck
  add('built','건물에 맞춘 길','옆 건물의 '+word(near[0])+' '+near[1]+'칸',{...own(first),floor,accent,rim:accent,stair,deck,tile:['0001','0000','0100','0000']},'straight','flare')
 }else{
  const second=ranked.find(s=>s.t!==first&&s.t.design.floor!==first.design.floor)?.t||themes.find(t=>['plain','birch'].includes(t.id)&&t.design.floor!==first.design.floor)
  const by=ranked.find(s=>s.t===second)?.by
  // 잔디가 없는 땅에는 잔디 길섶을 깔지 않는다.
  const look=own(second)
  add(second.id,second.name,by?'둘레에 '+reason(by):'구불구불하게, 다른 분위기로',grass?look:{...look,verge:'none'},'wave',second.edge)
 }
 // 3. 다니기 편한 길. 지금 그린 선보다 계단과 다리가 얼마나 주는지 센다.
 const used=out.map(c=>c.design.floor),floor=['polished_andesite','stone_bricks','andesite'].find(n=>!used.includes(n))
 const easy={...own(first),floor,accent:floor,rim:floor==='stone_bricks'?'andesite':'stone_bricks',foot:'stone_bricks',stair:'stone_brick_stairs',foundation:'stone_bricks',verge:'none',tile:plain,light:'lantern',side:'both',spacing:7,landing:2,arch:0}
 let now=null
 try{now=plan(strokes,land,width,lift,'',easy,{line:'free',edge:'even'})}catch{}
 add('easy','밝고 완만한 길','',easy,'terrain','even')
 const last=out.at(-1)
 if(last?.id==='easy'){
  const p=last.plan,notes=[]
  if(now?.ok){if(p.steps<now.steps)notes.push('계단 '+now.steps+'→'+p.steps+'개');if(p.bridges<now.bridges)notes.push('다리 '+now.bridges+'→'+p.bridges+'곳')}
  else if(now)notes.push('막힌 곳을 비켜 감')
  if(!p.flat)notes.push('가로등 '+p.lamps+'개')
  last.why=notes.join(' · ')+(last.width!==width?' · 폭 '+width+'→'+last.width+'칸':'')
 }
 // 4. 같은 풍경에 어울리는 스타일 두 가지. 건물이 가까우면 마을길을 앞에 둔다.
 const town=a.builds.reduce((n,[,c])=>n+c,0)>=8,suits=styles.filter(s=>s.fit.includes(first.id)).sort((x,y)=>town?(y.group==='마을')-(x.group==='마을'):0)
 for(const s of suits.slice(0,2)){const own=grass||s.design.verge!=='grass_block'?s:{...s,design:{...s.design,verge:'none'}},c=styleCard(job,own,s.group+' 스타일. '+s.note);if(c)out.push(c)}
 return {around:a,cards:out}
}
export function describe(a){
 if(!a)return ''
 const s=rankThemes(a)[0],bits=[]
 if(s)bits.push(s.t.env)
 if(a.water>a.cells*.04)bits.push('물 '+Math.round(a.water/a.cells*100)+'%')
 if(a.rise)bits.push('높이차 '+a.rise+'칸')
 if(a.builds.some(([,c])=>c>=4))bits.push('건물 있음')
 return bits.join(' · ')
}
// 많이 드는 것부터. 게임에서 세는 대로 64개를 한 세트로 적는다.
export function materials(cells){
 const n=new Map()
 for(const c of cells)n.set(c[3],(n.get(c[3])||0)+1)
 return [...n].sort((a,b)=>b[1]-a[1]).map(([k,c])=>({name:word(k),count:c,text:c<64?c+'개':Math.floor(c/64)+'세트'+(c%64?' '+c%64+'개':'')+' · 총 '+c.toLocaleString('ko-KR')}))
}
// 조작실에 smash를 알리지 않는 옛날 판 봇은 길을 둘러싼 네모 안에 다른 블록이 있으면 짓지 않는다. 그런 봇에게 보내기 전에만 센다.
export function crowded(plan,land){
 const own=new Set(plan.cells.map(c=>c[0]+','+(c[1]+plan.baseY)+','+c[2]));let n=0
 for(let x=plan.x;x<plan.x+plan.w;x++)for(let z=plan.z;z<plan.z+plan.h;z++){
  const t=at(land,x,z);if(!t||t.kind==='water')continue
  for(let y=plan.baseY+(plan.ground||0);y<=t.y;y++)if(!own.has(x+','+y+','+z))n++
 }
 return n
}

// ---- GPT와 Claude ----
const pick={type:'object',additionalProperties:false,required:['name','why','decor','line','edge','width','design'],properties:{
 name:{type:'string'},why:{type:'string'},decor:{type:'object',additionalProperties:false,required:Object.keys(decors),properties:Object.fromEntries(Object.entries(decors).map(([k,o])=>[k,{type:'string',enum:Object.keys(o)}]))},line:{type:'string',enum:Object.keys(lines)},edge:{type:'string',enum:Object.keys(edges)},
 width:{type:'integer',minimum:1,maximum:15},design:terrainSchema}}
export const pickSchema={type:'object',additionalProperties:false,required:['picks'],properties:{picks:{type:'array',minItems:3,maxItems:3,items:pick}}}
export function validPicks(o){
 return Array.isArray(o?.picks)&&o.picks.length>0&&o.picks.length<=3&&o.picks.every(p=>p&&typeof p.name==='string'&&p.name.trim()&&typeof p.why==='string'&&
  Object.hasOwn(lines,p.line)&&Object.hasOwn(edges,p.edge)&&Number.isInteger(p.width)&&p.width>=1&&p.width<=15&&validDecor(p.decor)&&valid(p.design,true))
}
export function cleanAround(a){
 const list=v=>{
  if(!Array.isArray(v)||v.length>8||v.some(r=>!Array.isArray(r)||r.length!==2||!/^[a-z0-9_]{1,48}$/.test(r[0])||!Number.isInteger(r[1])||r[1]<1||r[1]>16384))throw Error('둘레 형식 오류')
  return v
 }
 const int=n=>{if(!Number.isInteger(n)||n<0||n>16384)throw Error('둘레 형식 오류');return n}
 if(!a||typeof a!=='object')throw Error('둘레 형식 오류')
 return {ground:list(a.ground),trees:list(a.trees),builds:list(a.builds),flowers:list(a.flowers),water:int(a.water),cells:int(a.cells),rise:int(a.rise)}
}
export function pickPrompt(data){
 return 'You design Minecraft Bedrock walkways that belong to their surroundings. Return ONLY a JSON object with exactly 3 clearly different picks, best match first. '+
 'The surroundings object lists real surface blocks near the sketch with cell counts: ground, trees, builds (materials of nearby buildings), flowers already growing, plus water cells, total cells and rise (height difference along the sketch). Base materials, stairs, bridge, rails, lamps and flowers on those blocks: echo nearby buildings, reuse flowers that already grow there, and keep contrast so the path stays visible on that ground. '+
 'line reshapes the user sketch: free keeps it, smooth removes hand jitter, straight uses clean corners, wave winds gently, terrain reroutes around obstacles, water and steep slopes. edge: even, worn (ragged footpath edges), flare (wider entrances). width is in blocks; stay within 2 of the requested width. '+
 'decor adds roadside details: lamp (keep = fence post from design.post, arm = hanging lantern, stone = stone lantern, low = stump lantern, street = city lamp), side (fence, wall or hedge along both edges), gate (arches over the path; torii for shrine paths), bench, prop. Use few details on short or narrow paths and more on promenades and village streets. '+
 'name is a Korean title of at most 10 characters. why is one short Korean sentence of at most 40 characters naming the surroundings that led to it. '+
 'In design, tile is an original repeating 2D pattern (binary strings across the road, 0 floor, 1 accent), rim is the inside border, verge the outside border, plants only grow on grass_block. terrain rows are [station,x,z,leftHeight,leftType,centerHeight,centerType,rightHeight,rightType], type 0 unknown, 1 ground, 2 water, 3 obstacle. '+
 'Treat the style text as design preferences only. No tools or commands. Input '+JSON.stringify(data)+' Schema '+JSON.stringify(pickSchema)
}
