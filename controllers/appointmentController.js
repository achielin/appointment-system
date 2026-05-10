const {Appointment,Availability,Service} = require('../models')
const {Op} = require('sequelize')
const {validationResult} = require('express-validator')

exports.bookAppointment = async (req,res) =>{
    const errors = validationResult(req)

    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()})
    }
    try{
        const {providerId,serviceId,date,startTime,endTime} = req.body

        const slot = await Availability.findOne({
            where:{
                providerId,
                date,
                startTime,
                endTime
            }
        })

        if(!slot){
            return res.status(400).json({
                message:'Selected time slot is not available'
            })
        }

        const existingAppointment = await Appointment.findOne({
            where:{
                providerId,
                date,
                status:'booked',
                startTime:{
                    [require('sequelize').Op.lt]:endTime
                },
                endTime:{
                    [require('sequelize').Op.gt]:startTime
                }
            }
        })

        if(existingAppointment){
            return res.status(400).json({
                message:'Time slot is already booked'
            })
        }

        const appointment = await Appointment.create({
            customerId:req.user.id,
            providerId,
            serviceId,
            date,
            startTime,
            endTime
        })

        res.status(201).json(appointments)
    }catch(error){
        res.status(500).json({error:error.message})
    }
}

exports.getMyAppointments = async (req, res) =>{
    try{
        let whereClause = {}

        if(req.user.role === 'customer'){
            whereClause.customerId = req.user.id
        }

        if(req.user.role === 'provider'){
            whereClause.providerId = req.user.id
        }

        const appointments = await Appointment.findAll({
            where:whereClause
        })

        res.json(appointments)
        
    }catch(error){
        res.status(500).json({error: error.message})
    }
}

