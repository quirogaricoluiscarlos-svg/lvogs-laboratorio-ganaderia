const { fichas } = require('../database/demo.data')

function listFichas(req, res) {
  res.json({ ok: true, data: fichas })
}

module.exports = { listFichas }
