import mongoose from 'mongoose'
const connect=async()=>{
    try{
        const connectioninst=await mongoose.connect(`${process.env.MONGODB_URI}/${process.env.DB_NAME}`)
        console.log(`mongo db connected to ${connectioninst.connection.host}`)

    }
    catch(error){
        console.log(`mongo db not connected ${error}`)

    }
}
export default connect