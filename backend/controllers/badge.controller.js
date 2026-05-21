const { badges } = require('../database/demo.data')

function listBadges(req, res) {
  res.json({ ok: true, data: badges })
}

function saveBadges(req, res) {
  const records = Array.isArray(req.body.badges) ? req.body.badges : [req.body]
  const created = records.map((item, index) => ({
    id: item.id || `badge-demo-${Date.now()}-${index}`,
    name: item.name || 'Insignia demo',
    description: item.description || 'Insignia sincronizada en modo demo.',
    rule: item.rule || 'Sin regla definida',
  }))
  badges.push(...created)
  res.status(201).json({ ok: true, data: created, message: 'Insignias demo sincronizadas.' })
}

module.exports = { listBadges, saveBadges }
