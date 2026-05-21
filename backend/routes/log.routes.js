const { Router } = require('express')
const { listLogs } = require('../controllers/log.controller')

const router = Router()

router.get('/', listLogs)

module.exports = router
