import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Badge from '../common/Badge.jsx'
import Button from '../common/Button.jsx'
import ChiguiBubble from '../chigui/ChiguiBubble.jsx'
import { getZoneStatus } from '../../services/gamification.service.js'
import rapContent from '../../data/rap_content.json'

const statusTone = {
  bloqueada: 'warning',
  disponible: 'info',
  'en progreso': 'success',
  completada: 'success',
}

export default function FarmMap({ progress }) {
  const navigate = useNavigate()
  const [blockedZone, setBlockedZone] = useState(null)

  function handleEnterZone(zone) {
    const status = getZoneStatus(zone.zoneId, progress.zones)

    if (status === 'bloqueada') {
      setBlockedZone(zone)
      return
    }

    navigate(`/zona/${zone.zoneId}`)
  }

  return (
    <section className="farm-map" aria-label="Mapa operativo de finca LVOGS">
      <div className="farm-map__header">
        <div>
          <h2>Mapa operativo de finca</h2>
          <p>Accede a las zonas RAP en orden formativo.</p>
        </div>
        <Badge tone="success">4 zonas</Badge>
      </div>
      <div className="farm-map__grid">
        {rapContent.map((zone) => {
          const status = getZoneStatus(zone.zoneId, progress.zones)

          return (
            <article className={`farm-zone farm-zone--${status.replace(' ', '-')}`} key={zone.id}>
              <div>
                <Badge tone={statusTone[status]}>{status}</Badge>
                <h3>{zone.zoneName}</h3>
                <p>{zone.rap}</p>
                <p>{zone.title}</p>
              </div>
              <Button
                variant={status === 'bloqueada' ? 'secondary' : 'primary'}
                type="button"
                onClick={() => handleEnterZone(zone)}
              >
                {status === 'bloqueada' ? 'Ver requisito' : 'Ingresar'}
              </Button>
            </article>
          )
        })}
      </div>
      {blockedZone ? (
        <ChiguiBubble
          context="zona-bloqueada"
          message={`La ${blockedZone.zoneName} esta bloqueada. Completa la zona anterior para continuar.`}
        />
      ) : null}
    </section>
  )
}
