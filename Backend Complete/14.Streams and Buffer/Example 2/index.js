const express = require("express");
const fs = require("fs");

const app = express();

app.get("/", (req, res) => {
 
  const readStream = fs.createReadStream("bigFile.txt", {
    encoding: "utf-8",
    highWaterMark: 24, 
  });

  readStream.on("data", (chunk) => {
    console.log("---- New Chunk ----");
    console.log(chunk); 
    res.write(chunk);
  });

  readStream.on("end", () => {
    res.end("Done reading file in 16KB chunks");
  });

  readStream.on("error", (err) => {
    console.error("Error:", err);
    res.status(500).send("Error reading file.");
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
