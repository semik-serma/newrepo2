import express, { Router } from 'express'
import { connectdb } from './src/config/db.js'
import { router } from './src/route/authroute.js'

const app=express()
app.use(express.json())
app.use('/',router)
connectdb()
app.listen(2000,()=>{
    console.log("server is running on port 2000")
})