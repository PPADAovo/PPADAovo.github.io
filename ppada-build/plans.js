// 도면은 다른 창에서 넘어옵니다. 그리거나 저장하기 전에 모두 검사합니다.
const whole = (n) => Number.isInteger(n) && n >= 0 && n < 128
export const usable = (p) =>
  !!p &&
  typeof p.title === 'string' &&
  typeof p.id === 'string' &&
  p.id.length <= 100 &&
  Array.isArray(p.cells) &&
  p.cells.length > 0 &&
  p.cells.length <= 65000 &&
  p.cells.every(
    (c) =>
      Array.isArray(c) &&
      c.length === 8 &&
      whole(c[0]) &&
      whole(c[1]) &&
      whole(c[2]) &&
      Number.isFinite(c[5]) &&
      [3, 4, 6, 7].every((i) => typeof c[i] === 'string' && c[i].length <= 240),
  )
export const size = (cells) =>
  cells.reduce((m, c) => [Math.max(m[0], c[0] + 1), Math.max(m[1], c[1] + 1), Math.max(m[2], c[2] + 1)], [1, 1, 1])
const floors = (p, height) => {
  const good = (Array.isArray(p.floors) ? p.floors : [])
    .filter((f) => whole(f?.y) && f.y < height && typeof f.name === 'string')
    .map((f) => ({ y: f.y, name: f.name.slice(0, 40) }))
    .sort((a, b) => a.y - b.y)
  return good.length && good[0].y ? [{ y: 0, name: '기초' }, ...good] : good
}
// 영상 번호가 같을 때만 제작 도면의 버전을 비교합니다. 저장 목록에는 이전 판도 보존합니다.
const revision = p => p.modelRevision === 'video-frame-review' && p.sourceProject
  ? Number(/-\d{2}-v([1-9]\d{0,5})$/.exec(p.id)?.[1] || 0) : 0
export function visiblePlans(plans) {
  const latest = new Map()
  for (const p of plans) {
    const v = revision(p)
    if (v && v > (latest.get(p.sourceProject) || 0)) latest.set(p.sourceProject, v)
  }
  const shown = fairy(plans.filter(p => !revision(p) || revision(p) === latest.get(p.sourceProject)))
  const titles = new Map(), counts = new Map()
  for (const p of shown) {
    const original = p.title.replace(/\s*\(v\d+\)\s*$/i,'').trim()
    const base = p.shortName || (/번 · /.test(original) ? original.split(' · ').at(-1) :
      (revision(p) || /\(v\d+\)$/i.test(p.title)) ? original.split(' · ')[0] : original)
    titles.set(p,base)
    counts.set(base,(counts.get(base)||0)+1)
  }
  const assigned = new Map()
  for (const p of [...shown].sort((a,b)=>a.id.localeCompare(b.id,'en',{numeric:true}))) {
    const t=titles.get(p)
    assigned.set(t,(assigned.get(t)||0)+1)
    p.displayName = counts.get(t)>1 ? t+' '+assigned.get(t) : t
  }
  return shown
}
export function filmReview(plans, id) {
  return plans.filter(p => p.sourceProject === id && revision(p))
    .reduce((best, p) => !best || revision(p) > revision(best) ? p : best, null)
}
// 페어리성은 기존 이름을 유지하고 한 장만 표시합니다.
function fairy(plans) {
  const id='I6DhBQS5zAM'
  const same=p=>p.sourceProject===id&&p.modelRevision==='video-frame-review'||p.id===id||p.id==='shop:'+id||/^페어리\s*성.*(?:오프닝|5프레임).*검토/.test(p.title)
  const rank=p=>revision(p)?4:/오프닝.*검토/.test(p.title)?3:p.modelRevision==='video-frame-review'||/5프레임.*검토/.test(p.title)?2:1
  const group=plans.filter(same)
  if(!group.length)return plans
  const keep=group.reduce((a,b)=>rank(b)>rank(a)?b:a)
  return plans.filter(p=>p===keep||!same(p)).map(p=>p===keep?{...keep,title:'페어리성'}:p)
}
// Older catalog imports retain the eight cell fields, but drop frame metadata.
function restoreFrames(p) {
  if (p.modelRevision !== 'video-frame-review' || (p.frameEdits && p.sourceFrames)) return p
  const info = /(?:^| · )원본F (\d+) (\d+) (\d+)$/.exec(p.cells[0]?.[7] || '')
  if (!info) return p
  const sourceFrames = info.slice(1).map(Number), frameEdits = []
  if (sourceFrames[1]-sourceFrames[0] > 1000000 || sourceFrames[2] > 240) return p
  p.cells.forEach((c,i)=>{
    const m = /(?:^| · )교체 전 (\d+) ([a-z][a-z_0-9]{0,59}) ([a-z0-9_+.-]{1,60})(?: · |$)/.exec(c[7])
    if (m && +m[1] < Math.round(c[5]*sourceFrames[2])) frameEdits.push([+m[1],i,m[2],m[3]==='-'?'':m[3]])
  })
  return {...p, sourceFrames, frameEdits}
}
export const order = (plans) =>
  plans.map(restoreFrames)
    .map((p) => ({
      id: p.id,
      ...(typeof p.sourceProject === 'string' && /^[\w-]{11}$/.test(p.sourceProject) && { sourceProject: p.sourceProject }),
      ...(Array.isArray(p.sourceFrames) && p.sourceFrames.length === 3 &&
        p.sourceFrames.every(n => Number.isSafeInteger(n) && n >= 0) &&
        p.sourceFrames[1] > p.sourceFrames[0] && p.sourceFrames[2] > 0 &&
        { sourceFrames: p.sourceFrames.slice() }),
      ...(Array.isArray(p.frameEdits) && p.frameEdits.length <= 65000 &&
        p.frameEdits.every(e => Array.isArray(e) && e.length===4 && Number.isSafeInteger(e[0]) &&
          e[0]>=0 && Number.isInteger(e[1]) && e[1]>=0 && e[1]<p.cells.length &&
          typeof e[2]==='string' && /^[a-z][a-z_0-9]{0,59}$/.test(e[2]) &&
          typeof e[3]==='string' && /^[a-z0-9_+.-]{0,60}$/.test(e[3])) && {frameEdits:p.frameEdits}),
      title: p.title.slice(0, 120),
      ...(typeof p.shortName==='string' && p.shortName.trim() && {shortName:p.shortName.trim().slice(0,50)}),
      cells: p.cells,
      modelRevision: p.modelRevision || '',
      ground: whole(p.ground) ? p.ground : 0,
      ...(typeof p.note === 'string' && p.note && { note: p.note.slice(0, 20) }),
      floors: floors(p, size(p.cells)[1]),
    }))
    .sort((a, b) => size(b.cells)[1] - size(a.cells)[1] || b.cells.length - a.cells.length)
export const merge = (old, fresh) => [...new Map([...old, ...fresh].map((p) => [p.id, p])).values()]
