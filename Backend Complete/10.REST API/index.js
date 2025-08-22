
const express = require("express");
const app = express();
const fs = require("fs");

app.use(express.urlencoded({ extended: true }));


const usersData = fs.readFileSync("data.txt", "utf-8");
const users = JSON.parse(usersData);

app.get("/", (req, res) => {
    res.send("<h1> HOMEPAGE </h1>");
});

app.get("/api/users", (req, res) => {
    res.json(users);
});

// HTML view route using map
app.get("/users", (req, res) => {
    const html = `
        <h1>All Users</h1>
        <ul>
            ${users.map(user => `
                <li><strong>ID:</strong> ${user.id}</li>
                <li><strong>Name:</strong> ${user.name}</li>
                <li><strong>Email:</strong> ${user.email}</li>
                <li><strong>Age:</strong> ${user.age}</li>
                <li><strong>City:</strong> ${user.city}</li>
                <hr/>
            `).join("")}
        </ul>
    `;
    res.send(html);
});

app.route("/api/users/:id")

.get((req, res) => {

    const id=Number(req.params.id);
    const user=users.find(user=>user.id === id);
    res.json(user)
})


.delete((req,res)=>{
    
    const id=Number(req.params.id);
    const user=users.find(user=>user.id===id)
    const updatedUsers = users.filter(user => user.id !== id);

    fs.writeFileSync("data.txt",JSON.stringify(updatedUsers),"utf8")

    users.length=0;
    users.push(...updatedUsers)
    
})


.put((req, res) => {
  const id = Number(req.params.id);

  const updatedUsers = users.map(user => {
    if (user.id === id) {
      return {
        id,
        name: req.body.name,
        email: req.body.email,
        age: Number(req.body.age),
        city: req.body.city
      };
    }
    return user;
  });

  fs.writeFileSync("data.txt", JSON.stringify(updatedUsers), "utf8");

  users.length = 0;
  users.push(...updatedUsers);

  res.json({ message: "User updated successfully" });
})



.patch((req, res) => {
  const id = Number(req.params.id);

  const updatedUsers = users.map(user => {
    if (user.id === id) {
      return {
        ...user,
        ...req.body,
        age: req.body.age ? Number(req.body.age) : user.age,
        id 
      };
    }
    return user;
  });

  fs.writeFileSync("data.txt", JSON.stringify(updatedUsers), "utf8");

  users.length = 0;
  users.push(...updatedUsers);

  res.json({ message: "User partially updated successfully" });
});



app.post("/api/users", (req, res) => {
    const body = req.body;

    const newUser = {
        ...body,
        id: users.length + 1,
        age: Number(body.age)  
    };

    users.push(newUser);

   
    fs.writeFileSync("data.txt", JSON.stringify(users), "utf-8");

    res.send("User added successfully!");
});



app.listen(4000, () => {
    console.log("Server is Listening on port 4000");
});
