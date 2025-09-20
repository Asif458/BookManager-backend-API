const mongoose = require("mongoose")

const bookMarkSchema = new mongoose.Schema({
    title:String,
    url:String,
    category:String
}, {timestamps:true})

module.exports =  mongoose.model("Bookmark",bookMarkSchema)