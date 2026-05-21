import badges from '../data/badges.json'

export function getLevelFromXp(xp = 0) {
  if (xp >= 900) return 5
  if (xp >= 600) return 4
  if (xp >= 350) return 3
  if (xp >= 150) return 2
  return 1
}

export function getUnlockedBadges(xp = 0) {
  return badges.map((badge) => ({
    ...badge,
    status: xp >= badge.xpRequired ? 'unlocked' : 'locked',
  }))
}

export function addXp(progress, amount = 100) {
  const xp = (progress.xp ?? 0) + amount
  return {
    ...progress,
    xp,
    level: getLevelFromXp(xp),
    badges: getUnlockedBadges(xp).filter((badge) => badge.status === 'unlocked').map((badge) => badge.id),
  }
}

export function getZoneStatus(zoneId, zones = {}) {
  const zoneKey = String(zoneId)
  const currentStatus = zones[zoneKey]?.status

  if (currentStatus) return currentStatus
  if (zoneKey === '1') return 'disponible'

  const previousZone = zones[String(Number(zoneId) - 1)]
  return previousZone?.status === 'completada' ? 'disponible' : 'bloqueada'
}

export function unlockNextZone(zones, completedZoneId) {
  const nextZoneId = String(Number(completedZoneId) + 1)
  if (Number(nextZoneId) > 4) return zones

  return {
    ...zones,
    [nextZoneId]: {
      ...(zones[nextZoneId] ?? {}),
      status: zones[nextZoneId]?.status === 'completada' ? 'completada' : 'disponible',
    },
  }
}
