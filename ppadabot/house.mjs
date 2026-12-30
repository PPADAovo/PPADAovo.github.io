// 건축실 도면을 빠다봇이 지을 수 있는 형태로 옮깁니다. 건축실 화면과 봇이 같은 파일을 씁니다.
// 칸은 그대로 옮기고 이름만 베드락 것으로 바꿉니다. 도면에 통나무 방향이 없으면 가장 길게 이어진 쪽으로 눕힙니다.
import {DYE,layers,code,CODE} from './banner.mjs?v=road1'
const NAME={note_block:'noteblock',cobblestone_stairs:'stone_stairs',end_stone_brick_stairs:'end_brick_stairs',prismarine_brick_stairs:'prismarine_bricks_stairs',chain:'iron_chain',cobweb:'web',stone_slab:'normal_stone_slab',oak_trapdoor:'trapdoor',oak_door:'wooden_door',oak_fence_gate:'fence_gate',oak_button:'wooden_button',oak_pressure_plate:'wooden_pressure_plate',lily_pad:'waterlily',snow_block:'snow',bricks:'brick_block',nether_bricks:'nether_brick',red_nether_bricks:'red_nether_brick',end_stone_bricks:'end_bricks',terracotta:'hardened_clay',jack_o_lantern:'lit_pumpkin',dirt_path:'grass_path',dead_bush:'deadbush',flowering_azalea_leaves:'azalea_leaves_flowered',melon:'melon_block',sugar_cane:'reeds',powered_rail:'golden_rail',spawner:'mob_spawner'}
const PILLAR=/_log$|_wood$|_stem$|_hyphae$|^hay_block$|_pillar$|^basalt$|^polished_basalt$|^bone_block$|^deepslate$/
const DOWN=/tulip$|^poppy$|^dandelion$|bluet$|orchid$|^allium$|daisy$|^cornflower$|fern$|_bush$|^lilac$|^peony$|^sunflower$|grass$|^lily_of|sapling$|petals$|^bamboo$/
const TALL=/^(rose_bush|lilac|peony|sunflower|large_fern|tall_grass)$/
export function kind(n){return /_stairs$/.test(n)?'stairs':/_slab$/.test(n)?'slab':/trapdoor$/.test(n)?'trap':/_door$/.test(n)?'door':/_fence_gate$/.test(n)?'gate':/_banner$/.test(n)?'banner':/_sign$/.test(n)?'sign':/_button$/.test(n)?'button':n==='ladder'?'ladder':/_carpet$/.test(n)?'mat':n==='lantern'||n==='soul_lantern'?'lantern':/^(lectern|campfire|soul_campfire|loom|furnace|smoker|blast_furnace|chest|decorated_pot|stonecutter|anvil|grindstone|hopper|lightning_rod)$/.test(n)?'face':n==='chain'?'pillar':n==='flower_pot'?'pot':n==='water'?'water':n!=='mushroom_stem'&&PILLAR.test(n)?'pillar':DOWN.test(n)?'plant':/torch$/.test(n)?'torch':'cube'}
export function convert(plan){
  const cells=plan.cells,at=new Map(cells.map(c=>[c[0]+','+c[1]+','+c[2],c])),pal=[],seen=new Map(),out=[]
  const run=(c,a)=>{let n=1;for(const s of [1,-1])for(let i=1;i<40;i++){const p=[c[0],c[1],c[2]];p[a]+=s*i;const v=at.get(p.join());if(!v||v[3]!==c[3])break;n++}return n}
  for(const c of cells){
    const [x,y,z,name,state='']=c,w=new Set(String(state).split('+')),k=kind(name),e={k,b:NAME[name]||name}
    if(k==='door'&&w.has('upper'))continue // 아래 칸을 놓으면 위 칸은 저절로 생깁니다.
    if(TALL.test(name)&&(w.has('upper')||!w.has('lower')&&at.get(x+','+(y-1)+','+z)?.[3]===name))continue
    const f=['front','back','left','right'].find(v=>w.has(v));if(f)e.f=f
    if(/^(stairs|slab|trap)$/.test(k))e.h=w.has('top')?'top':w.has('bottom')?'bottom':undefined
    if((k==='trap'||k==='gate')&&w.has('open'))e.o=1
    if(k==='lantern'&&w.has('hanging'))e.up=1
    if(k==='pot'&&state){const plant=state.replace(/^potted_/,'');e.pot=NAME[plant]||plant}
    if(k==='banner'){e.b='wall_banner';e.i='banner';e.m=DYE.indexOf(name.replace(/_banner$/,''));const l=layers(state);if(l.length)e.p=code(l)}
    if(k==='sign'){const t=name.replace(/_(?:wall_)?sign$/,'');e.i=t+'_sign';e.b=t==='oak'?'wall_sign':t==='dark_oak'?'darkoak_wall_sign':t+'_wall_sign'}
    if(k==='pillar'){const a=/axis_([xyz])/.exec(state),n=[run(c,0),run(c,1),run(c,2)],m=Math.max(...n);e.a=a?a[1]:name==='chain'?f?/left|right/.test(f)?'x':'z':'y':n[1]===m||m<3?'y':n[0]===m?'x':'z'}
    const id=JSON.stringify(e);let i=seen.get(id);if(i===undefined){i=pal.push(e)-1;seen.set(id,i)}
    out.push(x,y,z,i)
  }
  const max=a=>cells.reduce((m,c)=>Math.max(m,c[a]),0)+1
  return {title:String(plan.title).slice(0,120),ground:plan.ground||0,size:[max(0),max(1),max(2)],total:cells.length,pal,cells:out}
}
// 받은 도면이 정상인지 확인합니다. 봇은 이 검사를 지난 것만 짓습니다.
const word=/^[a-z0-9_]{1,60}$/,ENUM={f:/^(front|back|left|right)$/,h:/^(top|bottom)$/,a:/^[xyz]$/}
export function sound(h){
  if(!h||typeof h.title!=='string'||!h.title.trim()||h.title.length>120||/[\x00-\x1f]/.test(h.title)||!Array.isArray(h.size)||h.size.length!==3||!h.size.every(n=>Number.isInteger(n)&&n>0&&n<=128)||!Number.isInteger(h.ground)||h.ground<0||h.ground>40)return false
  if(!Array.isArray(h.pal)||!h.pal.length||h.pal.length>600||!h.pal.every(e=>e&&word.test(e.k)&&word.test(e.b)&&(e.i===undefined||word.test(e.i))&&(e.pot===undefined||word.test(e.pot))&&(e.m===undefined||Number.isInteger(e.m)&&e.m>=0&&e.m<16)&&(e.p===undefined||typeof e.p==='string'&&e.k==='banner'&&CODE.test(e.p))&&Object.entries(ENUM).every(([k,r])=>e[k]===undefined||r.test(e[k]))))return false
  if(!Array.isArray(h.cells)||!h.cells.length||h.cells.length%4||h.cells.length>65000*4)return false
  const seen=new Set();for(let i=0;i<h.cells.length;i+=4){const [x,y,z,p]=h.cells.slice(i,i+4);if(![x,y,z,p].every(Number.isInteger)||x<0||y<0||z<0||x>=h.size[0]||y>=h.size[1]||z>=h.size[2]||p<0||p>=h.pal.length)return false;const k=x+y*128+z*16384;if(seen.has(k))return false;seen.add(k)}
  return Number.isInteger(h.total)&&h.total>0&&h.total<=65000
}
const through=async(bytes,stream,most=0)=>{const r=new Blob([bytes]).stream().pipeThrough(stream).getReader(),parts=[];let n=0;for(;;){const {done,value}=await r.read();if(done)break;n+=value.length;if(most&&n>most){await r.cancel();throw Error('도면이 너무 큼')}parts.push(value)}const out=new Uint8Array(n);let at=0;for(const p of parts){out.set(p,at);at+=p.length}return out}
export async function pack(h){const b=await through(new TextEncoder().encode(JSON.stringify(h)),new CompressionStream('gzip'));let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)}
export async function unpack(s){return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(await through(Uint8Array.from(atob(s),c=>c.charCodeAt(0)),new DecompressionStream('gzip'),12e6)))}
