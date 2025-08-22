
const express=require("express")
const app=express()
require("dotenv").config()
console.log("PORT from .env:", process.env.PORT);

const port=process.env.PORT || 3000
app.get("/",(req,res)=>{
    res.send("HomPage")
})

app.get("/login",(req,res)=>{
    res.send("Login Page")
})

app.listen(port,()=>{
    console.log(`Server is running on port: http://localhost:${port}`)
})