import jwt from 'jsonwebtoken'
const generatetoken=(adminid)=>{
    return jwt.sign({id:adminid},process.env.JWTSECRET,{
        expiresIn:"7d"
    })
}
export default generatetoken