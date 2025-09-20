const mongoose =  require("mongoose")

const connectDB = async(req,res)=>{
    try{
    await mongoose.connect("mongodb://localhost:27017/local")
    console.log("db connected")
    }catch{
        console.log(" db connection error")
    }
    
}

module.exports =  connectDB;
