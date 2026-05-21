const { evidences } = require('../database/demo.data')

function listEvidences(req, res) {
  res.json({ ok: true, data: evidences })
}

function saveEvidence(req, res) {
  const payload = req.body.evidence ?? req.body
  const records = Array.isArray(req.body.evidences) ? req.body.evidences : [payload]
  const created = records.map((item, index) => ({
    id: item.id || `ev-demo-${Date.now()}-${index}`,
    userId: req.body.userId || item.userId || 'usr-apr-001',
    zoneId: item.zoneId || item.zone || null,
    rap: item.rap || `RAP ${item.zoneId || item.zone || ''}`.trim(),
    summary: item.summary || item.resumen || item.conclusion || 'Evidencia demo recibida.',
    status: item.status || 'entregada',
    savedAt: item.savedAt || new Date().toISOString(),
    payload: item,
  }))
  evidences.push(...created)
  res.status(201).json({ ok: true, data: created, message: 'Evidencia demo sincronizada.' })
}

module.exports = { listEvidences, saveEvidence }
