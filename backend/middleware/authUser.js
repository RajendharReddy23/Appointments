import jwt from 'jsonwebtoken'


const authUser = async(req,res,next)=>{
    try{
        const token = req.headers.atoken || req.headers.authorization?.split(' ')[1] || req.headers.token;
        if(!token){
            return res.json({success:false,message:"No Token"})
        }           
        const varifyToken = jwt.verify(token,process.env.JWT_SECRET)
        
        if (!req.body) {
            req.body = {};
        }
        req.body.userId = varifyToken.id;
        next();

    }catch(error){
        console.log(error)
        return res.json({success:false,message:"Internal Server Error"})
    }
}

export default authUser;