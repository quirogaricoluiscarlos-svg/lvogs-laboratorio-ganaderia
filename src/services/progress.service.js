import users from '../data/users.demo.json'
import { get, post } from './api.client.js'
import { addXp, getLevelFromXp, getUnlockedBadges, unlockNextZone } from './gamification.service.js'
import { getStoredProgress, setStoredProgress } from './storage.service.js'
import { queueSyncItem, setSyncState } from './sync.service.js'

function createInitialProgress(user) {
  const xp = user?.initialXp ?? 0

  return {
    userId: user?.id,
    zones: {
      1: { status: 'disponible', progress: 0 },
      2: { status: 'bloqueada', progress: 0 },
      3: { status: 'bloqueada', progress: 0 },
      4: { status: 'bloqueada', progress: 0 },
    },
    xp,
    level: getLevelFromXp(xp),
    badges: getUnlockedBadges(xp).filter((badge) => badge.status === 'unlocked').map((badge) => badge.id),
    lastActivity: 'Inicio de ruta aprendiz',
  }
}

export function getProgressForUser(userId) {
  const storedProgress = getStoredProgress()
  const user = users.find((item) => item.id === userId)

  if (!storedProgress[userId]) {
    const progress = {
      ...storedProgress,
      [userId]: createInitialProgress(user),
    }
    setStoredProgress(progress)
    return progress[userId]
  }

  return storedProgress[userId]
}

export function saveProgressForUser(userId, progress) {
  const storedProgress = getStoredProgress()
  const nextProgress = {
    ...storedProgress,
    [userId]: {
      ...progress,
      userId,
      lastActivity: new Date().toISOString(),
    },
  }
  setStoredProgress(nextProgress)
  queueSyncItem('progress', { userId, progress: nextProgress[userId] })
  return nextProgress[userId]
}

export async function pushProgressToServer(userId = null) {
  const storedProgress = getStoredProgress()
  const payload = userId ? { userId, progress: storedProgress[userId] } : { progress: storedProgress }
  const response = await post('/progress', payload)
  if (!response.ok) {
    setSyncState({ mode: 'local', status: 'error', error: response.error })
  }
  return response
}

export async function pullProgressFromServer() {
  const response = await get('/progress')
  if (!response.ok) {
    setSyncState({ mode: 'local', status: 'error', error: response.error })
    return { ok: false, data: getStoredProgress(), source: 'local' }
  }
  return { ...response, source: 'server' }
}

export async function syncProgress(userId = null) {
  const pushResponse = await pushProgressToServer(userId)
  if (!pushResponse.ok) return { ok: false, fallback: 'local', error: pushResponse.error }
  const pullResponse = await pullProgressFromServer()
  setSyncState({
    mode: 'hibrido',
    status: 'connected',
    lastSyncAt: new Date().toISOString(),
    error: null,
  })
  return pullResponse
}

export function completeZone(userId, zoneId) {
  const currentProgress = getProgressForUser(userId)
  const zones = {
    ...currentProgress.zones,
    [zoneId]: {
      ...(currentProgress.zones[zoneId] ?? {}),
      status: 'completada',
      progress: 100,
    },
  }

  const progressWithXp = addXp(
    {
      ...currentProgress,
      zones: unlockNextZone(zones, zoneId),
      lastActivity: `Zona ${zoneId} completada`,
    },
    120,
  )

  return saveProgressForUser(userId, progressWithXp)
}

export function completeZoneWithEvidence(userId, zoneId, evidence, xpAmount = 220, badgeId = 'diagnosticador-agudo') {
  const currentProgress = getProgressForUser(userId)
  const zones = {
    ...currentProgress.zones,
    [zoneId]: {
      ...(currentProgress.zones[zoneId] ?? {}),
      status: 'completada',
      progress: 100,
      completedAt: new Date().toISOString(),
    },
  }

  const progressWithXp = addXp(
    {
      ...currentProgress,
      zones: unlockNextZone(zones, zoneId),
      evidences: {
        ...(currentProgress.evidences ?? {}),
        [zoneId]: {
          ...evidence,
          savedAt: new Date().toISOString(),
        },
      },
      lastActivity: `Evidencia RAP ${zoneId} guardada`,
    },
    xpAmount,
  )

  const badges = new Set([...(progressWithXp.badges ?? []), badgeId])
  const completedZones = Object.values(progressWithXp.zones ?? {}).filter(
    (zone) => zone.status === 'completada',
  ).length

  if (completedZones === 4) {
    badges.add('ganadero-integral')
  }

  if (progressWithXp.xp >= 1100 || completedZones === 4) {
    badges.add('elite-sostenible')
  }

  return saveProgressForUser(userId, {
    ...progressWithXp,
    badges: [...badges],
  })
}

export function saveZoneEvidence(userId, zoneId, evidence) {
  const currentProgress = getProgressForUser(userId)

  return saveProgressForUser(userId, {
    ...currentProgress,
    evidences: {
      ...(currentProgress.evidences ?? {}),
      [zoneId]: {
        ...evidence,
        savedAt: new Date().toISOString(),
      },
    },
    lastActivity: `Evidencia RAP ${zoneId} guardada`,
  })
}

export function markZoneInProgress(userId, zoneId) {
  const currentProgress = getProgressForUser(userId)
  const currentZone = currentProgress.zones[zoneId]

  if (currentZone?.status === 'bloqueada') return currentProgress
  if (currentZone?.status === 'completada') return currentProgress

  return saveProgressForUser(userId, {
    ...currentProgress,
    zones: {
      ...currentProgress.zones,
      [zoneId]: {
        ...(currentZone ?? {}),
        status: 'en progreso',
        progress: Math.max(currentZone?.progress ?? 0, 10),
      },
    },
    lastActivity: `Ingreso a Zona ${zoneId}`,
  })
}
