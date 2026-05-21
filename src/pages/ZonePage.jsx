import { Link, useParams } from 'react-router-dom'
import Badge from '../components/common/Badge.jsx'
import Button from '../components/common/Button.jsx'
import Card from '../components/common/Card.jsx'
import AppLayout from '../components/layout/AppLayout.jsx'
import ChiguiBubble from '../components/chigui/ChiguiBubble.jsx'
import rapContent from '../data/rap_content.json'
import Zone1LineaBase from '../modules/zone1_linea_base/Zone1LineaBase.jsx'
import Zone2Planeacion from '../modules/zone2_planeacion/Zone2Planeacion.jsx'
import Zone3Analitica from '../modules/zone3_analitica/Zone3Analitica.jsx'
import Zone4Mejoramiento from '../modules/zone4_mejoramiento/Zone4Mejoramiento.jsx'
import { getCurrentUser, getDemoUserByRole } from '../services/auth.demo.service.js'
import { getZoneStatus } from '../services/gamification.service.js'
import { getProgressForUser, markZoneInProgress } from '../services/progress.service.js'

export default function ZonePage() {
  const { zoneId } = useParams()
  const zone = rapContent.find((item) => String(item.zoneId) === String(zoneId)) ?? rapContent[0]
  const user = getCurrentUser()?.role === 'aprendiz' ? getCurrentUser() : getDemoUserByRole('aprendiz')
  const currentProgress = getProgressForUser(user.id)
  const status = getZoneStatus(zone.zoneId, currentProgress.zones)
  const progress = status === 'bloqueada' ? currentProgress : markZoneInProgress(user.id, String(zone.zoneId))

  if (String(zoneId) === '1') {
    return (
      <AppLayout>
        <Zone1LineaBase />
      </AppLayout>
    )
  }

  if (String(zoneId) === '2' && status !== 'bloqueada') {
    return (
      <AppLayout>
        <Zone2Planeacion />
      </AppLayout>
    )
  }

  if (String(zoneId) === '3' && status !== 'bloqueada') {
    return (
      <AppLayout>
        <Zone3Analitica />
      </AppLayout>
    )
  }

  if (String(zoneId) === '4' && status !== 'bloqueada') {
    return (
      <AppLayout>
        <Zone4Mejoramiento />
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <section className="page-title">
        <Badge tone="success">{zone.rap}</Badge>
        <h1>{zone.zoneName}</h1>
        <p>{zone.title}</p>
      </section>
      {status === 'bloqueada' ? (
        <div className="page-grid">
          <Card>
            <h2>Zona bloqueada</h2>
            <p>
              Esta zona depende del avance en la zona anterior. Vuelve al dashboard
              para continuar la ruta sugerida.
            </p>
            <Link to="/aprendiz" className="button button--primary">
              Volver al dashboard
            </Link>
          </Card>
          <ChiguiBubble context="zona-bloqueada" />
        </div>
      ) : (
      <div className="page-grid">
        <Card>
          <h2>Objetivo de zona</h2>
          <p>{zone.objective}</p>
          <p>
            Estado actual: <strong>{progress.zones[String(zone.zoneId)]?.status}</strong>
          </p>
          <div className="technical-note">
            <strong>Nota de referente tecnico:</strong>
            <p>
              Recurso academico basado en referentes generales ICA, FEDEGAN,
              AGROSAVIA, SENA y buenas practicas ganaderas.
            </p>
          </div>
          <Link to="/aprendiz" className="button button--secondary">
            Volver al dashboard
          </Link>
        </Card>
        <div>
          <ChiguiBubble context="zona" message={zone.chiguiHint} />
          <section className="moments-grid" aria-label="Momentos pedagogicos">
            {zone.moments.map((moment, index) => (
              <Card key={moment}>
                <Badge tone="info">Momento {index + 1}</Badge>
                <h3>{moment}</h3>
                <p>Estado: pendiente</p>
              </Card>
            ))}
          </section>
          <Button type="button" variant="ghost">
            Simulador pendiente
          </Button>
        </div>
      </div>
      )}
    </AppLayout>
  )
}
