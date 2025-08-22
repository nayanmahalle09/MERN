const express = require("express");
const fs = require("fs");

const app = express();

app.get("/", (req, res) => {
    const readStream = fs.createReadStream("bigFile.txt", "utf-8");


    readStream.on('data', (chunk) => {
        res.write(chunk);
        console.log(chunk.length)
    });

    readStream.on('end', () => {
        console.log('Finished reading the file.');
        res.end();  
    });

    readStream.on('error', (err) => {
        console.error('Error reading file:', err);
        res.status(500).send("Error reading file");
    });
});

app.listen(5001, () => {
    console.log("Server is listening on port 5001");
});
