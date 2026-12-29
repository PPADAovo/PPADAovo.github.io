export function shouldStop(action, signal) {
  return signal?.aborted || ['stop', 'leave', 'end'].includes(action)
}

export async function runBuild(stages, report, { signal, now = () => performance.now() } = {}) {
  if (signal?.aborted) return 'stop'
  const joined = await stages.join()
  if (joined.do === 'fail') return 'fail'

  try {
    if (shouldStop(joined.do, signal)) return 'stop'
    const preparation = await stages.materials(joined)
    if (preparation) return preparation
    let elapsedMs = 0
    for (let round = 0; !signal?.aborted; round++) {
      const startedAt = now()
      const placement = await stages.place(round, progress => report({
        ...progress, elapsedMs: elapsedMs + (now() - startedAt)
      }))
      if (placement) return placement
      if (signal?.aborted) return 'stop'
      const result = await stages.inspect()
      if (signal?.aborted) return 'stop'
      elapsedMs += now() - startedAt
      const reply = await report({ step: 'result', ...result, elapsedMs })
      if (reply.do !== 'again') return reply.do
    }
    return 'stop'
  } finally {
    await stages.returnItems()
  }
}
