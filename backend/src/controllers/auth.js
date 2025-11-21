import Admin from '../models/admin.js'
import bcrypt from 'bcrypt'
import generatetoken from "../utils/generatetoken.js";
const register=async(req,res)=>{
    try{
        const{email,password}=req.body
        if(!email || !password)
        {
            return res.status(404).json({
                message:"required all fields"
            })
        }
        const existed=await Admin.findOne({email})
        if(existed)
        {
           return res.status(404).json({
                message:"user is already exists"
            })
        }
        const hashfun=await bcrypt.hash(password,10)
        const admin=await Admin.create({
            email,
            password:hashfun
        })
        
        res.status(202).json({
            message:"you registered successfully",
            id:admin._id,
            email:admin.email
        })
        

    }
    catch(error)
    {
      res.status(404).json({
        message:error.message
      })
    }

}
const login=async(req,res)=>{
    try
    { 
        const{email,password}=req.body
        if(!email || !password)
        {
            return res.status(404).json({
                message:"all fields required"
            })
        }
        const admin=await Admin.findOne({email})
        const ismatch=await bcrypt.compare(password,admin.password)
        if(!ismatch)
        {
            return res.status(404).json({
                message:"not users find"
            })
        }
        res.status(202).json({
            message:"login successfully",
             id:admin._id,
            email:admin.email,
            token:generatetoken(admin._id),
            
            
        })
     
    }

    catch(error)
    {
     res.status(404).json({
        message:error.message
     })
    }
}
export {
    register,
    login
}