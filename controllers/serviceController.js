const {Service} = require('../models')

exports.createService = async (req ,res) =>{
    try{
        const {name,description} = req.body

        const service = await Service.create({
            name,
            description,
            createdBy: req.user.id
        })
        res.status(201).json(service)
    }catch(error){
        res.status(500).json({error:error.message})
    }
}

exports.getServices = async (req,res) =>{
    try{
        const services = await Service.findAll()
        res.json(services)
    }catch(error){
        res.status(500).json({error: error.message})
    }
}