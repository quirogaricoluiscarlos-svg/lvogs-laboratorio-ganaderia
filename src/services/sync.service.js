import { get, post } from './api.client.js'
import { API_BASE_URL } from './api.config.js'
import { getActiveUser, getStoredProgress, readStorage, writeStorage } from './storage.service.js'

const SYNC_STATE_KEY = 'lvogs.sync.state'
const PENDING_QUEUE_KEY = 'lvogs.sync.pending'

const defaultState = {
  mode: 'local',
  status: 'local',
  lastSyncAt: null,
  error: null,
  apiUrl: API_BASE_URL,
}

export function getSyncState() {
  return readStorage(SYNC_STATE_KEY, defaultState)
}

export function setSyncState(state) {
  return writeStorage(SYNC_STATE_KEY, {
    ...defaultState,
    ...state,
    apiUrl: API_BASE_URL,
  })
}

export function getPendingSyncItems() {
  return readStorage(PENDING_QUEUE_KEY, [])
}

export function queueSyncItem(type, payload) {
  const nextQueue = [
    ...getPendingSyncItems(),
    {
      id: `${type}-${Date.now()}`,
      type,
      payload,
      createdAt: new Date().toISOString(),
    },
  ]
  writeStorage(PENDING_QUEUE_KEY, nextQueue)
  return nextQueue
}

export async function isBackendAvailable() {
  const response = await get('/health')
  if (!response.ok) {
    setSyncState({
      mode: 'local',
      status: 'error',
      error: response.error,
    })
    return false
  }

  setSyncState({
    mode: 'hibrido',
    status: 'connected',
    error: null,
  })
  return true
}

export async function syncActiveUser() {
  const user = getActiveUser()
  if (!user) return { ok: true, skipped: true }
  const available = await isBackendAvailable()
  if (!available) return { ok: false, fallback: 'local' }
  return post('/users', user)
}

export async function syncProgress() {
  const available = await isBackendAvailable()
  if (!available) return { ok: false, fallback: 'local' }
  const response = await post('/progress', { progress: getStoredProgress() })
  if (response.ok) {
    setSyncState({
      mode: 'hibrido',
      status: 'connected',
      lastSyncAt: new Date().toISOString(),
      error: null,
    })
  }
  return response
}

export async function syncEvidences(evidences) {
  const available = await isBackendAvailable()
  if (!available) return { ok: false, fallback: 'local' }
  return post('/evidences', { evidences })
}

export async function syncDecisions(decisions) {
  const available = await isBackendAvailable()
  if (!available) return { ok: false, fallback: 'local' }
  return post('/decisions', { decisions })
}

export async function syncBadges(badges) {
  const available = await isBackendAvailable()
  if (!available) return { ok: false, fallback: 'local' }
  return post('/badges', { badges })
}

export async function runFullSync() {
  setSyncState({ mode: 'hibrido', status: 'syncing', error: null })
  const available = await isBackendAvailable()
  if (!available) return getSyncState()
  await syncActiveUser()
  await syncProgress()
  return getSyncState()
}
