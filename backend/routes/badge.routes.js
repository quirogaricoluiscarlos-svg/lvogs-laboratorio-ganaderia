const { Router } = require('express')
const { listBadges, saveBadges } = require('../controllers/badge.controller')

const router = Router()

router.get('/', listBadges)
router.post('/', saveBadges)

module.exports = router
