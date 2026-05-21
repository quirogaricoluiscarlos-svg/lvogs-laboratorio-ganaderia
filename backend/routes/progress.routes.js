const { Router } = require('express')
const { listProgress, saveProgress } = require('../controllers/progress.controller')

const router = Router()

router.get('/', listProgress)
router.post('/', saveProgress)

module.exports = router
