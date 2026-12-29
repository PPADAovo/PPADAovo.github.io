// 블록 이름표와 색. 그림은 게임 것을 쓰지 않고 여기 적힌 색과 무늬로 직접 그립니다.
// [색, 무늬, 한글 이름, 만들 수 있는 모양(s 계단, h 반 블록, f 울타리, w 담장)]
const wood = { oak: ['#b8935a', '참나무', '#7a6038'], spruce: ['#7d5c36', '가문비나무', '#4a3520'], birch: ['#d6c58c', '자작나무', '#ddd9cc'], dark_oak: ['#4d3219', '짙은 참나무', '#3b2a17'], cherry: ['#e6b8b0', '벚나무', '#3f2230'], acacia: ['#b3643a', '아카시아나무', '#6f665c'], jungle: ['#a87a55', '정글나무', '#5d4a22'], mangrove: ['#7c3a35', '맹그로브나무', '#574733'] }
const base = {
  stone: ['#8b8b8b', 'noise', '돌', 'sh'], cobblestone: ['#838383', 'cobble', '조약돌', 'shw'], mossy_cobblestone: ['#72805f', 'cobble', '이끼 낀 조약돌', 'shw'],
  stone_bricks: ['#8a8a88', 'brick', '석재 벽돌', 'shw'], smooth_stone: ['#a5a5a5', 'edge', '매끄러운 돌', 'h'], bricks: ['#a05a48', 'brick', '벽돌', 'shw'], sandstone: ['#ded2a0', 'layer', '사암', 'shw'],
  andesite: ['#8d8f8f', 'noise', '안산암', 'shw'], polished_andesite: ['#969a9b', 'edge', '윤나는 안산암', 'sh'], diorite: ['#c6c6c6', 'noise', '섬록암', 'shw'], granite: ['#9c6b58', 'noise', '화강암', 'shw'],
  deepslate_bricks: ['#4b4b4f', 'brick', '심층암 벽돌', 'shw'], deepslate_tiles: ['#3a3a3e', 'tile', '심층암 타일', 'shw'], cobbled_deepslate: ['#525257', 'cobble', '심층암 조약돌', 'shw'], polished_deepslate: ['#4c4c50', 'edge', '윤나는 심층암', 'shw'], tuff: ['#6d6e66', 'noise', '응회암', ''], calcite: ['#e2e3df', 'noise', '방해석', ''],
  quartz_block: ['#ede8e0', 'edge', '석영 블록', ''], smooth_quartz: ['#f1ede6', 'plain', '매끄러운 석영', 'sh'], mud_bricks: ['#8c6a51', 'brick', '진흙 벽돌', 'shw'], packed_mud: ['#906c50', 'noise', '다진 진흙', ''], end_stone_bricks: ['#dfe3a9', 'brick', '엔드 석재 벽돌', 'shw'], nether_bricks: ['#33191d', 'brick', '네더 벽돌', 'shwf'],
  dirt: ['#87613f', 'noise', '흙', ''], grass_block: ['#6fa046', 'noise', '잔디 블록', ''], gravel: ['#85807e', 'noise', '자갈', ''], sand: ['#dfd3a2', 'noise', '모래', ''], podzol: ['#6a4a22', 'noise', '회백토', ''], moss_block: ['#5d7632', 'noise', '이끼 블록', ''], snow_block: ['#f4fbfb', 'plain', '눈 블록', ''], clay: ['#a2a7b4', 'plain', '점토', ''], obsidian: ['#1b1427', 'noise', '흑요석', ''],
  glass: ['#cfe8ee', 'glass', '유리', ''], glass_pane: ['#cfe8ee', 'glass', '유리판', ''], bookshelf: ['#a5804b', 'shelf', '책장', ''], hay_block: ['#c9a527', 'layer', '건초 더미', ''], crafting_table: ['#93663a', 'edge', '제작대', ''], barrel: ['#8a6238', 'plank', '통', ''], chest: ['#a0742d', 'edge', '상자', ''], furnace: ['#767676', 'edge', '화로', ''],
  lantern: ['#f0b04c', 'glow', '랜턴', ''], torch: ['#ffce62', 'glow', '횃불', ''], sea_lantern: ['#bfe3dc', 'glow', '바다 랜턴', ''], glowstone: ['#e8b765', 'glow', '발광석', ''], shroomlight: ['#f39a4c', 'glow', '버섯불', ''], campfire: ['#d9742c', 'glow', '모닥불', ''],
  ladder: ['#a5804b', 'plank', '사다리', ''], iron_bars: ['#8e908f', 'plain', '철창', ''], chain: ['#454b58', 'plain', '사슬', ''], flower_pot: ['#7c4536', 'plain', '화분', ''], water: ['#3f76d9', 'water', '물', ''], cobweb: ['#e8eaea', 'plain', '거미줄', ''],
  poppy: ['#d8342a', 'plant', '양귀비', ''], dandelion: ['#f4d63a', 'plant', '민들레', ''], cornflower: ['#5273e0', 'plant', '수레국화', ''], azure_bluet: ['#eef2df', 'plant', '선애기별꽃', ''], allium: ['#b77fe0', 'plant', '알리움', ''], oxeye_daisy: ['#f2f2e8', 'plant', '데이지', ''], fern: ['#5f8f42', 'plant', '고사리', ''], sweet_berry_bush: ['#4a7a3a', 'plant', '달콤한 열매 덤불', ''],
  terracotta: ['#985e43', 'plain', '테라코타', ''], iron_block: ['#dcdcdc', 'edge', '철 블록', ''], gold_block: ['#f7d43e', 'edge', '금 블록', ''], pumpkin: ['#cf7a1c', 'layer', '호박', ''], jack_o_lantern: ['#e8932a', 'glow', '잭오랜턴', ''], azalea_leaves: ['#6d8a3a', 'leaves', '진달래 잎', ''],
}
const dye = { white: ['#e9ecec', '하얀색'], light_gray: ['#9b9b93', '회백색'], gray: ['#52575a', '회색'], black: ['#23232a', '검은색'], brown: ['#7a5232', '갈색'], red: ['#a8302a', '빨간색'], orange: ['#ee7a1d', '주황색'], yellow: ['#f5c42e', '노란색'], lime: ['#78bd27', '연두색'], green: ['#5a7429', '초록색'], cyan: ['#1b8f97', '청록색'], light_blue: ['#45b4d9', '하늘색'], blue: ['#39409f', '파란색'], purple: ['#7d32ac', '보라색'], magenta: ['#bf4ab5', '자홍색'], pink: ['#ee93b3', '분홍색'] }
export const BLOCKS = new Map()
const stem = n => n.replace(/_bricks$/, '_brick').replace(/_tiles$/, '_tile').replace(/^bricks$/, 'brick').replace(/_planks$/, '')
const put = (id, color, look, name, group) => BLOCKS.set(id, { id, color, look, name, group })
const shapes = (id, [color, look, name], make, group) => {
  const s = stem(id)
  if (make.includes('s')) put(s + '_stairs', color, look, name + ' 계단', group)
  if (make.includes('h')) put(s + '_slab', color, look, name + ' 반 블록', group)
  if (make.includes('w')) put(s + '_wall', color, look, name + ' 담장', group)
  if (make.includes('f')) put(s + '_fence', color, look, name + ' 울타리', group)
}
for (const [w, [c, n, log]] of Object.entries(wood)) {
  put(w + '_planks', c, 'plank', n + ' 판자', '나무'); put(w + '_log', log, 'log', n + ' 원목', '나무'); put('stripped_' + w + '_log', c, 'log', '껍질 벗긴 ' + n + ' 원목', '나무')
  shapes(w + '_planks', [c, 'plank', n], 'shf', '나무'); put(w + '_fence_gate', c, 'plank', n + ' 울타리 문', '나무'); put(w + '_door', c, 'door', n + ' 문', '문과 빛'); put(w + '_trapdoor', c, 'plank', n + ' 다락문', '문과 빛')
  put(w + '_leaves', { cherry: '#efb3cf', spruce: '#4d6b43', birch: '#7e9b4c' }[w] || '#5b8a35', 'leaves', n + ' 잎', '자연')
}
const groupOf = (id, look) => /glass|pane|bars/.test(id) ? '유리와 색' : look === 'glow' || /ladder|chest|barrel|table|furnace|shelf|pot|chain|cobweb/.test(id) ? '문과 빛' : look === 'plant' || look === 'leaves' || /dirt|grass|gravel|^sand$|podzol|moss_block|snow|clay|water|hay|pumpkin/.test(id) ? '자연' : '돌'
for (const [id, v] of Object.entries(base)) { const g = groupOf(id, v[1]); put(id, v[0], v[1], v[2], g); shapes(id, v, v[3], g) }
for (const [d, [c, n]] of Object.entries(dye)) {
  put(d + '_wool', c, 'noise', n + ' 양털', '유리와 색'); put(d + '_concrete', c, 'plain', n + ' 콘크리트', '유리와 색'); put(d + '_terracotta', mix(c, '#985e43', .55), 'plain', n + ' 테라코타', '유리와 색')
  put(d + '_stained_glass', c, 'glass', n + ' 색유리', '유리와 색'); put(d + '_stained_glass_pane', c, 'glass', n + ' 색유리판', '유리와 색'); put(d + '_carpet', c, 'noise', n + ' 양탄자', '유리와 색')
}
export function mix(a, b, t) { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('') }
export const GROUPS = ['나무', '돌', '유리와 색', '문과 빛', '자연']
// 표에 없는 블록(건축실 도면에서 온 것)은 이름에서 색을 짐작합니다.
export function look(id) {
  const b = BLOCKS.get(id) || EXTRA[id]; if (b) return b
  const d = Object.keys(dye).sort((a, b) => b.length - a.length).find(k => id.startsWith(k + '_')), w = Object.keys(wood).sort((a, b) => b.length - a.length).find(k => id.replace(/^stripped_/, '').startsWith(k))
  const near = [...BLOCKS.keys()].find(k => id.startsWith(k + '_') || id.startsWith(stem(k) + '_')), v = near && BLOCKS.get(near)
  return { id, name: id.replaceAll('_', ' '), group: '기타', color: d ? dye[d][0] : w ? wood[w][0] : v ? v.color : /leaves|fern|grass|bush|bamboo/.test(id) ? '#5b8a35' : /tulip|lilac|peony|rose/.test(id) ? '#d8648a' : '#9a9588', look: /leaves/.test(id) ? 'leaves' : /tulip|lilac|peony|rose|bush|bamboo|sapling|petals|orchid/.test(id) ? 'plant' : v?.look || 'noise' }
}
// 건축실 도면에만 나오는 블록. 설계 화면의 블록 목록에는 넣지 않습니다.
const EXTRA = Object.fromEntries(Object.entries({
  quartz_slab: ['#ede8e0', 'edge', '석영 반 블록'], quartz_stairs: ['#ede8e0', 'edge', '석영 계단'], quartz_pillar: ['#ebe5dc', 'log', '석영 기둥'], mushroom_stem: ['#cfccc3', 'plain', '버섯 줄기'], ice: ['#93b8f2', 'plain', '얼음'],
  stripped_spruce_wood: ['#7d5c36', 'log', '껍질 벗긴 가문비나무'], stripped_birch_wood: ['#d6c58c', 'log', '껍질 벗긴 자작나무'], stripped_warped_stem: ['#3a9691', 'log', '껍질 벗긴 뒤틀린 자루'], pale_oak_slab: ['#e4dad8', 'plank', '창백한 참나무 반 블록'], pale_oak_stairs: ['#e4dad8', 'plank', '창백한 참나무 계단'],
  polished_tuff: ['#626862', 'edge', '윤나는 응회암'], tuff_bricks: ['#62665f', 'brick', '응회암 벽돌'], tuff_brick_slab: ['#62665f', 'brick', '응회암 벽돌 반 블록'], blackstone: ['#2b252c', 'noise', '흑암'], polished_diorite: ['#c8c8ca', 'edge', '윤나는 섬록암'], polished_diorite_stairs: ['#c8c8ca', 'edge', '윤나는 섬록암 계단'], polished_granite: ['#9d6c5a', 'edge', '윤나는 화강암'],
  prismarine_bricks: ['#63ab9e', 'brick', '프리즈머린 벽돌'], dead_brain_coral_block: ['#7c7571', 'noise', '죽은 뇌 산호 블록'], dirt_path: ['#94793f', 'noise', '흙길'], coarse_dirt: ['#77553b', 'noise', '거친 흙'], farmland: ['#53331a', 'noise', '경작지'],
  brown_banner: ['#7a5232', 'plain', '갈색 현수막'], black_banner: ['#23232a', 'plain', '검은색 현수막'], red_banner: ['#a8302a', 'plain', '빨간색 현수막'], green_banner: ['#5a7429', 'plain', '초록색 현수막'], light_gray_banner: ['#9b9b93', 'plain', '회백색 현수막'], spruce_sign: ['#7d5c36', 'plank', '가문비나무 표지판'], dark_oak_sign: ['#4d3219', 'plank', '짙은 참나무 표지판'],
  loom: ['#a08a68', 'edge', '베틀'], iron_trapdoor: ['#cacaca', 'edge', '철 다락문'], redstone_lamp: ['#8a5a36', 'edge', '레드스톤 조명'], lectern: ['#ad8a54', 'plank', '독서대'], anvil: ['#4a4a4a', 'plain', '모루'], hopper: ['#4b4a4b', 'plain', '호퍼'], grindstone: ['#8c8c8c', 'plain', '숫돌'], decorated_pot: ['#8e4f3a', 'plain', '장식된 도자기'], spruce_button: ['#7d5c36', 'plank', '가문비나무 버튼'], lightning_rod: ['#c06a4e', 'plain', '피뢰침'],
  bamboo: ['#6f9a2e', 'plain', '대나무'], rose_bush: ['#c8302c', 'plant', '장미 덤불'], lilac: ['#c79bd0', 'plant', '라일락'], large_fern: ['#5f8f42', 'plant', '큰 고사리'], blue_orchid: ['#2faedb', 'plant', '파란 난초'], white_tulip: ['#eef0ee', 'plant', '하얀색 튤립'], red_tulip: ['#d8342a', 'plant', '빨간색 튤립'], orange_tulip: ['#e8842a', 'plant', '주황색 튤립'], spruce_sapling: ['#4a6b3a', 'plant', '가문비나무 묘목'], flowering_azalea_leaves: ['#8a7a5a', 'leaves', '꽃 핀 진달래 잎'],
}).map(([id, [color, look, name]]) => [id, { id, color, look, name, group: '기타' }]))
export const nameOf = id => look(id).name
// 손님 월드에 피해를 줄 수 있거나 봇이 손으로 놓을 수 없는 것은 어떤 도면에도 넣지 않습니다.
export const BANNED = /^(tnt|lava|fire|soul_fire|bedrock|barrier|spawner|mob_spawner|trial_spawner|vault|.*command_block|structure_.*|jigsaw|end_portal.*|end_gateway|nether_portal|respawn_anchor|end_crystal|wither_.*|sculk_shrieker|light|light_block|allow|deny|border_block|infested_.*|reinforced_deepslate|air)$/
