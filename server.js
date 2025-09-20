const express = require("express")
const app= express()
const erroHandlerMiddleware = require("./middlewares/errorMiddleware")
const loggerMiddleware = require("./middlewares/logger")
const connectDB = require("./config/db")

//route
const bookmarkRoutes = require("./routes/bookmarkRoutes");


//db connection
connectDB()

//middleware
app.use(express.json()) - //for parsing json body
app.use(loggerMiddleware)


app.use("/api/bookmark",bookmarkRoutes)

//error handling middleware

app.use(erroHandlerMiddleware)

app.listen(4000,()=>{
    console.log("server connected to port 5000")
})

