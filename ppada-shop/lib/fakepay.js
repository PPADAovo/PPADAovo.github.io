// 시험용 가짜 결제사. 돈은 움직이지 않습니다. 금액 기억, 두 번 승인 거절, 부분 취소는 진짜 결제사처럼 합니다.
export class FakePay {
  constructor() { Object.assign(this, { name: 'fake', test: true, pays: new Map(), same: new Map(), calls: [], next: null }) }
  // 결제창에서 카드 인증이 끝난 상태를 만듭니다. 실제로는 결제사 화면이 하는 일입니다.
  approveWindow(orderId, amount) { const key = 'fake_' + [...crypto.getRandomValues(new Uint8Array(12))].map(v => v.toString(16).padStart(2, '0')).join(''); this.pays.set(key, { paymentKey: key, orderId, totalAmount: amount, balanceAmount: amount, status: 'IN_PROGRESS', method: '시험 카드' }); return key }
  once(idem, f) { if (!this.same.has(idem)) this.same.set(idem, f()); return this.same.get(idem) }
  async confirm({ paymentKey, orderId, amount, idem }) {
    this.calls.push(['confirm', paymentKey, amount]); const trick = this.next; this.next = null; if (trick === 'down') return { unknown: true }
    const r = this.once(idem, () => { const p = this.pays.get(paymentKey); if (!p) return { error: '존재하지 않는 결제입니다.', code: 'NOT_FOUND_PAYMENT_SESSION' }; if (p.status !== 'IN_PROGRESS') return { error: '이미 처리된 결제입니다.', code: 'ALREADY_PROCESSED_PAYMENT' }; if (p.orderId !== orderId || p.totalAmount !== amount) return { error: '결제 정보가 다릅니다.', code: 'INVALID_REQUEST' }; p.status = 'DONE'; return { ...p } })
    return trick === 'lost' ? { unknown: true } : trick === 'wrong' ? { ...r, totalAmount: 100 } : r
  }
  async lookup(orderId) { const p = [...this.pays.values()].reverse().find(p => p.orderId === orderId); return p ? { ...p } : { error: '없는 결제입니다.' } }
  async cancel({ paymentKey, amount, reason, idem }) {
    this.calls.push(['cancel', paymentKey, amount]); if (this.next === 'down') { this.next = null; return { unknown: true } }
    return this.once(idem, () => { const p = this.pays.get(paymentKey), n = amount ?? p?.balanceAmount; if (!p || !['DONE', 'PARTIAL_CANCELED'].includes(p.status)) return { error: '취소할 수 없는 결제입니다.' }; if (n > p.balanceAmount) return { error: '취소 금액이 남은 금액보다 큽니다.', code: 'NOT_CANCELABLE_AMOUNT' }; p.balanceAmount -= n; p.status = p.balanceAmount ? 'PARTIAL_CANCELED' : 'CANCELED'; return { ...p } })
  }
}
