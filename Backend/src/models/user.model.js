const mongoose=require('mongoose');

const userSChema=new mongoose.Schema({
    username:{
        type:String,
        unique:[true,"username already taken"],
        required:true
    },
    email:{
        type:String,
        unique:[true,"account already exist with this email address"],
        required:true
    },

    password:{
        type:String,
        required:true
    }
})


const userModel=new mongoose.model("user",userSChema);

module.exports=userModel