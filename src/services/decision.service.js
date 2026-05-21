import { get, post } from './api.client.js'
import { queueSyncItem } from './sync.service.js'
import { readStorage, writeStorage } from './storage.service.js'

const DECISION_KEY = 'lvogs.decisions.local'

export function getLocalDecisions(userId) {
  const decisions = readStorage(DECISION_KEY, {})
  return userId ? decisions[userId] ?? [] : decisions
}

export function saveDecisionLocal(userId, decision) {
  const decisions = readStorage(DECISION_KEY, {})
  const nextDecision = {
    ...decision,
    createdAt: decision.createdAt ?? new Date().toISOString(),
  }
  const next = {
    ...decisions,
    [userId]: [...(decisions[userId] ?? []), nextDecision],
  }
  writeStorage(DECISION_KEY, next)
  queueSyncItem('decision', { userId, decision: nextDecision })
  return nextDecision
}

export async function sendDecisionToServer(decision) {
  const response = await post('/decisions', decision)
  if (!response.ok) queueSyncItem('decision', decision)
  return response
}

export async function listDecisionLog(userId) {
  const response = await get('/decisions')
  if (!response.ok) return { ok: true, data: getLocalDecisions(userId), source: 'local' }
  const data = Array.isArray(response.data) ? response.data.filter((item) => item.userId === userId) : []
  return { ok: true, data, source: 'server' }
}
