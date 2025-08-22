// const express =require("express");
import express from "express"
const app=express();
const port=process.env.PORT || 4000;
import cors from "cors"
// app.use(cors({
//     origin:"http://localhost:5173"
// }));

const jokes=[{
    id:1,
    title:"JOKE 1",
    content:"Nayan Mahalle"
},
{
    id:2,
    title:"JOKE 2",
    content:"Naya Mahalle"
},
{
    id:3,
    title:"JOKE 3",
    content:"Nay Mahalle"
},
{
    id:4,
    title:"JOKE 4",
    content:"Na Mahalle"
},
{
    id:5,
    title:"JOKE 5",
    content:"N Mahalle"
}
]

app.get("/", (req,res)=>{
    res.send("<h1> HOMEPAGE </h1>")
})

app.get("/api/jokes",(req,res)=>{
    res.send(jokes)
})

app.listen(port,()=>{
    console.log(`Here is Your Link: http://localhost:${port}`)
})