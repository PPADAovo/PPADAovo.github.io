// 5~8 방어구, 9~35 가방, 36~44 핫바, 45 보조 손. 실제 봇과 같은 칸 번호를 사용합니다.
const bare=name=>name.replace(/^minecraft:/,'')
export function gearSlot(name){
  const n=bare(name)
  if(/_helmet$|_head$|_skull$|^carved_pumpkin$/.test(n))return 5
  if(/_chestplate$|^elytra$/.test(n))return 6
  if(/_leggings$/.test(n))return 7
  if(/_boots$/.test(n))return 8
  if(n==='shield'||n==='totem_of_undying')return 45
  return 0
}
export const accepts=(slot,name)=>slot>=9||gearSlot(name)===slot
const limit=it=>it.maxStackSize||it.stackSize||(
  gearSlot(it.name)||it.wear!=null||/(?:_sword|_axe|_pickaxe|_shovel|_spear|_hoe|_boat|_bed|bow|_bucket|shears|fishing_rod|trident|flint_and_steel|mace|spyglass|potion)$/.test(it.name)?1:
  /^(bucket|snowball|egg|ender_pearl)$/.test(it.name)?16:64)
const range=(a,n)=>Array.from({length:n},(_,i)=>i+a)
const main=range(9,27),belt=range(36,9),space=[...main,...belt]
export function at(inv,id){
  if(id>=9&&id<36)return inv.main[id-9]
  if(id>=36&&id<=44)return inv.hotbar[id-36]
  if(id===45||id>=5&&id<=8)return inv.gear[id===45?4:id-5]
  throw Error('잘못된 가방 칸입니다')
}
function put(inv,id,it){
  if(id>=9&&id<36)inv.main[id-9]=it
  else if(id>=36&&id<=44)inv.hotbar[id-36]=it
  else inv.gear[id===45?4:id-5]=it
}
function remove(inv,id,count){
  const it=at(inv,id)
  put(inv,id,it.count===count?null:{...it,count:it.count-count})
}
function stack(a,b){
  return a.name===b.name&&a.glint===b.glint&&a.wear===b.wear&&limit(a)>1
}
export function insert(inv,it,slots=space){
  let left=it.count
  for(const empty of [false,true])for(const id of slots){
    const b=at(inv,id)
    if(empty?!!b:!b||!stack(it,b))continue
    const add=Math.min(left,limit(it)-(b?.count||0))
    if(add<=0)continue
    put(inv,id,{...it,count:(b?.count||0)+add})
    left-=add
    if(!left)return 0
  }
  return left
}
const planks=n=>n&&/_planks$/.test(n)
const log=n=>n&&/_(log|wood|stem|hyphae)$/.test(n)&&!/^(melon|pumpkin|mushroom|bamboo)_/.test(n)
const plankOf=n=>n.replace(/^stripped_/,'').replace(/_(log|wood|stem|hyphae)$/,'_planks')
const square=n=>[n,n,n,n]
const pair=n=>[n,null,n,null]
const blocks={stone:'stone_bricks',sand:'sandstone',red_sand:'red_sandstone',string:'white_wool',glowstone_dust:'glowstone',snowball:'snow_block',clay_ball:'clay',brick:'bricks',nether_brick:'nether_bricks',quartz:'quartz_block',prismarine_shard:'prismarine'}
const single={sugar_cane:['sugar',1],bone:['bone_meal',3],pumpkin:['pumpkin_seeds',4],melon_slice:['melon_seeds',1],iron_ingot:['iron_nugget',9],gold_ingot:['gold_nugget',9],dandelion:['yellow_dye',1],poppy:['red_dye',1]}
export function ingredients(inv){
  const have=new Map()
  for(const it of [...inv.main,...inv.hotbar])if(it)have.set(it.name,(have.get(it.name)||0)+it.count)
  return have
}
export function batches(inv,pattern){
  const have=ingredients(inv),need=new Map()
  for(const n of pattern)if(n)need.set(n,(need.get(n)||0)+1)
  return need.size?Math.min(...Array.from(need,([n,k])=>Math.floor((have.get(n)||0)/k))):0
}
// 2×2 배치. 좌우 반전과 이동, 순서가 없는 조합을 분리합니다.
export function resultFor(pattern){
  const a=pattern.map(n=>n&&bare(n)),ids=a.map((n,i)=>n?i:-1).filter(i=>i>=0)
  const used=ids.map(i=>a[i]),[n,m]=used
  const make=(name,count=1)=>({name,count})
  if(used.length===1){
    if(log(n))return make(plankOf(n),4)
    if(Object.hasOwn(single,n))return make(...single[n])
    if(planks(n))return make(n.replace(/planks$/,'button'))
  }
  if(used.length===2){
    const d=ids[1]-ids[0]
    if(d===2){
      if(planks(n)&&planks(m))return make('stick',4)
      if((n==='coal'||n==='charcoal')&&m==='stick')return make('torch',4)
      if(n==='redstone'&&m==='stick')return make('redstone_torch')
      if(n==='bamboo'&&m===n)return make('stick')
      if(n==='stick'&&m==='cobblestone')return make('lever')
    }
    if(n==='iron_ingot'&&m===n&&(d===3||ids[0]===1&&ids[1]===2))return make('shears')
    if(used.includes('iron_ingot')&&used.includes('flint'))return make('flint_and_steel')
    if(used.includes('pumpkin')&&used.includes('torch'))return make('jack_o_lantern')
    if(Math.floor(ids[0]/2)===Math.floor(ids[1]/2)&&n===m){
      if(planks(n))return make(n.replace(/planks$/,'pressure_plate'))
      if(n==='stone')return make('stone_pressure_plate')
      if(n.endsWith('_wool'))return make(n.replace(/wool$/,'carpet'),3)
    }
  }
  if(used.length===3){
    if(['sugar','spider_eye','brown_mushroom'].every(k=>used.includes(k)))return make('fermented_spider_eye')
    if(['sugar','egg','pumpkin'].every(k=>used.includes(k)))return make('pumpkin_pie')
  }
  if(used.length===4){
    if(used.every(planks))return make('crafting_table')
    if(used.every(k=>k===n)){
      if(Object.hasOwn(blocks,n))return make(blocks[n],n==='stone'?4:1)
      if(n.endsWith('_log'))return make(n.replace(/_log$/,'_wood'),3)
    }
  }
  return null
}
export function recipeChoices(inv){
  const have=ingredients(inv),names=[...have.keys()]
  const find=(fn,fallback)=>names.find(n=>fn(bare(n)))||fallback
  const wood=find(log,'oak_log'),plank=find(planks,'oak_planks'),fuel=find(n=>n==='coal'||n==='charcoal','coal')
  const boards=names.filter(n=>planks(bare(n))).flatMap(n=>Array(Math.min(have.get(n),4)).fill(n))
  while(boards.length<4)boards.push(plank)
  const patterns=[[wood],[boards[0],null,boards[1]],boards,[fuel,null,'stick'],['sugar_cane'],['bone'],square('stone'),square('sand'),square('string'),['iron_ingot',null,null,'flint'],[null,'iron_ingot','iron_ingot'],['pumpkin']]
  for(const n of names){
    const id=bare(n)
    if(log(id)&&n!==wood||Object.hasOwn(single,id)||planks(id))patterns.push([n])
    if(Object.hasOwn(blocks,id)||id.endsWith('_log'))patterns.push(square(n))
    if(planks(id)||id==='stone'||id.endsWith('_wool'))patterns.push([n,n])
  }
  patterns.push(['stick',null,'cobblestone'],['redstone',null,'stick'],pair('bamboo'),['pumpkin','torch'],['sugar','egg','pumpkin'],['sugar','spider_eye','brown_mushroom'])
  const seen=new Set(),out=[]
  for(const [i,row] of patterns.entries()){
    const pattern=Array.from({length:4},(_,j)=>row[j]?find(n=>n===bare(row[j]),row[j]):null)
    const key=pattern.join('|'),result=resultFor(pattern),times=batches(inv,pattern)
    if(!result||seen.has(key)||i>=12&&!times)continue
    seen.add(key);out.push({...result,pattern,times})
  }
  return out.sort((a,b)=>Number(!!b.times)-Number(!!a.times))
}
// 연습 모드 전용. 실서버에서는 서버가 보내온 상태와 미리보기를 사용합니다.
function preview(inv,key){
  const pattern=key.split(' ').map(v=>v==='-'?null:v)
  if(pattern.length!==4)return null
  const result=resultFor(pattern)
  return result&&batches(inv,pattern)?{key,...result}:null
}
function craft(inv,key,all){
  const pattern=key.split(' ').map(v=>v==='-'?null:v),result=preview(inv,key)
  if(!result)throw Error('조합이나 재료 수량을 확인하세요')
  const max=all?batches(inv,pattern):1
  let done=0
  while(done<max){
    const trial={...inv,main:inv.main.slice(),hotbar:inv.hotbar.slice()}
    for(const name of pattern)if(name){
      const id=space.find(slot=>at(trial,slot)?.name===name)
      if(!id)throw Error('재료가 부족합니다')
      remove(trial,id,1)
    }
    if(insert(trial,{name:result.name,count:result.count}))break
    inv.main=trial.main;inv.hotbar=trial.hotbar;done++
  }
  if(!done)throw Error('결과를 넣을 빈칸이 필요합니다')
  return {crafted:{name:result.name,count:done*result.count}}
}
export function practice(inv,cmd){
  const [action,...args]=cmd.split(' ')
  let report={}
  if(action==='look'||action==='craft'){
    const key=args.slice(0,4).join(' ')
    if(action==='craft')report=craft(inv,key,args[4]==='all')
    inv.pattern=key
  }else if(action==='hold'){
    if(!belt.includes(+args[0]))throw Error('핫바 칸을 확인하세요')
    inv.selected=+args[0]-36
  }else{
    const from=+args[0],it=at(inv,from)
    if(!it||it.name!==args.at(-1))throw Error('아이템이 바뀌었습니다')
    if(action==='drop'){
      const n=args[1]==='all'?it.count:Number(args[1])
      if(!Number.isInteger(n)||n<1||n>it.count)throw Error('수량을 확인하세요')
      remove(inv,from,n);report.dropped={...it,count:n}
    }else if(action==='quick'){
      const slots=main.includes(from)?belt:belt.includes(from)?main:space
      const left=insert(inv,it,slots)
      if(left===it.count)throw Error('옮길 공간이 없습니다')
      remove(inv,from,it.count-left)
    }else if(action==='move'){
      const to=+args[1],target=at(inv,to)
      if(from===to)return report
      if(!accepts(to,it.name))throw Error('그 칸에 장착할 수 없습니다')
      const amount=args[2]==='one'?1:args[2]==='half'?Math.ceil(it.count/2):it.count
      if(target&&!stack(it,target)){
        if(amount!==it.count||!accepts(from,target.name))throw Error('이 두 칸은 교환할 수 없습니다')
        put(inv,from,target);put(inv,to,it)
      }else{
        const moved=Math.min(amount,(to<9?1:limit(it))-(target?.count||0))
        if(moved<1)throw Error('이미 가득 찬 칸입니다')
        remove(inv,from,moved);put(inv,to,{...it,count:moved+(target?.count||0)})
      }
    }else throw Error('지원하지 않는 가방 동작입니다')
  }
  inv.preview=inv.pattern?preview(inv,inv.pattern):null
  return report
}
