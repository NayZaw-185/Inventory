import bcrypt from 'bcrypt';
import User from './model/User.js';
import connectDB from './db/connection.js';
const register=async () => {
    try{
        connectDB();
        const hashPassword = await bcrypt.hash('admin', 10);
        const newUser=new User({
            name:"admin",
            email:"admin@example.com",
            password:hashPassword,
            address:"123 Admin St",
            role:"admin"
        })
        await newUser.save();
        console.log("Admin user created successfully");
    }
    catch(error){
            console.log(error);
    }
}
register();
