export function buildMinutes(estimatedBuildMs) {
  if (Number.isFinite(estimatedBuildMs) && estimatedBuildMs > 0) return Math.ceil(estimatedBuildMs / 60000)
}

export function paymentQuote({ estimatedBuildMs, price }, fallbackMinutes) {
  const amount = price.toLocaleString('ko-KR') + '원'
  const minutes = buildMinutes(estimatedBuildMs) ?? fallbackMinutes
  if (minutes === undefined) return amount
  return `약 ${minutes.toLocaleString('ko-KR')}분 · ${amount}`
}
