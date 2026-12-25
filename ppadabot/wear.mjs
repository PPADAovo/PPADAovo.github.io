// 방어력 칸과 남은 내구도. 봇이 보낸 가방 정보만으로 셈하므로 예전 판 봇에서도 보입니다.
const PARTS=['helmet','chestplate','leggings','boots']
// 투구, 흉갑, 각반, 장화의 방어력. 다 입으면 다이아몬드가 20입니다.
const ARMOR={leather:[1,3,2,1],copper:[2,4,3,1],golden:[2,5,3,1],chainmail:[2,5,4,1],iron:[2,6,5,2],diamond:[3,8,6,3],netherite:[3,8,6,3],turtle:[2,0,0,0]}
const BREAKS=/_(?:helmet|chestplate|leggings|boots|sword|pickaxe|axe|shovel|hoe|spear)$|^(?:elytra|shield|bow|crossbow|trident|shears|fishing_rod|flint_and_steel|mace|brush|carrot_on_a_stick|warped_fungus_on_a_stick)$/
const bare=name=>String(name).replace(/^minecraft:/,'')
// 입은 갑옷의 방어력 0~20. 가방을 아직 못 받았으면 NaN입니다.
export function armorPoints(gear){
  if(!Array.isArray(gear))return NaN
  let sum=0
  for(const it of gear.slice(0,4)){
    if(!it?.name)continue
    const n=bare(it.name),cut=n.lastIndexOf('_'),part=PARTS.indexOf(n.slice(cut+1))
    sum+=ARMOR[n.slice(0,cut)]?.[part]||0
  }
  return Math.min(20,sum)
}
// 닳는 물건이면 남은 내구도를, 아니면 null을 줍니다. left와 max는 새 판 봇만 보내고 예전 판은 백분율(wear)만 보냅니다.
export function wearOf(it){
  if(!it?.name)return null
  const exact=it.max>0&&Number.isFinite(it.left),known=Number.isFinite(it.wear)
  if(!exact&&!known&&!BREAKS.test(bare(it.name)))return null
  const raw=exact?100*it.left/it.max:known?it.wear:100
  // 조금이라도 남았으면 0%로, 조금이라도 닳았으면 100%로 쓰지 않습니다.
  const pct=Math.max(raw>0?1:0,Math.min(raw<100?99:100,Math.round(raw)))
  return {pct,text:pct+'%',long:exact?it.left.toLocaleString('ko-KR')+' / '+it.max.toLocaleString('ko-KR')+' ('+pct+'%)':pct+'%',ink:'hsl('+Math.round(pct*1.2)+' 95% 50%)',low:pct<=20}
}
