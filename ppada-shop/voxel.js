// 블록 집을 입체로 그리는 엔진. 라이브러리 없이 WebGL2만 씁니다. 무늬는 모두 여기서 직접 만듭니다.
import { look } from './lib/blocks.js'
import { kind } from './lib/house.js'
const LOOKS = ['plain', 'noise', 'plank', 'log', 'logtop', 'brick', 'cobble', 'tile', 'edge', 'layer', 'shelf', 'leaves', 'glass', 'water', 'glow', 'plant', 'door', 'ground', 'mark', 'turf']
const S = 16, idx = Object.fromEntries(LOOKS.map((n, i) => [n, i]))
function paint() {
  const out = new Uint8Array(S * S * 4 * LOOKS.length); let seed = 11; const rnd = () => (seed = seed * 48271 % 2147483647) / 2147483647
  LOOKS.forEach((n, l) => {
    const rough = Array.from({ length: 256 }, rnd), cell = Array.from({ length: 9 }, () => [rnd() * 16, rnd() * 16, .8 + rnd() * .2])
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const r = rough[y * S + x], v = S - 1 - y, i = (l * S * S + y * S + x) * 4; let c = .97 + r * .03, a = 1, raw = null; const rim = x === 0 || y === 0 || x === 15 || y === 15
      if (n === 'noise') c = .86 + r * .14; else if (n === 'plank') c = v % 4 === 3 ? .72 : .9 + rough[(v >> 2) * 40 + (x >> 2)] * .1 - (x === [3, 11, 6, 14][v >> 2] ? .16 : 0)
      else if (n === 'log') c = .78 + rough[x * 3 % 256] * .2 - (r > .9 ? .1 : 0); else if (n === 'logtop') { const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); c = d > 6.6 ? .7 : 1.12 - (Math.floor(d) % 2) * .13 }
      else if (n === 'brick') c = v % 4 === 3 || (x + (v >> 2) % 2 * 4) % 8 === 7 ? .7 : .9 + r * .1; else if (n === 'tile') c = v % 8 === 7 || x % 8 === 7 ? .66 : .88 + r * .1
      else if (n === 'cobble') { const s = cell.map(([a, b, t]) => [Math.hypot(Math.min(Math.abs(x - a), 16 - Math.abs(x - a)), Math.min(Math.abs(y - b), 16 - Math.abs(y - b))), t]).sort((p, q) => p[0] - q[0]); c = s[1][0] - s[0][0] < 1 ? .66 : s[0][1] + r * .06 }
      else if (n === 'edge') c = rim ? .84 : .96 + r * .04; else if (n === 'layer') c = v > 12 ? 1 : v % 5 === 0 ? .83 : .92 + r * .06
      else if (n === 'shelf') { if (v < 2 || v > 13 || v === 7 || v === 8) c = .95; else raw = [[150, 60, 50], [60, 95, 130], [90, 120, 60], [190, 160, 90]][(x * 7 + (v > 8 ? 3 : 0)) % 4].map(k => k * (x % 3 === 2 ? .5 : .9)) }
      else if (n === 'leaves') { c = .7 + r * .36; a = r < .13 ? 0 : 1 } else if (n === 'glass') { c = 1; a = rim ? .8 : (x + v === 18 || x + v === 19) && x > 3 && x < 12 ? .55 : .2 } else if (n === 'water') { c = .9 + r * .1; a = .62 }
      else if (n === 'glow') c = rim ? .86 : 1.05 + r * .1; else if (n === 'plant') { const s = Math.hypot(x - 7.5, v - 10); if (s < 2.9) { c = s < 1.2 ? .8 : 1 } else if ((x === 7 || x === 8) && v < 9 || (v === 3 && x > 4 && x < 8) || (v === 5 && x > 7 && x < 11) || (v === 4 && (x === 4 || x === 11))) raw = [78, 122, 52]; else a = 0 }
      else if (n === 'door') { c = rim || x === 7 || v % 8 === 0 ? .74 : .95; if (x === 12 && (v === 7 || v === 8)) raw = [60, 55, 50] } else if (n === 'ground') c = r > .82 ? 1.06 : .74 + rough[(y >> 1) * 16 + (x >> 1)] * .14 + r * .14; else if (n === 'turf') raw = v > 12 - (rough[x] > .5 ? 1 : 0) - (rough[x + 32] > .8 ? 1 : 0) ? [118, 168, 74].map(k => k * (.78 + r * .24)) : [134, 96, 67].map(k => k * (.74 + r * .3)) // turf는 잔디 블록의 옆면
      else if (n === 'mark') { c = 1; a = rim ? .95 : .28 }
      const k = raw || [c, c, c].map(q => Math.min(255, q * 235)); out[i] = k[0]; out[i + 1] = k[1]; out[i + 2] = k[2]; out[i + 3] = raw ? 128 : Math.round(a * 255) // 128은 색을 입히지 않는 점
      if (!raw && out[i + 3] > 120 && out[i + 3] < 136) out[i + 3] = 140
    }
  }); return out
}
const VS = `#version 300 es
in vec3 p;in vec3 t;in vec4 c;uniform mat4 m;out vec3 T;out vec4 C;out vec3 Q;void main(){vec3 g=vec3(p.xy,-p.z);gl_Position=m*vec4(g,1.);T=t;C=c;Q=p;}`
const FS = `#version 300 es
precision highp float;precision highp sampler2DArray;in vec3 T;in vec4 C;in vec3 Q;uniform vec3 eye;uniform sampler2DArray s;uniform vec3 sky;uniform float far;uniform float clear;out vec4 o;void main(){float F=length(Q-eye);vec4 x=texture(s,T);if(clear<.5){if(x.a<.3)discard;}bool raw=abs(x.a-.502)<.012;vec3 q=raw?x.rgb:x.rgb*C.rgb*1.085;q*=raw?C.a:C.a;float f=smoothstep(far*.45,far,F);o=vec4(mix(q,sky,f),clear>.5?x.a*(1.-f):1.);}`
const FACES = [ // 방향, 네 꼭짓점, 밝기
  [[0, 1, 0], [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], 1], [[0, -1, 0], [[0, 0, 1], [1, 0, 1], [1, 0, 0], [0, 0, 0]], .5], [[0, 0, -1], [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], .86],
  [[0, 0, 1], [[1, 0, 1], [0, 0, 1], [0, 1, 1], [1, 1, 1]], .72], [[-1, 0, 0], [[0, 0, 1], [0, 0, 0], [0, 1, 0], [0, 1, 1]], .66], [[1, 0, 0], [[1, 0, 0], [1, 0, 1], [1, 1, 1], [1, 1, 0]], .78]]
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), K = (x, y, z) => (x + 64) + (y + 8) * 256 + (z + 64) * 65536
const isThin = n => /_slab$|_stairs$|_fence$|_wall$|_gate$|pane$|bars$|_door$|trapdoor$|carpet$|lantern$|torch$|ladder$|flower_pot|chain$|_button$|_sign$|_banner$|pressure_plate$|campfire$|lectern|anvil|hopper|grindstone|cobweb|bamboo$|lightning_rod|decorated_pot/.test(n) && n !== 'sea_lantern' && n !== 'jack_o_lantern' && n !== 'redstone_lantern'
export function boxes(n, s, near) { // 한 칸 안에서 차지하는 상자들
  const w = s.split('+'), top = w.includes('top'), f = ['front', 'back', 'left', 'right'].find(v => w.includes(v)) || 'front', side = (t, a = 0, b = 1) => ({ front: [0, a, 0, 1, b, t], back: [0, a, 1 - t, 1, b, 1], left: [0, a, 0, t, b, 1], right: [1 - t, a, 0, 1, b, 1] }), opp = { front: 'back', back: 'front', left: 'right', right: 'left' }
  if (/_slab$/.test(n)) return w.includes('double') ? [[0, 0, 0, 1, 1, 1]] : [top ? [0, .5, 0, 1, 1, 1] : [0, 0, 0, 1, .5, 1]]
  if (/_stairs$/.test(n)) return [top ? [0, .5, 0, 1, 1, 1] : [0, 0, 0, 1, .5, 1], side(.5, top ? 0 : .5, top ? .5 : 1)[f]]
  if (/_door$/.test(n)) return [side(.19)[f === 'front' || f === 'back' ? 'front' : 'left'].map((v, i) => (f === 'front' || f === 'back' ? i % 3 === 2 : i % 3 === 0) ? v + .4 : v)]
  if (/trapdoor$/.test(n)) return [w.includes('open') ? side(.19)[opp[f]] : top ? [0, .81, 0, 1, 1, 1] : [0, 0, 0, 1, .19, 1]]
  if (/_fence$|_wall$|pane$|bars$/.test(n)) { const thick = /_wall$/.test(n) ? .25 : /_fence$/.test(n) ? .125 : .06, h = /_fence$/.test(n) ? [[.37, .56], [.75, .94]] : [[0, /_wall$/.test(n) ? .85 : 1]], c = [near(-1, 0), near(1, 0), near(0, -1), near(0, 1)], any = c.some(Boolean), o = []
    if (!/pane$|bars$/.test(n) || !any) o.push([.5 - thick, 0, .5 - thick, .5 + thick, 1, .5 + thick]); const r = thick * .7; for (const [a, b] of h) { const x0 = c[0] ? 0 : .5 - r, x1 = c[1] ? 1 : .5 + r, z0 = c[2] ? 0 : .5 - r, z1 = c[3] ? 1 : .5 + r; if (c[0] || c[1]) o.push([x0, a, .5 - r, x1, b, .5 + r]); if (c[2] || c[3]) o.push([.5 - r, a, z0, .5 + r, b, z1]) } return o }
  if (/_gate$/.test(n)) return f === 'front' || f === 'back' ? [[0, .3, .44, 1, .95, .56]] : [[.44, .3, 0, .56, .95, 1]]
  if (/carpet$|pressure_plate$/.test(n)) return [[0, 0, 0, 1, .07, 1]]; if (/lantern$/.test(n)) return w.includes('hanging') ? [[.3, .1, .3, .7, .6, .7], [.45, .6, .45, .55, 1, .55]] : [[.3, 0, .3, .7, .5, .7], [.4, .5, .4, .6, .62, .6]]
  if (/torch$/.test(n)) return [[.43, 0, .43, .57, .62, .57]]; if (n === 'ladder' || /_sign$|_banner$/.test(n)) return [side(.08, /_sign$/.test(n) ? .25 : 0, /_sign$/.test(n) ? .8 : 1)[opp[f]]]
  if (/_button$/.test(n)) return [side(.12, .37, .63)[opp[f]]]; if (n === 'chain' || n === 'lightning_rod' || n === 'bamboo') return [[.42, 0, .42, .58, 1, .58]]; if (n === 'flower_pot') return [[.31, 0, .31, .69, .38, .69]]; if (n === 'campfire') return [[0, 0, 0, 1, .25, 1], [.3, .25, .3, .7, .8, .7]]
  if (/lectern|anvil|hopper|grindstone|decorated_pot/.test(n)) return [[.12, 0, .12, .88, .9, .88]]; if (n === 'water') return [[0, 0, 0, 1, near(0, 0, 1) ? 1 : .88, 1]]; return [[0, 0, 0, 1, 1, 1]]
}
const GRASS = '#86bd58', SOIL = '#87613f' // 배경은 잔디 블록 평지
const solid = v => !!v && !v.thin && !v.clear
export class Voxel {
  constructor(canvas, { keep = false } = {}) {
    this.canvas = canvas; const g = this.g = canvas.getContext('webgl2', { antialias: true, alpha: false, preserveDrawingBuffer: keep }); if (!g) throw Error('이 브라우저는 입체 화면을 지원하지 않습니다.')
    const sh = (t, s) => { const v = g.createShader(t); g.shaderSource(v, s); g.compileShader(v); if (!g.getShaderParameter(v, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(v)); return v }
    const p = this.p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); ['p', 't', 'c'].forEach((n, i) => g.bindAttribLocation(p, i, n)); g.linkProgram(p); this.u = Object.fromEntries(['m', 'eye', 's', 'sky', 'far', 'clear'].map(n => [n, g.getUniformLocation(p, n)]))
    g.bindTexture(g.TEXTURE_2D_ARRAY, g.createTexture()); g.texImage3D(g.TEXTURE_2D_ARRAY, 0, g.RGBA, S, S, LOOKS.length, 0, g.RGBA, g.UNSIGNED_BYTE, paint()); for (const [k, v] of [[g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR], [g.TEXTURE_WRAP_S, g.REPEAT], [g.TEXTURE_WRAP_T, g.REPEAT]]) g.texParameteri(g.TEXTURE_2D_ARRAY, k, v); g.generateMipmap(g.TEXTURE_2D_ARRAY)
    Object.assign(this, { at: new Map(), area: [16, 16], cut: 999, grid: false, yaw: .55, pitch: .42, dist: 30, target: [8, 3, 8], sky: [.66, .82, .98], grass: GRASS, meshes: {}, ghosts: [] })
    this.ro = new ResizeObserver(() => this.draw()); this.ro.observe(canvas)
  }
  cell(c) { const l = look(c[3]); return { c, l, color: rgb(l.color), thin: isThin(c[3]) || l.look === 'plant', clear: l.look === 'glass' || l.look === 'water', leaf: l.look === 'leaves' } }
  set(cells, { area, base } = {}) { this.at = new Map(cells.map(c => [K(c[0], c[1], c[2]), this.cell(c)])); if (area) this.area = area; this.base = base || 0; this.build(); return this }
  change(x, y, z, c) { c ? this.at.set(K(x, y, z), this.cell(c)) : this.at.delete(K(x, y, z)) }
  mesh(quads) { // quads: [꼭짓점 4개, uv 4개, 층, 색, 밝기 4개]
    const v = new Float32Array(quads.length * 40), ix = new Uint32Array(quads.length * 6); quads.forEach(([ps, uv, l, col, sh], q) => { for (let i = 0; i < 4; i++) v.set([...ps[i], uv[i][0], uv[i][1], l, col[0], col[1], col[2], sh[i]], q * 40 + i * 10); const o = q * 4; ix.set(sh[0] + sh[2] > sh[1] + sh[3] ? [o, o + 1, o + 2, o, o + 2, o + 3] : [o + 1, o + 2, o + 3, o + 1, o + 3, o], q * 6) }); return { v, ix }
  }
  load(name, quads) { const g = this.g, m = this.meshes[name] ??= { a: g.createVertexArray(), b: g.createBuffer(), i: g.createBuffer() }, d = this.mesh(quads); g.bindVertexArray(m.a); g.bindBuffer(g.ARRAY_BUFFER, m.b); g.bufferData(g.ARRAY_BUFFER, d.v, g.DYNAMIC_DRAW); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, m.i); g.bufferData(g.ELEMENT_ARRAY_BUFFER, d.ix, g.DYNAMIC_DRAW);[[0, 3, 0], [1, 3, 12], [2, 4, 24]].forEach(([i, n, o]) => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, n, g.FLOAT, false, 40, o) }); m.n = d.ix.length }
  seen(x, y, z) { return y > this.cut ? undefined : this.at.get(K(x, y, z)) }
  box(out, x, y, z, b, layer, color, { shade = 1, full = false, self = null, topLayer = layer } = {}) {
    for (const [d, vs, light] of FACES) {
      const edge = d[0] > 0 ? b[3] === 1 : d[0] < 0 ? b[0] === 0 : d[1] > 0 ? b[4] === 1 : d[1] < 0 ? b[1] === 0 : d[2] > 0 ? b[5] === 1 : b[2] === 0
      if (edge && self) { const v = this.seen(x + d[0], y + d[1], z + d[2]); if (solid(v) && !(v.leaf && !self.leaf) || v && self.clear && v.c[3] === self.c[3]) continue }
      const ps = vs.map(v => [x + b[v[0] * 3], y + b[v[1] * 3 + 1], z + b[v[2] * 3 + 2]]), uv = vs.map(v => { const X = b[v[0] * 3], Y = b[v[1] * 3 + 1], Z = b[v[2] * 3 + 2]; return d[1] ? [X, 1 - Z] : d[2] ? [d[2] < 0 ? X : 1 - X, 1 - Y] : [d[0] > 0 ? Z : 1 - Z, 1 - Y] })
      const sh = vs.map(v => { let k = light * shade; if (full) { const s = [0, 1, 2].filter(i => !d[i]), e = s.map(i => { const o = [0, 0, 0]; o[i] = v[i] ? 1 : -1; return o }), t = o => solid(this.seen(x + d[0] + o[0], y + d[1] + o[1], z + d[2] + o[2])) ? 1 : 0, a = t(e[0]), c = t(e[1]), q = a && c ? 3 : a + c + t(e[0].map((n, i) => n + e[1][i])); k *= 1 - q * .13 } return k })
      out.push([ps, uv, d[1] ? topLayer : layer, color, sh])
    }
  }
  build() {
    const a = [], b = []
    for (const v of this.at.values()) {
      const [x, y, z, n, s = ''] = v.c; if (y > this.cut) continue; const L = v.l.look
      if (L === 'plant') { for (const [p, q] of [[.14, .86], [.86, .14]]) a.push([[[x + p, y, z + .14], [x + q, y, z + .86], [x + q, y + 1, z + .86], [x + p, y + 1, z + .14]], [[0, 1], [1, 1], [1, 0], [0, 0]], idx.plant, v.color, [.95, .95, .95, .95]]); continue }
      const near = (dx, dz, dy = 0) => { const o = this.seen(x + dx, y + dy, z + dz); return o && (solid(o) || o.c[3] === n || /pane$|bars$|_fence$|_wall$|_gate$|^glass|_glass$/.test(o.c[3])) }, bs = boxes(n, s, near), t = v.clear ? b : a, ax = /axis_([xz])/.exec(s)?.[1]
      const sod = n === 'grass_block', layer = sod ? idx.turf : L === 'log' && ax ? idx.log : idx[L] ?? 0, top = sod ? idx.ground : L === 'log' ? (ax ? idx.log : idx.logtop) : L === 'door' ? idx.plain : layer
      for (const q of bs) this.box(t, x, y, z, q, layer, sod ? rgb(this.grass) : v.color, { full: !v.thin && !v.clear, self: v, topLayer: top, shade: L === 'glow' ? 1.12 : 1 })
    }
    this.load('solid', a); this.load('clear', b); this.ground(); this.draw()
  }
  ground() {
    const [w, d] = this.area, q = [], g = rgb(this.grass), far = 700, y = this.base - .001, uv = (x, z, X, Z) => [[x, z], [X, z], [X, Z], [x, Z]], add = (x, z, X, Z, c, s) => q.push([[[x, y, z], [X, y, z], [X, y, Z], [x, y, Z]], uv(x, z, X, Z), idx.ground, c, s])
    add(-far, -far, w + far, -1, g, [1, 1, 1, 1]); add(-far, d + 1, w + far, d + far, g, [1, 1, 1, 1]); add(-far, -1, -1, d + 1, g, [1, 1, 1, 1]); add(w + 1, -1, w + far, d + 1, g, [1, 1, 1, 1])
    // 땅보다 낮은 칸(연못, 수영장, 길)이 있는 자리는 잔디를 비우고 둘레에 흙벽을 세웁니다.
    const low = new Map(); for (const { c } of this.at.values()) if (c[1] < this.base) { const k = c[0] + ',' + c[2]; low.set(k, Math.min(c[1], low.get(k) ?? c[1])) }
    const soil = rgb(SOIL), e = .004, wall = (a, b, c, d, s) => q.push([[a, b, c, d], [[0, 1], [1, 1], [1, 0], [0, 0]], idx.noise, soil, [s, s, s, s]])
    for (let x = -1; x <= w; x++) for (let z = -1; z <= d; z++) { const h = low.get(x + ',' + z); if (h !== undefined) { wall([x, h - e, z], [x + 1, h - e, z], [x + 1, h - e, z + 1], [x, h - e, z + 1], .7); for (const [i, k, X, Z, U, V] of [[-1, 0, x - e, z, x - e, z + 1], [1, 0, x + 1 + e, z, x + 1 + e, z + 1], [0, -1, x, z - e, x + 1, z - e], [0, 1, x, z + 1 + e, x + 1, z + 1 + e]]) for (let t = h; t < (low.get((x + i) + ',' + (z + k)) ?? this.base); t++) wall([X, t, Z], [U, t, V], [U, t + 1, V], [X, t + 1, Z], i ? .66 : .8); continue } const o = (a, b) => solid(this.seen(x + a, this.base, z + b)) ? 1 : 0, k = (a, b) => 1 - (o(a, 0) + o(0, b) + o(a, b)) * .13, inn = x >= 0 && z >= 0 && x < w && z < d, c = this.grid && inn ? g.map(v => Math.min(1, v * ((x + z) % 2 ? 1.13 : 1.04))) : g; add(x, z, x + 1, z + 1, c, [k(-1, -1), k(1, -1), k(1, 1), k(-1, 1)]) }
    this.load('ground', q)
  }
  ghost(list) { const q = []; for (const { x, y, z, X = x, Y = y, Z = z, color, name, state = '' } of list || []) { const b = name && X === x && Y === y && Z === z && look(name).look !== 'plant' ? boxes(name, state, () => false) : [[0, 0, 0, 1, 1, 1]], c = rgb(color); for (const v of b) { const e = .012, B = X === x && Y === y && Z === z ? [x + v[0] - e, y + v[1] - e, z + v[2] - e, x + v[3] + e, y + v[4] + e, z + v[5] + e] : [x - e, y - e, z - e, X + 1 + e, Y + 1 + e, Z + 1 + e]; for (const [d, vs] of FACES) { const ps = vs.map(p => [B[p[0] * 3], B[p[1] * 3 + 1], B[p[2] * 3 + 2]]), W = Math.max(1, Math.round(d[0] ? B[5] - B[2] : B[3] - B[0])), H = Math.max(1, Math.round(d[1] ? B[5] - B[2] : B[4] - B[1])); q.push([ps, [[0, H], [W, H], [W, 0], [0, 0]], idx.mark, c, [1, 1, 1, 1]]) } } } this.load('ghost', q); this.draw() }
  fit(cells) { const c = cells || [...this.at.values()].map(v => v.c); if (!c.length) { this.target = [this.area[0] / 2, 2, this.area[1] / 2]; this.dist = Math.max(...this.area) * 1.5 } else { const lo = [0, 1, 2].map(i => c.reduce((m, v) => Math.min(m, v[i]), 999)), hi = [0, 1, 2].map(i => c.reduce((m, v) => Math.max(m, v[i] + 1), 0)); this.target = lo.map((v, i) => (v + hi[i]) / 2); const s = hi.map((v, i) => v - lo[i]), r = Math.hypot(...s) / 2, asp = Math.min(1, this.canvas.clientWidth / (this.canvas.clientHeight || 1) || 1); this.dist = r / Math.sin(.33) / Math.max(.45, asp) * .92 } this.draw(); return this }
  camera() {
    const cp = Math.cos(this.pitch), dir = [Math.sin(this.yaw) * cp, Math.sin(this.pitch), -Math.cos(this.yaw) * cp], T = this.target, eye = T.map((v, i) => v + dir[i] * this.dist), G = v => [v[0], v[1], -v[2]], e = G(eye), t = G(T), n = v => { const l = Math.hypot(...v) || 1; return v.map(q => q / l) }, x3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
    const f = n(t.map((v, i) => v - e[i])), r = n(x3(f, [0, 1, 0])), u = x3(r, f), w = this.canvas.clientWidth || 1, h = this.canvas.clientHeight || 1, k = 1 / Math.tan(.36), near = .3, far = 900, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
    const V = [r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, e), -dot(u, e), dot(f, e), 1], P = [k / (w / h), 0, 0, 0, 0, k, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0], M = new Float32Array(16)
    for (let c = 0; c < 4; c++) for (let q = 0; q < 4; q++) for (let i = 0; i < 4; i++) M[c * 4 + q] += P[i * 4 + q] * V[c * 4 + i]; return { M, eye, f: G(f), r: G(r), u: G(u), k, w, h }
  }
  draw() { if (this.wait) return; this.wait = requestAnimationFrame(() => { this.wait = 0; this.now() }) }
  now() {
    const { g, canvas: c } = this, dpr = this.dpr || Math.min(2, globalThis.devicePixelRatio || 1), W = Math.round(c.clientWidth * dpr) || c.width, H = Math.round(c.clientHeight * dpr) || c.height; if (!W || !H) return; if (c.width !== W || c.height !== H) { c.width = W; c.height = H }
    const q = this.camera(); g.viewport(0, 0, W, H); g.clearColor(...this.sky, 1); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.enable(g.DEPTH_TEST); g.useProgram(this.p); g.uniformMatrix4fv(this.u.m, false, q.M); g.uniform3fv(this.u.eye, q.eye); g.uniform3fv(this.u.sky, this.sky); g.uniform1f(this.u.far, Math.max(70, this.dist * 2.6)); g.uniform1f(this.u.clear, 0); g.disable(g.BLEND)
    const run = n => { const m = this.meshes[n]; if (m?.n) { g.bindVertexArray(m.a); g.drawElements(g.TRIANGLES, m.n, g.UNSIGNED_INT, 0) } }; run('ground'); run('solid'); g.enable(g.BLEND); g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA); g.uniform1f(this.u.clear, 1); g.depthMask(false); run('clear'); run('ghost'); g.depthMask(true); this.after?.()
  }
  // 화면의 한 점이 가리키는 블록. next는 그 앞의 빈칸입니다.
  pick(px, py) {
    const c = this.camera(), X = (px / c.w * 2 - 1) * (c.w / c.h) / c.k, Y = (1 - py / c.h * 2) / c.k, d = [0, 1, 2].map(i => c.f[i] + c.r[i] * X + c.u[i] * Y), o = c.eye, p = o.map(Math.floor), st = d.map(Math.sign), dt = d.map(v => Math.abs(1 / v)), tm = d.map((v, i) => v ? ((v > 0 ? p[i] + 1 : p[i]) - o[i]) / v : Infinity); let n = [0, 0, 0], t = 0
    for (let i = 0; i < 900; i++) { const v = this.seen(...p); if (v) return { cell: v.c, face: n, next: p.map((q, k) => q + n[k]), hit: o.map((q, k) => q + d[k] * t) }; if (p[1] < this.base) { if (n[1] === 1 || st[1] < 0) { const s = (this.base - o[1]) / d[1], g = o.map((q, k) => q + d[k] * s); return { cell: null, face: [0, 1, 0], next: [Math.floor(g[0]), this.base, Math.floor(g[2])], hit: g } } return null } const a = tm[0] < tm[1] ? (tm[0] < tm[2] ? 0 : 2) : tm[1] < tm[2] ? 1 : 2; t = tm[a]; if (t === Infinity) return null; p[a] += st[a]; tm[a] += dt[a]; n = [0, 0, 0]; n[a] = -st[a] } return null
  }
  // 끌어서 돌리기, 휠로 확대·축소, 두 손가락으로 확대·축소, Shift나 가운데 단추로 끌면 옮기기. click은 끌지 않고 눌렀을 때만 부릅니다.
  control({ click, hover } = {}) {
    const c = this.canvas, live = new Map(); let from = null, moved = false, pinch = 0; c.style.touchAction = 'none'; const at = e => { const b = c.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top] }
    const pan = (dx, dy) => { const q = this.camera(), k = this.dist / q.k / q.h * 2; this.target = this.target.map((v, i) => v - q.r[i] * dx * k + q.u[i] * dy * k) }
    c.addEventListener('contextmenu', e => e.preventDefault()); c.addEventListener('wheel', e => { e.preventDefault(); this.zoom(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * .0022)) }, { passive: false })
    c.addEventListener('pointerdown', e => { c.setPointerCapture?.(e.pointerId); live.set(e.pointerId, [e.clientX, e.clientY]); if (live.size === 1) { from = { b: e.button, x: e.clientX, y: e.clientY, pan: e.shiftKey || e.button === 1, touch: e.pointerType === 'touch' }; moved = false } else { moved = true; const [a, b] = [...live.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]) } if (e.button === 1) e.preventDefault() })
    c.addEventListener('pointermove', e => { const p = live.get(e.pointerId); if (!p) { hover?.(at(e)); return } const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (live.size === 2) { live.set(e.pointerId, [e.clientX, e.clientY]); const [a, b] = [...live.values()], n = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) this.zoom(pinch / n); pinch = n; pan(dx / 2, dy / 2); return this.draw() } if (!moved && Math.hypot(e.clientX - from.x, e.clientY - from.y) < (from.touch ? 9 : 5)) return; if (!moved) hover?.(null); moved = true; live.set(e.pointerId, [e.clientX, e.clientY]); if (from.pan) pan(dx, dy); else { this.yaw -= dx * .0085; this.pitch = Math.max(-.2, Math.min(1.54, this.pitch + dy * .0075)) } this.draw() })
    const up = e => { const had = live.delete(e.pointerId); if (had && !moved && e.type === 'pointerup' && live.size === 0) click?.(at(e), from.b, from.touch) }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('pointerleave', () => live.size || hover?.(null)); return this
  }
  zoom(k) { this.dist = Math.max(3, Math.min(160, this.dist * k)); this.draw() }
  free() { this.ro.disconnect(); cancelAnimationFrame(this.wait); this.g.getExtension('WEBGL_lose_context')?.loseContext() }
}
// 목록에 쓰는 작은 그림. 한 엔진을 돌려 씁니다.
let shared = null
export function picture(plan, w = 560, h = 400, yaw = .6) {
  if (!shared) { const c = document.createElement('canvas'); c.width = w; c.height = h; shared = new Voxel(c, { keep: true }) } const v = shared, c = v.canvas; Object.defineProperties(c, { clientWidth: { value: w, configurable: true }, clientHeight: { value: h, configurable: true } }); v.dpr = 1; const m = plan.cells.reduce((a, q) => [Math.max(a[0], q[0] + 1), Math.max(a[1], q[2] + 1)], [1, 1]); v.yaw = yaw; v.pitch = .36; v.set(plan.cells, { area: m, base: plan.ground || 0 }); v.fit(); v.now()
  const o = document.createElement('canvas'); o.width = w; o.height = h; o.getContext('2d').drawImage(c, 0, 0); return o
}
export { kind }
