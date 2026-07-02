import jwt from 'jsonwebtoken'


const authAdmin = async(req,res,next)=>{
    try{
        const token = req.headers.atoken || req.headers.authorization?.split(' ')[1] || req.headers.token;
        if(!token){
            return res.json({success:false,message:"No Token"})
        }           
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        
        if(decodedToken.role !== 'admin'){
            return res.json({success:false,message:"Invalid Token"})
        }else{
            next();
        }

    }catch(error){
        console.log(error)
        return res.json({success:false,message:"Internal Server Error"})
    }
}

export default authAdmin;