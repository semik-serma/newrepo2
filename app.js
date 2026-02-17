import express from 'express'
import { connectdb } from './src/config/db.js'

const app=express()
app.use(express.json())
connectdb()
app.listen(2000,()=>{
    console.log("server is running on port 2000")
})