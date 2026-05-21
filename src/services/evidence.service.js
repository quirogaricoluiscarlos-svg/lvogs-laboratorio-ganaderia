import { get, post } from './api.client.js'
import { queueSyncItem } from './sync.service.js'
import { readStorage, writeStorage } from './storage.service.js'

const EVIDENCE_KEY = 'lvogs.evidences.local'

export function getLocalEvidences(userId) {
  const evidences = readStorage(EVIDENCE_KEY, {})
  return userId ? evidences[userId] ?? [] : evidences
}

export function saveEvidenceLocal(userId, evidence) {
  const evidences = readStorage(EVIDENCE_KEY, {})
  const nextEvidence = {
    ...evidence,
    savedAt: evidence.savedAt ?? new Date().toISOString(),
  }
  const next = {
    ...evidences,
    [userId]: [...(evidences[userId] ?? []), nextEvidence],
  }
  writeStorage(EVIDENCE_KEY, next)
  queueSyncItem('evidence', { userId, evidence: nextEvidence })
  return nextEvidence
}

export async function sendEvidenceToServer(evidence) {
  const response = await post('/evidences', evidence)
  if (!response.ok) queueSyncItem('evidence', evidence)
  return response
}

export async function listEvidencesByUser(userId) {
  const response = await get('/evidences')
  if (!response.ok) return { ok: true, data: getLocalEvidences(userId), source: 'local' }
  const data = Array.isArray(response.data) ? response.data.filter((item) => item.userId === userId) : []
  return { ok: true, data, source: 'server' }
}
