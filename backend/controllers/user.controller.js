const { users } = require('../database/demo.data')

function listUsers(req, res) {
  res.json({ ok: true, data: users })
}

function createUser(req, res) {
  const user = {
    id: req.body.id || `usr-demo-${Date.now()}`,
    status: 'activo',
    ...req.body,
  }
  users.push(user)
  res.status(201).json({ ok: true, data: user, message: 'Usuario demo recibido.' })
}

module.exports = { listUsers, createUser }
