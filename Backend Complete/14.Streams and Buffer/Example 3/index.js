const express = require("express");
const fs = require("fs");

const app = express();

app.get("/", (req, res) => {
  const readStream = fs.createReadStream("bigFile.txt", {
    encoding: "utf-8",
    highWaterMark: 16,
  });

  const writeStream = fs.createWriteStream("output.txt");

  
  readStream.pipe(writeStream);

  readStream.on("open", () => {
    console.log(" Started streaming from bigFile.txt...");
  });


  // readStream.on("data",(chunks)=>{
  //   console.log("Data is Receving in chunks")
  // })


  
  readStream.on("end", () => {
    console.log(" Finished writing to output.txt.");
    res.send("File copied to output.txt using pipe!");
  });

  readStream.on("error", (err) => {
    console.error(" Error reading:", err);
    res.status(500).send("Error reading file");
  });

  writeStream.on("error", (err) => {
    console.error(" Error writing:", err);
  });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
