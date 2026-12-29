// 재료 개수. 한 세트는 64개입니다. 금액도 이 합계로 셈하므로, 두 칸을 차지해도 하나로 놓는 것(문, 침대, 키 큰 꽃)은 한 개로 셉니다.
const num = (n) => n.toLocaleString('ko-KR')
export const SET = 64
const second = ([, , , id, state = '']) => {
  const s = state.split('+')
  return (/_door$|^(rose_bush|lilac|peony|sunflower|large_fern|tall_grass)$/.test(id) && s.includes('upper')) || (/(^|_)bed$/.test(id) && s.includes('head'))
}
// kinds: 칸마다의 재료 이름(큰 상자와 작은 상자를 나눈 것)
export function count(cells, kinds = cells.map((c) => c[3])) {
  const n = new Map(), add = (id, k) => n.set(id, (n.get(id) || 0) + k)
  cells.forEach((c, i) => {
    if (second(c)) return
    add(kinds[i], /_slab$/.test(c[3]) && /double/.test(c[4]) ? 2 : 1)
    if (c[3] === 'flower_pot' && /^[a-z][a-z0-9_]+$/.test(c[4] || '')) add(c[4], 1) // 화분에 심은 꽃
  })
  return n
}
export const sum = (n) => [...n.values()].reduce((a, b) => a + b, 0)
export const sets = (n) => {
  const a = Math.floor(n / SET), b = n % SET
  return [a && num(a) + '세트', (b || !a) && b + '블록'].filter(Boolean).join(' ')
}
