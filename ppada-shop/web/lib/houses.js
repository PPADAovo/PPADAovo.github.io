// 처음부터 직접 설계한 집들입니다. 영상이나 남의 도면을 보고 옮긴 것이 아닙니다.
class Yard {
  constructor() { this.at = new Map() }
  put(x, y, z, b, s = '') { b ? this.at.set(x + ',' + y + ',' + z, [x, y, z, b, s]) : this.at.delete(x + ',' + y + ',' + z); return this }
  box(x, y, z, X, Y, Z, b, s) { for (let i = x; i <= X; i++) for (let j = y; j <= Y; j++) for (let k = z; k <= Z; k++) this.put(i, j, k, b, s); return this }
  walls(x, y, z, X, Y, Z, b, s) { for (let j = y; j <= Y; j++) { for (let i = x; i <= X; i++) this.put(i, j, z, b, s).put(i, j, Z, b, s); for (let k = z; k <= Z; k++) this.put(x, j, k, b, s).put(X, j, k, b, s) } return this }
  posts(x, z, X, Z, y, Y, b) { for (const [i, k] of [[x, z], [X, z], [x, Z], [X, Z]]) this.box(i, y, k, i, Y, k, b, 'axis_y'); return this }
  door(x, y, z, b, f) { return this.put(x, y, z, b, f + '+lower').put(x, y + 1, z, b, f + '+upper') }
  // 앞뒤로 기울어진 박공지붕. 처마는 한 칸 나옵니다. 용마루는 X 방향입니다.
  roof(x, y, z, X, Z, stair, block, slab, gable) {
    let a = z - 1, b = Z + 1, h = y; for (; a < b; a++, b--, h++) { for (let i = x - 1; i <= X + 1; i++) this.put(i, h, a, stair, 'back+bottom').put(i, h, b, stair, 'front+bottom'); if (gable) for (let k = a + 1; k < b; k++) this.put(x, h, k, gable).put(X, h, k, gable) }
    if (a === b) for (let i = x - 1; i <= X + 1; i++) this.put(i, h, a, h === y ? block : slab, h === y ? '' : 'bottom'), h > y && gable && this.put(x, h, a, slab, 'bottom').put(X, h, a, slab, 'bottom'); return this
  }
  plan() { const c = [...this.at.values()], m = [0, 1, 2].map(i => Math.min(...c.map(v => v[i]))); return { ground: 0, cells: c.map(v => [v[0] - m[0], v[1] - m[1], v[2] - m[2], v[3], v[4]]) } }
}
function cabin() { // 가문비 오두막
  const h = new Yard(); h.box(0, 0, 0, 10, 0, 8, 'cobblestone').walls(0, 1, 0, 10, 4, 8, 'spruce_planks').posts(0, 0, 10, 8, 1, 4, 'spruce_log').box(1, 0, 1, 9, 0, 7, 'oak_planks')
  h.door(5, 1, 0, 'spruce_door', 'front'); for (const x of [2, 8]) h.box(x, 2, 0, x, 3, 0, 'glass_pane').box(x, 2, 8, x, 3, 8, 'glass_pane'); for (const z of [3, 5]) h.box(0, 2, z, 0, 3, z, 'glass_pane').box(10, 2, z, 10, 3, z, 'glass_pane')
  h.roof(0, 5, 0, 10, 8, 'dark_oak_stairs', 'dark_oak_planks', 'dark_oak_slab', 'spruce_planks'); h.box(8, 1, 7, 8, 11, 7, 'cobblestone').box(8, 1, 7, 8, 1, 7, 'furnace', 'front').put(8, 12, 7, 'campfire')
  h.box(2, 0, -3, 8, 0, -1, 'spruce_planks'); for (const x of [2, 8]) h.box(x, 1, -3, x, 3, -3, 'spruce_fence'); h.box(2, 4, -3, 8, 4, -2, 'dark_oak_slab', 'bottom').put(5, 0, -4, 'spruce_stairs', 'back+bottom'); h.put(3, 1, -2, 'barrel').put(7, 3, -2, 'lantern', 'hanging')
  h.put(1, 1, 7, 'crafting_table').put(2, 1, 7, 'chest', 'front').put(1, 1, 1, 'lantern').put(9, 1, 1, 'lantern'); return h.plan()
}
function lighthouse() { // 줄무늬 등대
  const h = new Yard(), r = [4, 4, 4, 4, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3], ring = (y, R, b, fill) => { for (let x = -R - 1; x <= R + 1; x++) for (let z = -R - 1; z <= R + 1; z++) { const d = Math.hypot(x, z); if (d <= R + .4 && (fill || d > R - .7)) h.put(x, y, z, b) } }
  ring(0, 5, 'stone_bricks', true); r.forEach((R, i) => ring(i + 1, R, Math.floor(i / 3) % 2 ? 'red_concrete' : 'white_concrete')); ring(6, 4, 'white_concrete'); for (let y = 1; y <= 16; y++) h.put(0, y, 2, 'stone_bricks').put(0, y, 1, 'ladder', 'front')
  h.put(0, 1, -4, '').put(0, 2, -4, '').door(0, 1, -4, 'spruce_door', 'front'); for (const y of [5, 9, 13]) h.put(y === 5 ? 4 : 3, y, 0, 'glass').put(y === 5 ? -4 : -3, y, 0, 'glass')
  ring(16, 4, 'polished_andesite', true); h.put(0, 16, 1, 'ladder', 'front'); for (let x = -5; x <= 5; x++) for (let z = -5; z <= 5; z++) { const d = Math.hypot(x, z); if (d <= 4.4 && d > 3.3) h.put(x, 17, z, 'iron_bars') }
  for (let y = 17; y <= 19; y++) for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) { const m = Math.max(Math.abs(x), Math.abs(z)), n = Math.min(Math.abs(x), Math.abs(z)); if (m === 2 && n < 2) h.put(x, y, z, n === 0 && z === -2 && y < 19 ? '' : 'glass') }
  h.box(0, 17, 0, 0, 18, 0, 'sea_lantern'); ring(20, 3, 'red_concrete', true); ring(21, 2, 'red_concrete', true); h.put(0, 22, 0, 'red_concrete').put(0, 23, 0, 'lantern'); return h.plan()
}
function teahouse() { // 벚꽃 찻집
  const h = new Yard(); h.box(-1, 0, -1, 13, 0, 10, 'stone_bricks').box(0, 1, 0, 12, 1, 9, 'cherry_planks').posts(0, 0, 12, 9, 2, 5, 'cherry_log'); for (const x of [4, 8]) h.box(x, 2, 0, x, 5, 0, 'cherry_log', 'axis_y').box(x, 2, 9, x, 5, 9, 'cherry_log', 'axis_y')
  for (const z of [0, 9]) for (let x = 1; x < 12; x++) if (![4, 8].includes(x)) h.put(x, 2, z, 'white_terracotta').box(x, 3, z, x, 4, z, 'glass_pane').put(x, 5, z, 'cherry_planks'); for (const x of [0, 12]) for (let z = 1; z < 9; z++) h.put(x, 2, z, 'white_terracotta').box(x, 3, z, x, 4, z, z % 3 ? 'glass_pane' : 'cherry_planks').put(x, 5, z, 'cherry_planks')
  h.box(5, 2, 0, 7, 4, 0, '').put(5, 5, 0, 'cherry_planks').door(6, 2, 0, 'cherry_door', 'front').box(5, 2, 0, 5, 4, 0, 'cherry_planks').box(7, 2, 0, 7, 4, 0, 'cherry_planks').put(6, 4, 0, 'cherry_planks').box(5, 1, -1, 7, 1, -1, 'stone_brick_slab', 'bottom')
  h.roof(0, 6, 0, 12, 9, 'deepslate_tile_stairs', 'deepslate_tiles', 'deepslate_tile_slab', 'white_terracotta'); for (const x of [2, 6, 10]) h.put(x, 2, 5, 'cherry_fence').put(x, 3, 5, 'pink_carpet').put(x - 1, 2, 5, 'cherry_stairs', 'left+bottom').put(x + 1, 2, 5, 'cherry_stairs', 'right+bottom')
  h.box(1, 2, 8, 3, 2, 8, 'barrel').put(11, 2, 8, 'lantern').put(1, 2, 1, 'lantern').put(11, 2, 1, 'lantern')
  h.box(16, 0, 3, 16, 5, 3, 'cherry_log', 'axis_y'); for (let x = 13; x <= 19; x++) for (let y = 5; y <= 9; y++) for (let z = 0; z <= 6; z++) if (Math.hypot(x - 16, (y - 6.6) * 1.35, z - 3) < 3.1 && !(x === 16 && z === 3 && y === 5)) h.put(x, y, z, 'cherry_leaves'); h.box(14, 0, 1, 18, 0, 5, 'grass_block').put(16, 0, 3, 'cherry_log', 'axis_y').box(14, 0, 1, 14, 0, 5, 'grass_block'); for (const [x, z] of [[14, 1], [18, 2], [15, 5], [17, 1]]) h.put(x, 1, z, 'azure_bluet'); return h.plan()
}
function brick() { // 2층 벽돌집
  const h = new Yard(); h.box(0, 0, 0, 12, 0, 10, 'smooth_stone').box(1, 0, 1, 11, 0, 9, 'birch_planks').walls(0, 1, 0, 12, 4, 10, 'bricks').box(0, 5, 0, 12, 5, 10, 'smooth_stone').box(1, 5, 1, 11, 5, 9, 'birch_planks').walls(0, 6, 0, 12, 9, 10, 'bricks')
  h.door(6, 1, 0, 'dark_oak_door', 'front').box(5, 1, -1, 7, 1, -1, 'smooth_stone_slab', 'bottom').put(5, 3, -1, 'lantern', 'hanging').put(7, 3, -1, 'lantern', 'hanging').box(4, 4, -2, 8, 4, -1, 'smooth_stone_slab', 'bottom'); for (const x of [4, 8]) h.box(x, 0, -2, x, 3, -2, 'birch_fence')
  h.box(4, 0, -2, 8, 0, -1, 'smooth_stone'); for (const y of [2, 7]) { for (const x of [2, 9]) h.box(x, y, 0, x + 1, y + 1, 0, 'glass_pane').box(x, y, 10, x + 1, y + 1, 10, 'glass_pane'); for (const z of [2, 7]) h.box(0, y, z, 0, y + 1, z + 1, 'glass_pane').box(12, y, z, 12, y + 1, z + 1, 'glass_pane') } h.box(5, 7, 0, 7, 8, 0, 'glass_pane')
  for (let i = 0; i < 5; i++) h.put(11, i + 1, 3 + i, 'birch_stairs', 'back+bottom'), h.box(11, 0, 3 + i, 11, i, 3 + i, 'birch_planks'); h.box(11, 5, 3, 11, 5, 6, ''); h.put(11, 5, 7, 'birch_stairs', 'back+bottom')
  h.roof(0, 10, 0, 12, 10, 'deepslate_tile_stairs', 'deepslate_tiles', 'deepslate_tile_slab', 'bricks'); h.box(3, 11, 8, 3, 17, 8, 'bricks').put(3, 18, 8, 'campfire')
  h.put(1, 1, 9, 'bookshelf').put(2, 1, 9, 'bookshelf').put(3, 1, 9, 'furnace', 'front').put(4, 1, 9, 'crafting_table').box(3, 1, 3, 8, 1, 6, 'red_carpet').put(1, 1, 1, 'lantern').put(1, 6, 1, 'lantern').put(11, 6, 1, 'lantern'); for (const x of [1, 2, 10, 11]) h.put(x, 0, -1, 'grass_block').put(x, 1, -1, x % 2 ? 'poppy' : 'cornflower'); return h.plan()
}
function green() { // 유리 온실
  const h = new Yard(); h.box(0, 0, 0, 12, 0, 8, 'mud_bricks').walls(0, 1, 0, 12, 1, 8, 'mud_bricks').posts(0, 0, 12, 8, 2, 4, 'stripped_oak_log'); for (const z of [0, 8]) for (let x = 1; x < 12; x++) x % 4 ? h.box(x, 2, z, x, 4, z, 'glass') : h.box(x, 2, z, x, 4, z, 'stripped_oak_log', 'axis_y'); for (const x of [0, 12]) for (let z = 1; z < 8; z++) z % 4 ? h.box(x, 2, z, x, 4, z, 'glass') : h.box(x, 2, z, x, 4, z, 'stripped_oak_log', 'axis_y')
  h.door(6, 1, 0, 'oak_door', 'front').box(5, 1, 0, 5, 3, 0, 'stripped_oak_log', 'axis_y').box(7, 1, 0, 7, 3, 0, 'stripped_oak_log', 'axis_y').box(5, 4, 0, 7, 4, 0, 'stripped_oak_log', 'axis_x').put(6, 3, 0, 'stripped_oak_log', 'axis_x')
  for (let i = 0; i < 5; i++) { const y = 5 + i, a = i, b = 8 - i; for (let x = 0; x <= 12; x++) { const w = x % 4 ? 'glass' : 'stripped_oak_log', s = x % 4 ? '' : 'axis_z'; if (a < b) h.put(x, y, a, w, s).put(x, y, b, w, s); else h.put(x, y, a, 'stripped_oak_log', 'axis_x') } for (const x of [0, 12]) for (let z = a + 1; z < b; z++) h.put(x, y, z, 'glass') }
  for (const [a, b] of [[1, 3], [5, 7]]) { h.box(1, 0, a, 4, 0, b, 'grass_block').box(8, 0, a, 11, 0, b, 'grass_block') } const f = ['poppy', 'dandelion', 'cornflower', 'allium', 'azure_bluet', 'oxeye_daisy', 'fern']; let n = 0; for (const x of [1, 2, 3, 4, 8, 9, 10, 11]) for (const z of [1, 2, 3, 5, 6, 7]) if ((x * 3 + z * 5) % 4) h.put(x, 1, z, f[n++ % 7]); h.put(6, 1, 4, 'lantern').put(6, 1, 7, 'barrel'); return h.plan()
}
function tower() { // 이끼 낀 망루
  const h = new Yard(); h.box(0, 0, 0, 8, 0, 8, 'cobblestone').walls(1, 1, 1, 7, 9, 7, 'stone_bricks'); let s = 3; for (const c of [...h.at.values()]) if (c[1] && (s = s * 48271 % 2147483647) % 6 === 0) h.put(c[0], c[1], c[2], s % 2 ? 'mossy_cobblestone' : 'cobblestone')
  for (const [x, z] of [[1, 1], [7, 1], [1, 7], [7, 7]]) h.box(x, 1, z, x, 9, z, 'cobblestone'); h.put(4, 1, 1, '').put(4, 2, 1, '').door(4, 1, 1, 'spruce_door', 'front'); for (const y of [4, 7]) for (const [x, z] of [[4, 1], [1, 4], [7, 4]]) h.put(x, y, z, 'iron_bars'); h.box(3, 0, -1, 5, 0, -1, 'cobblestone')
  for (let y = 1; y <= 10; y++) h.put(4, y, 6, 'ladder', 'front'); h.box(0, 10, 0, 8, 10, 8, 'spruce_planks').put(4, 10, 6, 'ladder', 'front'); for (let i = 0; i <= 8; i++) for (const [x, z] of [[i, 0], [i, 8], [0, i], [8, i]]) { h.put(x, 9, z, 'spruce_slab', 'top'); h.put(x, 11, z, 'stone_brick_wall'); if (i % 2 === 0) h.put(x, 12, z, 'stone_brick_slab', 'bottom') }
  for (const [x, z] of [[1, 1], [7, 1], [1, 7], [7, 7]]) h.box(x, 11, z, x, 14, z, 'spruce_fence'); for (let i = 0; i < 4; i++) h.box(i, 15 + i, i, 8 - i, 15 + i, 8 - i, 'dark_oak_planks'); h.put(4, 19, 4, 'dark_oak_planks').put(4, 14, 4, 'lantern', 'hanging').put(2, 1, 2, 'chest', 'front').put(6, 1, 2, 'lantern'); return h.plan()
}
export const HOUSES = [
  { id: 'cabin', title: '굴뚝 있는 오두막', tag: '작은 집', about: '나무와 조약돌만 있으면 됩니다. 야생 첫 집으로 좋습니다.', plan: cabin() }, { id: 'brick', title: '2층 벽돌집', tag: '큰 집', about: '계단으로 오르내리는 2층집. 현관 지붕과 화단이 있습니다.', plan: brick() },
  { id: 'teahouse', title: '벚꽃 찻집', tag: '큰 집', about: '창이 넓은 찻집과 벚나무 한 그루.', plan: teahouse() }, { id: 'lighthouse', title: '줄무늬 등대', tag: '높은 건물', about: '사다리로 꼭대기까지 올라갈 수 있습니다.', plan: lighthouse() },
  { id: 'greenhouse', title: '유리 온실', tag: '작은 집', about: '꽃밭 네 칸과 유리 지붕. 밤에도 밝습니다.', plan: green() }, { id: 'tower', title: '이끼 낀 망루', tag: '높은 건물', about: '사방이 보이는 전망대. 돌이 많을 때 짓기 좋습니다.', plan: tower() }]
