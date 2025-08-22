const express=require("express")

const app=express()

app.get("/",(req,res)=>{
    res.send("<h1> HOMEPAGE </h1>")
})

app.get("/users",(req,res)=>{
    const user={name:"Nayan"}

    const html=`

    <html>
        <head>
             <title>User Page</title>
        </head>

        <body>
            <h1>
                 ${user.name}
            </h1>
         
            <p>This page was generated on the server</p>

        </body>
    </html>

    `

    res.send(html)
})



app.listen(5003,()=>{
    console.log("Server is listening")
})