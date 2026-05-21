import { useEffect, useState } from 'react'

export default function OfflineNotice() {
  const [isOffline, setIsOffline] = useState(() => typeof navigator !== 'undefined' && !navigator.onLine)

  useEffect(() => {
    function updateStatus() {
      setIsOffline(!navigator.onLine)
    }

    window.addEventListener('online', updateStatus)
    window.addEventListener('offline', updateStatus)
    return () => {
      window.removeEventListener('online', updateStatus)
      window.removeEventListener('offline', updateStatus)
    }
  }, [])

  if (!isOffline) return null

  return (
    <section className="offline-notice" role="status">
      <strong>Estas trabajando en modo local/offline.</strong>
      <span>
        Tus avances se conservaran en este dispositivo y se sincronizaran cuando exista conexion, si el
        backend esta disponible.
      </span>
    </section>
  )
}
