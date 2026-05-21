import { useEffect, useState } from 'react'
import { API_BASE_URL } from '../../services/api.config.js'
import { getPendingSyncItems, getSyncState, isBackendAvailable, runFullSync } from '../../services/sync.service.js'
import Button from './Button.jsx'

function getLabel(state) {
  if (state.status === 'syncing') return 'Sincronizando'
  if (state.status === 'connected') return 'Conectado al servidor'
  if (state.status === 'error') return 'Error de conexion, trabajando localmente'
  return 'Modo local'
}

export default function SyncStatus({ compact = false }) {
  const [syncState, setSyncState] = useState(() => getSyncState())
  const [pendingCount, setPendingCount] = useState(() => getPendingSyncItems().length)

  useEffect(() => {
    let active = true
    isBackendAvailable().then(() => {
      if (!active) return
      setSyncState(getSyncState())
      setPendingCount(getPendingSyncItems().length)
    })
    return () => {
      active = false
    }
  }, [])

  async function handleSync() {
    setSyncState({ ...getSyncState(), status: 'syncing' })
    await runFullSync()
    setSyncState(getSyncState())
    setPendingCount(getPendingSyncItems().length)
  }

  return (
    <section className={['sync-status', compact ? 'sync-status--compact' : ''].filter(Boolean).join(' ')}>
      <div>
        <strong>{getLabel(syncState)}</strong>
        <span>API: {API_BASE_URL}</span>
        <small>Ultima sincronizacion: {syncState.lastSyncAt ?? 'Sin registro'}</small>
        <small>Pendientes locales: {pendingCount}</small>
      </div>
      <Button variant="secondary" onClick={handleSync}>
        Sincronizar
      </Button>
    </section>
  )
}
