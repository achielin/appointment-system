const express = require('express')
const router = express.Router()

const {assignService} = require('../controllers/providerController')
const {protect,authorize} = require('../middleware/authMiddleware')

router.post('/assign',protect,authorize('admin'),assignService)

module.exports = router