const express = require('express')
require('dotenv').config();
const rateLimit = require('express-rate-limit')
const helmet = require('helmet')
const swaggerUi = require('swagger-ui-express')
const swaggerJsdoc = require('swagger-jsdoc')
const authRoutes = require('./routes/authRoutes')
const serviceRoutes = require('./routes/serviceRoutes')
const providerRoutes = require('./routes/providerRoutes')
const appointmentRoutes = require('./routes/appointmentRoutes')
const errorHandler = require('./utils/errorHandler')
const app = express()

app.use(express.json())
app.use(errorHandler)
app.use(helmet())

const apiLimiter = rateLimit({
    windowMs:15 * 60 * 1000,
    max:1000,
    message:'Too many requests,please try again later.'
})

const swaggerOptions = {
    definition:{
        openapi:'3.0.0',
        info:{
            title:'Appointment Management API',
            version:'1.0.0',
            description:'Backend API for appointment system'
        },
        servers:[
            {
                url:'http://localhost:5000'
            }
        ]
    },
    apis:['./routes/*js']
}

const swaggerSpec = swaggerJsdoc(swaggerOptions)

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
app.use('/api',apiLimiter)
app.use('/api/auth',authRoutes)
app.use('/api/services', serviceRoutes)
app.use('/api/providers',providerRoutes)
app.use('/api/appointments',appointmentRoutes)


app.get('/',(req,res)=>{
    res.send('App is running')
})

app.listen(5000,()=>{
    console.log('Server running on 5000')
})