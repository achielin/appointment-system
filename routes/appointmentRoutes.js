const express = require('express')
const router = express.Router()

const {bookAppointment, getMyAppointments} = require('../controllers/appointmentController')
const {protect,authorize} = require('../middleware/authMiddleware')


router.post('/',protect,authorize('customer'),bookAppointment)
router.get('/my',protect, getMyAppointments)

module.exports = router