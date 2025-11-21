import app from './app.js'
import connect from './config/index.js'
import dotenv from 'dotenv'
dotenv.config()
connect()
.then(()=>{
    app.listen(process.env.PORT||7000,()=>{
        try{ 
            console.log(`server connected at ${process.env.PORT}`)

        }
       catch(error){
        console.log(`mongo db not connected`)

       }
    })
})