import express from 'express'
import cors from 'cors'
import authrout from './routes/authroute.js'
import productrout from './routes/product.js'
const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use('/api/v1',authrout)
app.use('/uploads', express.static('uploads'));
app.use('/api/v1/product',productrout)


export default app