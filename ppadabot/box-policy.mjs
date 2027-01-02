import {catalog} from './chest-list.mjs?v=1cd11590d0'
export const groups=['자원','전리품','농작물과 음식','도구와 장비','건축 블록','장치와 탈것','책과 장식']
export const options=new Map(catalog.map(([id,label,group])=>[id,{id,label,group}]))
export const title=k=>options.get(k)?.label||k
export const limited=r=>r?.mode==='pick'
export const manual=r=>limited(r)||r?.mode==='all'
export function matches(rule,n){
  return !limited(rule)||rule.items.includes(n)||rule.groups.includes(options.get(n)?.group)
}
export function normalize(r){
  if(!r||!['pick','all','auto'].includes(r.mode))return null
  if(r.mode!=='pick')return {mode:r.mode,items:[],groups:[]}
  if(!Array.isArray(r.groups)||!Array.isArray(r.items)||r.groups.length>groups.length||r.items.length>32||
     !r.groups.every(k=>groups.includes(k))||!r.items.every(k=>options.has(k)))return null
  const g=[...new Set(r.groups)],items=[...new Set(r.items)].filter(k=>!g.includes(options.get(k).group))
  return g.length+items.length?{mode:r.mode,groups:g,items}:null
}
export function description(r){
  if(!manual(r))return '자동 분류'
  if(!limited(r))return '모든 품목 허용'
  return [...r.groups,...r.items.map(title)].join(' · ')
}
const fold=s=>s.toLowerCase().replace(/[\s_-]+/g,'').replace(/^minecraft:/,'')
const search=catalog.map(([n,k,g])=>[n,fold(k),fold(n),g])
export function searchItems(query='',category=''){
  const q=fold(query)
  return search.filter(([,k,n,g])=>(!category||category===g)&&(!q||k.includes(q)||n.includes(q)||g.includes(q)))
    .sort((a,b)=>Number(b[1].startsWith(q)||b[2]===q)-Number(a[1].startsWith(q)||a[2]===q)||a[1].length-b[1].length)
    .map(([id])=>options.get(id))
}
