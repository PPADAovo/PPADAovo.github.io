import { usable, order, merge } from './plans.js?v=collection2'

// 건축소에서 내보낸 파일은 브라우저에서만 읽는다. 잘못된 항목 하나라도 있으면 저장 전에 멈춘다.
export function catalog(file) {
  const fail = () => { throw Error('건축소 도면 묶음을 확인하세요. 저장된 목록은 그대로입니다.') }
  if (file?.type !== 'ppada-shop' || !Array.isArray(file.plans) || !file.plans.length || file.plans.length > 200) fail()
  const ids = new Set()
  let total = 0
  return order(file.plans.map(p => {
    if (!p || typeof p.id !== 'string' || !/^[a-zA-Z0-9_-]{1,90}$/.test(p.id) || p.id.startsWith('dev-') || ids.has(p.id) ||
      typeof p.title !== 'string' || !p.title.trim() || !Array.isArray(p.cells) || (total += p.cells.length) > 500000) fail()
    ids.add(p.id)
    const seen = new Set()
    const review = ['winter-castle-review', 'video-frame-review'].includes(p.modelRevision)
    const cells = p.cells.map(c => {
      if (review && Array.isArray(c) && c.length === 8) {
        if (!Number.isFinite(c[5]) || c[5] < 0 || !['seen','guess'].includes(c[6]) ||
            typeof c[7] !== 'string' || c[7].length > 240) fail()
      } else if (review) fail()
      if (!Array.isArray(c) || c.length !== (review ? 8 : 5) || typeof c[3] !== 'string' || !/^[a-z][a-z0-9_]{0,59}$/.test(c[3]) ||
          typeof c[4] !== 'string' || !/^[A-Za-z0-9_+.-]{0,60}$/.test(c[4])) fail()
      const key = c.slice(0,3).join(',')
      if (seen.has(key)) fail()
      seen.add(key)
      return review ? c : [...c, 0, 'seen', '']
    })
    const row = { ...p, cells, note: '건축소', modelRevision: typeof p.modelRevision === 'string' ? p.modelRevision.slice(0,60) : '' }
    if (!usable(row)) fail()
    return row
  }))
}

export function combine(current, incoming, removeAuto) {
  const keep = current.filter(p => !removeAuto || p.note !== '자동 분석')
  // 기존 직접 판독본은 층 정보와 검토 이력을 유지한다.
  const reviewed = keep.filter(p => p.note !== '건축소' && p.note !== '자동 분석')
  const fresh = incoming.filter(p => !reviewed.some(q => q.id === p.id || (q.title === p.title && q.cells.length === p.cells.length)))
  // 같은 영상에서 나온 자동 분석 초안과 검토본이 같은 번호를 쓸 수 있다.
  // 초안을 지우기로 하지 않았다면 가져온 도면에만 별도 번호를 붙인다.
  const auto = new Set(keep.filter(p => p.note === '자동 분석').map(p => p.id))
  const used = new Set(keep.filter(p => p.note === '건축소').map(p => p.id))
  return order(merge(keep, fresh.map(p => {
    const id = 'shop:' + p.id
    return auto.has(p.id) || used.has(id) ? { ...p, id } : p
  })))
}

// 개인 도면 정리 파일. 적용 전에 변경 내역을 표시하고 직전 도면함은 따로 저장한다.
export function changes(file, current, incoming) {
  if (!file.collection) return null
  const { names, remove, titles = {}, removeTitles = [] } = file.collection
  if (!Array.isArray(removeTitles) || removeTitles.length>100 || !removeTitles.every(t=>typeof t==='string' && t.length>0) ||
    !titles || typeof titles!=='object' || !Object.values(titles).every(t=>typeof t==='string' && t.length<=50 && t.trim()) ||
    !names || typeof names!=='object' || !Array.isArray(remove) || remove.length>100 ||
    !remove.every(id=>typeof id==='string' && /^[a-z0-9_-]{1,90}$/i.test(id)) ||
    !Object.values(names).every(t=>typeof t==='string' && t.length<=50 && t.trim())) throw Error()
  const ids=new Set(remove), updates=new Map(incoming.map(p=>[p.id,p]))
  const rows=[], deleted=[], renamed=[], changed=[]
  for(const p of current) {
    const id=p.id.replace(/^shop:/,'')
    if(ids.has(id) || ids.has(p.sourceProject) || removeTitles.includes(p.title)) { deleted.push(p.title); continue }
    const replacement=updates.get(id)
    const use=replacement && replacement.modelRevision==='video-frame-review' &&
      p.modelRevision===replacement.modelRevision && replacement.sourceFrames && (p.sourceFrames?.join()===replacement.sourceFrames.join() || (p.title===replacement.title && p.title.startsWith('자연 '))) &&
      p.sourceProject===replacement.sourceProject && p.sourceFrames
    let row=p
    if(use) {
      row={...replacement,id:p.id,note:p.note}
      changed.push(id)
      updates.delete(id)
    }
    const key=Object.hasOwn(names,id) ? id : p.sourceProject
    if((key && Object.hasOwn(names,key)) || Object.hasOwn(titles,p.title)) {
      row={...row,shortName:Object.hasOwn(titles,p.title) ? titles[p.title] : names[key]}
      renamed.push(id)
    }
    rows.push(row)
  }
  return {rows, incoming:[...updates.values()],deleted,renamed,changed}
}
