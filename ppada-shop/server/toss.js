// 토스페이먼츠 연결. 문서: https://docs.tosspayments.com/en/api-guide
// 시험 키(test_)만 받습니다. 진짜 키(live_)는 빠다씨가 설정에 LIVE_PAYMENT=켜기를 직접 적기 전에는 거절합니다.
export class Toss {
  constructor({ secret, client = '', live = false, base = 'https://api.tosspayments.com', fetcher = fetch }) {
    if (!/^(test|live)_g?sk_/.test(secret || '')) throw Error('토스 시크릿 키가 아닙니다.'); if (client && client.split('_')[0] !== secret.split('_')[0]) throw Error('토스 클라이언트 키와 시크릿 키의 종류가 다릅니다.')
    if (secret.startsWith('live_') && !live) throw Error('실제 결제 키입니다. 실제 결제는 아직 꺼져 있습니다.')
    Object.assign(this, { name: 'toss', test: secret.startsWith('test_'), clientKey: client, base, fetcher, auth: 'Basic ' + Buffer.from(secret + ':').toString('base64') })
  }
  async call(method, path, body, idem) {
    let r; try { r = await this.fetcher(this.base + path, { method, headers: { authorization: this.auth, 'content-type': 'application/json', ...(idem && { 'idempotency-key': idem }) }, ...(body && { body: JSON.stringify(body) }), signal: AbortSignal.timeout(20000) }) } catch { return { unknown: true } }
    let d; try { d = await r.json() } catch { return { unknown: true } }
    if (r.ok) return d; if (r.status >= 500 || r.status === 409 || r.status === 429) return { unknown: true }
    return { error: String(d.message || '결제사 오류'), code: d.code }
  }
  async confirm({ paymentKey, orderId, amount, idem }) { const r = await this.call('POST', '/v1/payments/confirm', { paymentKey, orderId, amount }, idem); return r.code === 'ALREADY_PROCESSED_PAYMENT' ? this.lookup(orderId) : r }
  async lookup(orderId) { return this.call('GET', '/v1/payments/orders/' + encodeURIComponent(orderId)) }
  async cancel({ paymentKey, amount, reason, idem }) { const r = await this.call('POST', '/v1/payments/' + encodeURIComponent(paymentKey) + '/cancel', { cancelReason: reason, ...(amount && { cancelAmount: amount }) }, idem); return r.code === 'ALREADY_CANCELED_PAYMENT' ? { status: 'CANCELED' } : r }
}
