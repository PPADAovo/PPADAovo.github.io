// PC 작업자. 서버에 "할 일 있어요?"라고 물어보고 일을 가져옵니다. 이 PC에는 아무 문도 열지 않습니다.
// 켜기: node server/worker.js            도면은 Claude API(ANTHROPIC_API_KEY가 있을 때), 건축은 모의 월드
import { fileURLToPath } from 'node:url'
import { settings } from './server.js'
import { Claude } from './claude.js'
import { World, build } from '../web/lib/mockbot.js'
export const caller = (base, token, fetcher = fetch) => async (path, body = {}) => { const r = await fetcher(base + path, { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: JSON.stringify(body) }), d = await r.json().catch(() => ({})); if (!r.ok) throw Error(d.error || '서버 오류 ' + r.status); return d }
export async function once({ call, claude, worlds, options = {} }) {
  const kinds = [claude && 'draw', worlds && 'build'].filter(Boolean), { job } = await call('/api/worker/claim', { kinds }); if (!job) return null
  const report = b => call('/api/worker/jobs/' + job.id, b), beat = setInterval(() => report({ step: 'alive' }).catch(() => {}), 25000)
  try { if (job.kind === 'draw') await claude.draw(job, report); else await build(job, report, worlds(job), options); return job } catch (e) { await report({ step: 'fail', why: '작업 중 오류: ' + String(e.message).slice(0, 100) }).catch(() => {}); return job } finally { clearInterval(beat) }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const s = settings(), key = s.CLAUDE_KEY || process.env.PPADA_CLAUDE_KEY, call = caller(s.SITE || 'http://127.0.0.1:' + (s.PORT || 18500), s.WORKER_TOKEN || 'test-worker')
  console.log('작업자를 켰습니다. 도면: ' + (key ? 'Claude API' : '꺼짐(CLAUDE_KEY 없음)') + ' · 건축: 모의 월드(진짜 게임 아님)')
  const worlds = new Map(), work = { call, claude: key && new Claude({ key, rate: Number(s.USD_WON) || 1500 }), worlds: j => { if (!worlds.has(j.no)) worlds.set(j.no, new World({ mode: j.world.mode })); const w = worlds.get(j.no); for (const m of j.need) if (!w.bag[m.id]) w.give(m.id, m.need); return w }, options: { delay: 60 } }
  for (;;) { try { const j = await once(work); if (j) console.log(new Date().toLocaleTimeString('ko-KR'), j.kind === 'draw' ? '도면' : '건축', j.no || j.title, '끝') } catch (e) { console.log('서버를 기다립니다: ' + e.message) } await new Promise(r => setTimeout(r, 3000)) }
}
