
const express = require("express");
const fs = require("fs");
const app = express();


app.use(express.json())


app.use((req,res,next)=>{
    req.name="Modified Name"
    console.log("Middleware 1")
    console.log(req.name)
    next()
})

app.use((req,res,next)=>{
    console.log("Middleware 2")
    
    console.log(req.name)
    next()
})


app.use((req,res,next)=>{

    fs.appendFile("log.txt",`\n ${Date.now()}-${req.method}-${req.url}`,(err)=>{
          if (err) throw err;
        console.log("Content added!");
        next()
    })
})


app.route("/users")
   


.get((req, res) => {
  const usersData = fs.readFileSync("data.txt", "utf-8");
  const users = JSON.parse(usersData); 
  res.json(users);
})

.post((req,res)=>{
    const usersData=fs.readFileSync("data.txt","utf-8");
     const users = JSON.parse(usersData); 

     const newUser={...req.body,

        id:users.length+1,
        name:req.body.name,
        age:Number(req.body.age)
     };


     users.push(newUser)

    fs.writeFileSync("data.txt", JSON.stringify(users), "utf-8");

    res.json({ message: "User added successfully", user: newUser });

 
   
})

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
