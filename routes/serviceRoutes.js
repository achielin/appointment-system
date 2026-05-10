const express = require('express')
const router = express.Router()

const {createServices,getServices, createService} = require('../controllers/serviceController')
const {protect,authorize} = require('../middleware/authMiddleware')

router.post('/',protect, authorize('admin'), createService)
router.get('/', getServices)

module.exports = router