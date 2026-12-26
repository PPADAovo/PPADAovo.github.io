import { DatabaseSync } from 'node:sqlite'
// 파일 하나(data/shop.db)에 모두 저장합니다. 쓰는 방법은 web/lib/store.js의 Memory와 같습니다.
export class Sqlite {
  constructor(file) {
    this.db = new DatabaseSync(file); this.db.exec('PRAGMA journal_mode=WAL;PRAGMA synchronous=FULL;CREATE TABLE IF NOT EXISTS box(kind TEXT,id TEXT,body TEXT NOT NULL,PRIMARY KEY(kind,id)) WITHOUT ROWID'); this.deep = 0
    const p = s => this.db.prepare(s); this.q = { get: p('SELECT body FROM box WHERE kind=? AND id=?'), put: p('INSERT INTO box VALUES(?,?,?) ON CONFLICT(kind,id) DO UPDATE SET body=excluded.body'), add: p('INSERT OR IGNORE INTO box VALUES(?,?,?)'), del: p('DELETE FROM box WHERE kind=? AND id=?'), list: p('SELECT body FROM box WHERE kind=?') }
  }
  get(k, id) { const r = this.q.get.get(k, String(id)); return r ? JSON.parse(r.body) : null }
  put(k, id, v) { this.q.put.run(k, String(id), JSON.stringify(v)); return v }
  add(k, id, v) { return this.q.add.run(k, String(id), JSON.stringify(v)).changes === 1 }
  del(k, id) { this.q.del.run(k, String(id)) }
  list(k) { return this.q.list.all(k).map(r => JSON.parse(r.body)) }
  tx(f) { if (this.deep) return f(); this.deep++; this.db.exec('BEGIN IMMEDIATE'); try { const v = f(); this.db.exec('COMMIT'); return v } catch (e) { this.db.exec('ROLLBACK'); throw e } finally { this.deep-- } }
  close() { this.db.close() }
}
