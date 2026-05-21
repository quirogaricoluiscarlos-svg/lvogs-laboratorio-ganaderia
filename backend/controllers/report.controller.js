const { reports } = require('../database/demo.data')

function listReports(req, res) {
  res.json({ ok: true, data: reports })
}

function saveReport(req, res) {
  const report = {
    id: req.body.id || `rep-demo-${Date.now()}`,
    userId: req.body.userId || 'usr-apr-001',
    title: req.body.title || 'Plan Integral LVOGS',
    status: req.body.status || 'borrador',
    generatedAt: req.body.generatedAt || new Date().toISOString(),
    payload: req.body.payload ?? req.body,
  }
  reports.push(report)
  res.status(201).json({ ok: true, data: report, message: 'Reporte demo recibido.' })
}

module.exports = { listReports, saveReport }
