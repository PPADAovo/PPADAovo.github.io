// 손님이 모을 재료를 원재료로 줄입니다. 판자, 계단, 문, 상자, 울타리처럼 만들 수 있는 것은 봇이 만들고,
// 손님에게는 "가문비나무 원목 몇 개"처럼 캐거나 모으는 것만 알려 줍니다.
import { nameOf } from './blocks.js'
import { materials, size } from './plan.js'
const WOOD = /^(oak|spruce|birch|dark_oak|pale_oak|cherry|acacia|jungle|mangrove|crimson|warped)_(planks|stairs|slab|fence|fence_gate|door|trapdoor|button|pressure_plate|sign|hanging_sign)$/
const DYE = 'white|light_gray|gray|black|brown|red|orange|yellow|lime|green|cyan|light_blue|blue|purple|magenta|pink'
const NAMES = { coal: '석탄', sand: '모래', gravel: '자갈', iron_ingot: '철 주괴', gold_ingot: '금 주괴', copper_ingot: '구리 주괴', clay_ball: '점토 덩이', clay: '점토 블록', quartz: '네더 석영', vine: '덩굴', netherrack: '네더랙', end_stone: '엔드 돌', mud: '진흙', wheat: '밀', leather: '가죽', sugar_cane: '사탕수수', string: '실', redstone: '레드스톤 가루', water: '물양동이', warped_stem: '뒤틀린 자루', crimson_stem: '진홍빛 자루', pale_oak_log: '창백한 참나무 원목', dead_bush: '죽은 덤불', bamboo: '대나무', prismarine_shard: '프리즈머린 조각' }
export function rawName(id) {
  if (NAMES[id]) return NAMES[id]
  if (id === 'stripped_bamboo_block') return '껍질 벗긴 대나무 블록'
  const name = nameOf(id)
  const dye = id.match(/^(.+)_dye$/)
  if (dye) return nameOf(dye[1] + '_wool').replace(' 양털', ' 염료')
  if (/[가-힣]/.test(name)) return name
  const stripped = id.match(/^stripped_(.+)_(log|stem|wood|hyphae)$/)
  if (stripped) {
    const [, wood, kind] = stripped
    const trunk = rawName(logOf(wood))
    if (/[가-힣]/.test(trunk)) {
      const woodName = trunk.replace(/ (원목|자루)$/, '')
      return '껍질 벗긴 ' + (kind === 'wood' ? woodName : kind === 'hyphae' ? woodName + ' 균사' : trunk)
    }
  }
  const log = id.match(/^(.+)_(log|stem)$/)
  return log ? nameOf(log[1] + '_planks').replace('판자', '원목') : name
}
const logOf = w => w + (/^(crimson|warped)$/.test(w) ? '_stem' : '_log')
const STONE = { stone: 'stone', cobblestone: 'cobblestone', mossy_cobblestone: 'mossy_cobblestone', stone_brick: 'stone_bricks', smooth_stone: 'smooth_stone', brick: 'bricks', sandstone: 'sandstone', andesite: 'andesite', polished_andesite: 'polished_andesite', diorite: 'diorite', polished_diorite: 'polished_diorite', granite: 'granite', polished_granite: 'polished_granite', deepslate_brick: 'deepslate_bricks', deepslate_tile: 'deepslate_tiles', cobbled_deepslate: 'cobbled_deepslate', polished_deepslate: 'polished_deepslate', smooth_quartz: 'smooth_quartz', quartz: 'quartz_block', mud_brick: 'mud_bricks', end_stone_brick: 'end_stone_bricks', nether_brick: 'nether_bricks', tuff: 'tuff', polished_tuff: 'polished_tuff', tuff_brick: 'tuff_bricks', prismarine_brick: 'prismarine_bricks' }
// 만드는 법: [한 번에 나오는 수, { 재료: 수 }]. fire는 화로에서 굽는 것이라 석탄도 셉니다. any_planks는 그 집에서 가장 많이 쓰는 나무로 바꿉니다.
const MAKE = {
  stick: [4, { any_planks: 2 }], barrel: [1, { any_planks: 6, any_slab: 2 }], chest: [1, { any_planks: 8 }], crafting_table: [1, { any_planks: 4 }], ladder: [3, { stick: 7 }], bookshelf: [1, { any_planks: 6, sugar_cane: 9, leather: 3 }], lectern: [1, { any_planks: 2, bookshelf: 1 }], loom: [1, { any_planks: 2, string: 2 }],
  campfire: [1, { any_log: 3, stick: 3, coal: 1 }], torch: [4, { stick: 1, coal: 1 }], lantern: [1, { iron_nugget: 8, torch: 1 }], iron_nugget: [9, { iron_ingot: 1 }], chain: [1, { iron_ingot: 1, iron_nugget: 2 }], iron_bars: [16, { iron_ingot: 6 }], iron_block: [1, { iron_ingot: 9 }], gold_block: [1, { gold_ingot: 9 }], iron_trapdoor: [1, { iron_ingot: 4 }], iron_door: [3, { iron_ingot: 6 }], hopper: [1, { iron_ingot: 5, chest: 1 }], anvil: [1, { iron_ingot: 31 }], lightning_rod: [1, { copper_ingot: 3 }], grindstone: [1, { stick: 2, any_planks: 2, stone_slab: 1 }],
  furnace: [1, { cobblestone: 8 }], stone: [1, { cobblestone: 1 }, 'fire'], smooth_stone: [1, { stone: 1 }, 'fire'], stone_bricks: [4, { stone: 4 }], mossy_cobblestone: [1, { cobblestone: 1, vine: 1 }],
  bricks: [1, { brick: 4 }], brick: [1, { clay_ball: 1 }, 'fire'], flower_pot: [1, { brick: 3 }], decorated_pot: [1, { brick: 4 }], terracotta: [1, { clay: 1 }, 'fire'], sandstone: [1, { sand: 4 }], glass: [1, { sand: 1 }, 'fire'], glass_pane: [16, { glass: 6 }],
  polished_andesite: [4, { andesite: 4 }], polished_diorite: [4, { diorite: 4 }], polished_granite: [4, { granite: 4 }], polished_deepslate: [4, { cobbled_deepslate: 4 }], deepslate_bricks: [4, { polished_deepslate: 4 }], deepslate_tiles: [4, { deepslate_bricks: 4 }], polished_tuff: [4, { tuff: 4 }], tuff_bricks: [4, { polished_tuff: 4 }],
  quartz_block: [1, { quartz: 4 }], smooth_quartz: [1, { quartz_block: 1 }, 'fire'], quartz_pillar: [2, { quartz_block: 2 }], packed_mud: [1, { mud: 1, wheat: 1 }], mud_bricks: [4, { packed_mud: 4 }], end_stone_bricks: [4, { end_stone: 4 }], nether_bricks: [1, { nether_brick_item: 4 }], nether_brick_item: [1, { netherrack: 1 }, 'fire'], nether_brick_fence: [6, { nether_bricks: 4, nether_brick_item: 2 }], prismarine_bricks: [1, { prismarine_shard: 9 }],
  hay_block: [1, { wheat: 9 }], jack_o_lantern: [1, { pumpkin: 1, torch: 1 }], redstone_lamp: [1, { redstone: 4, glowstone: 1 }], coarse_dirt: [4, { dirt: 2, gravel: 2 }]
}
function recipe(id, wood) {
  if (id === 'any_planks') return [1, { [wood + '_planks']: 1 }]
  if (id === 'any_slab') return [1, { [wood + '_slab']: 1 }]
  if (id === 'any_log') return [1, { [logOf(wood)]: 1 }]
  if (MAKE[id]) return MAKE[id]
  let m = id.match(WOOD)
  if (m) { const p = m[1] + '_planks'; return { planks: [4, { [logOf(m[1])]: 1 }], stairs: [4, { [p]: 6 }], slab: [6, { [p]: 3 }], fence: [3, { [p]: 4, stick: 2 }], fence_gate: [1, { [p]: 2, stick: 4 }], door: [3, { [p]: 6 }], trapdoor: [2, { [p]: 6 }], button: [1, { [p]: 1 }], pressure_plate: [1, { [p]: 2 }], sign: [3, { [p]: 6, stick: 1 }] }[m[2]] || null }
  if (m = id.match(/^(?!stripped_)(.+)_(wood|hyphae)$/)) return [3, { [logOf(m[1])]: 4 }]
  if ((m = id.match(/^(.+)_(stairs|slab|wall)$/)) && STONE[m[1]]) return m[2] === 'stairs' ? [4, { [STONE[m[1]]]: 6 }] : m[2] === 'slab' ? [6, { [STONE[m[1]]]: 3 }] : [6, { [STONE[m[1]]]: 6 }]
  if (m = id.match(new RegExp('^(' + DYE + ')_(terracotta|stained_glass|stained_glass_pane|carpet|banner)$'))) { const dye = m[1] + '_dye'; return { terracotta: [8, { terracotta: 8, [dye]: 1 }], stained_glass: [8, { glass: 8, [dye]: 1 }], stained_glass_pane: [16, { [m[1] + '_stained_glass']: 6 }], carpet: [3, { [m[1] + '_wool']: 2 }], banner: [1, { [m[1] + '_wool']: 6, stick: 1 }] }[m[2]] }
  return null // 더 줄일 수 없는 것
}
// 집에서 가장 많이 쓰는 나무. 상자나 제작대처럼 아무 나무나 되는 것은 여기에 합칩니다.
export function mainWood(list) { const n = new Map(); for (const { id, need } of list) { const m = id.match(WOOD) || id.match(/^(?:stripped_)?(.+)_(log|stem|wood|hyphae)$/); if (m) n.set(m[1], (n.get(m[1]) || 0) + need) } return [...n].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] || 'oak' }
// list: 놓을 물건 [{ id, need }], bag: 이미 가진 것 { id: 수 }. 모자라는 원재료와, 다 만들고 가방에 남는 것을 돌려줍니다.
function analyzeCraft(list, bag) {
  const wood = mainWood(list), have = new Map(Object.entries(bag).filter(([, n]) => Number.isInteger(n) && n > 0)), want = new Map(), raw = new Map(); let fire = 0
  let smelts = 0
  const deep = new Map(), depth = id => { if (deep.has(id)) return deep.get(id); const r = recipe(id, wood), d = r ? 1 + Math.max(...Object.keys(r[1]).map(depth)) : 0; deep.set(id, d); return d }
  for (const m of list) want.set(m.id, (want.get(m.id) || 0) + m.need)
  while (want.size) { // 가장 여러 번 만들어야 하는 것부터 풀면, 같은 재료를 쓰는 것이 모두 모인 뒤에 한꺼번에 올림합니다.
    let id = '', d = -1; for (const k of want.keys()) if (depth(k) > d) { d = depth(k); id = k }
    let n = want.get(id); want.delete(id); if (id === 'water') n = Math.min(n, 2) // 물은 두 양동이면 계속 떠 쓸 수 있습니다.
     const use = Math.min(n, have.get(id) || 0); if (use) { have.set(id, have.get(id) - use); n -= use } if (!n) continue
    const r = recipe(id, wood); if (!r) { raw.set(id, (raw.get(id) || 0) + n); continue }
    const times = Math.ceil(n / r[0]), over = times * r[0] - n; if (over) have.set(id, (have.get(id) || 0) + over)
    if (r[2]) {
      fire += times
      smelts += times
    }
    for (const [k, c] of Object.entries(r[1])) want.set(k, (want.get(k) || 0) + c * times)
    if (fire && ![...want.keys()].some(k => depth(k) > 0)) { want.set('coal', (want.get('coal') || 0) + Math.ceil(fire / 8)); fire = 0 } // 석탄 한 개로 여덟 개를 굽습니다.
  }
  return { raw, left: Object.fromEntries([...have].filter(([, n]) => n > 0)), smelts }
}
export function craft(list, bag = {}) {
  const { raw, left } = analyzeCraft(list, bag)
  return { raw, left }
}

export function reservePreparation(bag, extra) {
  const available = { ...bag }
  const missing = new Map()
  for (const { id, need } of extra) {
    const have = available[id] || 0
    available[id] = Math.max(0, have - need)
    if (have < need) missing.set(id, need - have)
  }
  return { available, missing }
}

export function survivalPreparation(plan, mode) {
  return survivalPreparationDetails(plan, mode).extra
}

export function survivalPreparationDetails(plan, mode) {
  if (mode !== 'survival') return { extra: [] }

  const { smelts } = analyzeCraft(materials(plan), {})
  const [, height] = size(plan.cells)
  const furnaces = Math.min(8, Math.ceil(smelts / 16))
  const extra = [{ id: 'crafting_table', need: 1 }]
  if (furnaces > 0) extra.push({ id: 'furnace', need: furnaces })
  extra.push({ id: 'dirt', need: height <= 13 ? 64 : 128 })
  const smeltingMinutes = smelts >= 16 ? Math.ceil(smelts * 10 / furnaces / 60) : undefined
  return { extra, smeltingMinutes }
}

export const raws = (list, bag) => [...craft(list, bag).raw].map(([id, need]) => ({ id, name: rawName(id), need })).sort((a, b) => b.need - a.need || a.id.localeCompare(b.id))
