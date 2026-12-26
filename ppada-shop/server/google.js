import { createPublicKey, verify } from 'node:crypto'
// 구글이 준 로그인 증명서(ID 토큰)를 직접 확인합니다. 서명, 받는 곳, 기한, 이 화면이 만든 번호(nonce)가 모두 맞아야 합니다.
export function google({ client, fetcher = fetch, now = () => Date.now() }) {
  let keys = null, until = 0; const part = s => JSON.parse(Buffer.from(s, 'base64url'))
  return async (token, nonce) => {
    try {
      const [h, p, s, x] = token.split('.'); if (!s || x !== undefined || !nonce || token.length > 4096) return null
      const head = part(h), body = part(p); if (head.alg !== 'RS256') return null
      if (now() > until || !keys?.some(k => k.kid === head.kid)) { if (keys && now() < until - 3500e3) return null; keys = (await (await fetcher('https://www.googleapis.com/oauth2/v3/certs')).json()).keys; until = now() + 3600e3 }
      const k = keys.find(k => k.kid === head.kid); if (!k || !verify('RSA-SHA256', Buffer.from(h + '.' + p), createPublicKey({ key: k, format: 'jwk' }), Buffer.from(s, 'base64url'))) return null
      const t = now() / 1000; if (!['accounts.google.com', 'https://accounts.google.com'].includes(body.iss) || body.aud !== client || !(body.exp > t) || body.iat > t + 300 || body.nonce !== nonce || body.email_verified !== true) return null
      return { email: String(body.email), name: String(body.name || '') }
    } catch { return null }
  }
}
