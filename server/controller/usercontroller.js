// import Category from "../model/Category.js";
import User from "../model/User.js";
import bcrypt from 'bcrypt'
const addUser = async (req, res) => {
  try {
    const { name,email,password,address,role } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: "User name is required" });
    }

    const existingUser = await User.findOne({email});
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }
    const hashpassword=await bcrypt.hash(password,10)

    const newUser = new User({
      name,
      email,
      password:hashpassword,
      address,
      role
    });

    await newUser.save();

    return res.status(201).json({
      success: true,
      message: "User added successfully",
      User: newUser,
    });
  } catch (error) {
    console.error("Error adding category:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const getUsers =async (req, res) => {
    try {
        const Users = await User.find(); 
        return res.status(200).json({success:true, data:Users});          
    }
     catch (error) {
        console.error("Error fetching categories:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }  
    
};
const getUser =async(req,res)=>{
  try {
    const userId=req.user._id;
    const user=await User.findById(userId).select(`-password`);
    if(!user)
    {
      return res.status(404).json({success:false,message:"User Not Found"});
    }
    return res.status(200).json({success:true,user})
    
  } catch (error) {
    console.log(error)
    return res.status(500).json({success:false,message:"Server error in getting user Profile"});
  }
}
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const existingUser = await User.findByIdAndDelete(id);
    if (!existingUser) {
        return res.status(404).json({ success: false, message: "User not found" });
  }
  await User.findByIdAndDelete(id);
  return res.status(200).json({ success: true, message: "User deleted successfully" });

}
catch(error)
{
  console.error("Error deleting User", error);
  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}
}
const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name, email, address, password } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    user.name = name || user.name;
    user.email = email || user.email;
    user.address = address || user.address;
    if (password) user.password = password; // hash before save if needed

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({
      success: false,
      message: "Server error while updating profile",
    });
  }
};


export { addUser,getUsers,deleteUser,getUser,updateUserProfile}
