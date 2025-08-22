require("dotenv").config()
const express = require("express");
const app = express();
const port=process.env.PORT || 3000

app.route("/")
  .get((req, res) => {
    res.send("<h2> Homepage </h2>");
  });

app.route("/about")
  .get((req, res) => {
    res.send("<h1>About</h1>");
  });


app.get("/Contact",(req,res)=>{
    res.send("<h1> Conatct Nayan Mahalle <h1/>")
})

app.listen(port, () => {
  console.log("Server Started");
});
