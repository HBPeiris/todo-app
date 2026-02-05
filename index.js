const express=require("express")
const cors=require("cors")
require("dotenv").config()

//const sessionConfig = require("./config/session")
//const authRoutes = require("./routes/authRoutes")
//const todoRoutes = require("./routes/todoRoutes")

const app= express()
app.use(cors())
app.use(express.json())

//app.use(sessionConfig)
//app.use("/auth",authRoutes)
//app.use("/todo",todoRoutes)
console.log("hello")
app.listen(5000,()=>console.log("Server Running"))