const { decisions } = require('../database/demo.data')

function listDecisions(req, res) {
  res.json({ ok: true, data: decisions })
}

function saveDecision(req, res) {
  const payload = req.body.decision ?? req.body
  const records = Array.isArray(req.body.decisions) ? req.body.decisions : [payload]
  const created = records.map((item, index) => ({
    id: item.id || `dec-demo-${Date.now()}-${index}`,
    userId: req.body.userId || item.userId || 'usr-apr-001',
    zoneId: item.zoneId || null,
    scenario: item.scenario || 'Decision demo',
    decision: item.decision || item.opcion || 'Decision registrada',
    consequence: item.consequence || item.consecuencia || 'Consecuencia pendiente de evaluar.',
    createdAt: item.createdAt || new Date().toISOString(),
  }))
  decisions.push(...created)
  res.status(201).json({ ok: true, data: created, message: 'Decision demo sincronizada.' })
}

module.exports = { listDecisions, saveDecision }
