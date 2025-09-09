import mongoose from "mongoose";

const Userschema=new mongoose.Schema({
    name:{type:String},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true}, 
    address:{type:String},
    role:{type:String,default:"customer",enum:['admin','customer']},  
})
const User=mongoose.model("User",Userschema);
export default User;