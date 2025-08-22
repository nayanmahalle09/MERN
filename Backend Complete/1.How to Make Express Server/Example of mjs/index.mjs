import { config } from "dotenv";
config()

import express from "express"
const app =express()

const port=process.env.PORT || 3000

app.get("/",(req,res)=>{
    res.send("<h1> HomePage </h1>")
})


app.listen(port,()=>{
    console.log(`Server listening on PORT :${port}`)
})