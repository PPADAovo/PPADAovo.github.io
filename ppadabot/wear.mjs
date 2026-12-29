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
// 붙어 있는 인챈트. 새 판 봇만 [이름, 단계]를 보냅니다(빠다씨 지시, 2026-12-29 14:41). 한 단계뿐인 것은 숫자를 안 붙입니다.
const MAGIC={protection:'보호',fire_protection:'화염 보호',feather_falling:'가벼운 착지',blast_protection:'폭발 보호',projectile_protection:'발사체 보호',thorns:'가시',respiration:'호흡',depth_strider:'물갈퀴',aqua_affinity:'친수성',sharpness:'날카로움',smite:'강타',bane_of_arthropods:'살충',knockback:'밀치기',fire_aspect:'발화',looting:'약탈',efficiency:'효율',silk_touch:'섬세한 손길',unbreaking:'내구성',fortune:'행운',mending:'수선',power:'힘',punch:'밀어내기',flame:'화염',infinity:'무한',luck_of_the_sea:'바다의 행운',lure:'미끼',frost_walker:'차가운 걸음',soul_speed:'영혼 가속',swift_sneak:'신속한 잠행',binding:'귀속 저주',binding_curse:'귀속 저주',vanishing:'소실 저주',vanishing_curse:'소실 저주',impaling:'찌르기',riptide:'급류',loyalty:'충성',channeling:'집전',multishot:'다중 발사',piercing:'관통',quick_charge:'빠른 장전',wind_burst:'돌풍',density:'육중',breach:'격파',lunge:'돌진'}
const SHORT={fire_protection:'화염',feather_falling:'착지',blast_protection:'폭발',projectile_protection:'발사',depth_strider:'갈퀴',aqua_affinity:'친수',sharpness:'날카',bane_of_arthropods:'살충',knockback:'밀침',silk_touch:'섬세',unbreaking:'내구',frost_walker:'빙결',soul_speed:'영혼',swift_sneak:'잠행',binding:'귀속',binding_curse:'귀속',vanishing:'소실',vanishing_curse:'소실'}
const ONCE=/^(silk_touch|mending|aqua_affinity|infinity|flame|binding|vanishing|channeling|multishot)/
export function magicOf(it,short=false){return Array.isArray(it?.ench)?it.ench.filter(v=>Array.isArray(v)&&typeof v[0]==='string').map(([n,l])=>(short&&SHORT[n]||MAGIC[n]||n.replaceAll('_',' '))+(ONCE.test(n)&&!(l>1)?'':(short?'':' ')+(Number(l)||1))):[]}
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
