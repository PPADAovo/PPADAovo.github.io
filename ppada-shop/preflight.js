export function youtubeId(raw) {
  try {
    const u = new URL(raw)
    if (u.protocol !== 'https:') return ''
    const key = u.hostname === 'youtu.be' ? u.pathname.slice(1)
      : /^(www\.|m\.)?youtube\.com$/.test(u.hostname) ? u.searchParams.get('v') || u.pathname.match(/^\/shorts\/([^/]+)/)?.[1] : ''
    return /^[\w-]{11}$/.test(key || '') ? key : ''
  } catch { return '' }
}
export function topic(title, description) {
  const s = title + ' ' + description
  return /minecraft|마인크래프트|마크\s*건축|マイクラ/i.test(s) && /건축|짓기|만들기|집|build|house|base|castle|建築/i.test(s)
}
export async function inspect(frames) {
  const canvas = document.createElement('canvas')
  canvas.width = 96; canvas.height = 54
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  let usable = 0, changes = 0, previous
  for (const f of frames) {
    const img = new Image()
    img.src = 'data:image/jpeg;base64,' + f.data
    await img.decode()
    ctx.drawImage(img,0,0,96,54)
    const pixels = ctx.getImageData(0,0,96,54).data
    let edges = 0, delta = 0
    for (let i=384;i<pixels.length;i+=4) {
      if (Math.abs(pixels[i+1]-pixels[i-3])>24 || Math.abs(pixels[i+1]-pixels[i-383])>24) edges++
      if (previous) delta += Math.abs(pixels[i+1]-previous[i+1])
    }
    if (edges>110) usable++
    if (delta>25000) changes++
    previous = pixels
  }
  return { usable, changes }
}
