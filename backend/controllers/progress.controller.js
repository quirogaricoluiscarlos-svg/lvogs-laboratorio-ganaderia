const { progress } = require('../database/demo.data')

function listProgress(req, res) {
  res.json({ ok: true, data: progress })
}

function saveProgress(req, res) {
  const payload = req.body.progress ?? req.body
  const record = {
    id: req.body.id || `prg-demo-${Date.now()}`,
    userId: req.body.userId || payload?.userId || 'bulk-sync',
    zones: payload?.zones ?? payload,
    xp: payload?.xp ?? 0,
    level: payload?.level ?? 1,
    lastActivity: `Sincronizacion demo ${new Date().toISOString()}`,
  }
  progress.push(record)
  res.status(201).json({ ok: true, data: record, message: 'Progreso demo sincronizado.' })
}

module.exports = { listProgress, saveProgress }
