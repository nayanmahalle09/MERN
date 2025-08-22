const express=require("express")
const app=express()
app.use(express.json())

app.use((req,res,next)=>{
    req.name="Nayan"
    console.log("Middleware 1")
    console.log(req.name)
    next()
})

app.use((req,res,next)=>{
    req.name="Aditya"
    console.log("Middleware 2")
     console.log(req.name)
    next()
    
})

app.use((req,res,next)=>{
    req.name="Arun"
    console.log("Middleware 3")
     console.log(req.name)
    next()
})

app.get("/",(req,res)=>{
   res.send(req.name)
})


app.listen(4000,()=>{
    console.log("Server Started")
})