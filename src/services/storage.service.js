const STORAGE_KEYS = {
  activeUser: 'lvogs.activeUser',
  progress: 'lvogs.progress',
}

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function readStorage(key, fallback = null) {
  if (!canUseStorage()) return fallback

  try {
    const rawValue = window.localStorage.getItem(key)
    return rawValue ? JSON.parse(rawValue) : fallback
  } catch {
    return fallback
  }
}

export function writeStorage(key, value) {
  if (!canUseStorage()) return value
  window.localStorage.setItem(key, JSON.stringify(value))
  return value
}

export function removeStorage(key) {
  if (!canUseStorage()) return
  window.localStorage.removeItem(key)
}

export function getActiveUser() {
  return readStorage(STORAGE_KEYS.activeUser, null)
}

export function setActiveUser(user) {
  return writeStorage(STORAGE_KEYS.activeUser, user)
}

export function clearActiveUser() {
  removeStorage(STORAGE_KEYS.activeUser)
}

export function getStoredProgress() {
  return readStorage(STORAGE_KEYS.progress, {})
}

export function setStoredProgress(progress) {
  return writeStorage(STORAGE_KEYS.progress, progress)
}

export { STORAGE_KEYS }
