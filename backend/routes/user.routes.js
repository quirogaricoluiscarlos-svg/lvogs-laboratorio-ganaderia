const { Router } = require('express')
const { createUser, listUsers } = require('../controllers/user.controller')

const router = Router()

router.get('/', listUsers)
router.post('/', createUser)

module.exports = router
