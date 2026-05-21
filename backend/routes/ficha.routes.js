const { Router } = require('express')
const { listFichas } = require('../controllers/ficha.controller')

const router = Router()

router.get('/', listFichas)

module.exports = router
