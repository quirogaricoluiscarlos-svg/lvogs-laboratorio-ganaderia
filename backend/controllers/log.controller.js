const { logs } = require('../database/demo.data')

function listLogs(req, res) {
  res.json({ ok: true, data: logs })
}

module.exports = { listLogs }
