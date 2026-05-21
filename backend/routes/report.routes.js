const { Router } = require('express')
const { listReports, saveReport } = require('../controllers/report.controller')

const router = Router()

router.get('/', listReports)
router.post('/', saveReport)

module.exports = router
