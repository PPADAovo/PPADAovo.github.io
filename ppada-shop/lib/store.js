// 자료 보관. 브라우저 시연과 시험에서는 메모리, 서버에서는 server/sqlite.js를 씁니다. 쓰는 방법은 같습니다.
export class Memory {
  constructor() { this.box = new Map() }
  kind(k) { if (!this.box.has(k)) this.box.set(k, new Map()); return this.box.get(k) }
  get(k, id) { const v = this.kind(k).get(id); return v ? JSON.parse(v) : null }
  put(k, id, v) { this.kind(k).set(id, JSON.stringify(v)); return v }
  add(k, id, v) { if (this.kind(k).has(id)) return false; this.put(k, id, v); return true } // 이미 있으면 거절합니다. 중복 결제를 여기서 막습니다.
  del(k, id) { this.kind(k).delete(id) }
  list(k) { return [...this.kind(k).values()].map(v => JSON.parse(v)) }
  entries(k) { return [...this.kind(k)].map(([id, v]) => [id, JSON.parse(v)]) }
  tx(f) { const keep = new Map([...this.box].map(([k, m]) => [k, new Map(m)])); try { return f() } catch (e) { this.box = keep; throw e } }
}
