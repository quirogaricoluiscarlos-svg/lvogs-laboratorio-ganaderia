import Badge from '../common/Badge.jsx'

const toneByRisk = {
  verde: 'success',
  amarillo: 'warning',
  rojo: 'danger',
}

export default function RiskBadge({ risk }) {
  return <Badge tone={toneByRisk[risk?.tone] ?? 'info'}>{risk?.label ?? 'Sin dato'}</Badge>
}
