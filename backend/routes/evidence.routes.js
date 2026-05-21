const { Router } = require('express')
const { listEvidences, saveEvidence } = require('../controllers/evidence.controller')

const router = Router()

router.get('/', listEvidences)
router.post('/', saveEvidence)

module.exports = router
