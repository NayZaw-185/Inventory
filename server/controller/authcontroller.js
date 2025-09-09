import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../model/User.js';

const login=async(req,res)=>
{
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email});
        if(!user)
        {
            res.status(401).json({success:false,message:"User not exist"});
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch)
        {
            res.status(401).json({success:false,message:"Invalid credentials"});
        }
        const token=jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:"1hr"});
        return res.status(200).json({success:true,message:"Log in Successfully",token,user:{id:user._id,name:user.name,email:user.email,address:user.address,role:user.role}});
    }
    catch(error)
    {
        res.status(500).json({success:false,message:"Internal server error",error:error.message});
    }
}
export default login;