const {ProviderService, User,Service} = require('../models')

exports.assignService = async (req , res) =>{
    try{
        const {providerId, serviceId} = req.body

        const provider = await User.findByPk(providerId)

        if(!provider || provider.role !== 'provider'){
            return res.status(400).json({message:'Invalid provider'})
        }

        const service = await Service.findByPk(serviceId)

        if(!service){
            return res.status(400).json({message:'Service not found'})
        }

        const assignment = await ProviderService.create({
            providerId,
            serviceId
        })

        res.status(201).json(assignment)
    }catch(error){
        res.status(500).json({error:error.message})
    }
}