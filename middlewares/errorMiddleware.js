const erroHandler = (err,req,res,next)=>{
     console.error("error occurers")
     res.json(500).json({message:err.message})
}

module.exports =  erroHandler