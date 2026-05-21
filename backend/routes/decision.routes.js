const { Router } = require('express')
const { listDecisions, saveDecision } = require('../controllers/decision.controller')

const router = Router()

router.get('/', listDecisions)
router.post('/', saveDecision)

module.exports = router
