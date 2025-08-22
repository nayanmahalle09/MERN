const fs = require("fs");

fs.mkdirSync("folder1",{recursive:true})

fs.rmdirSync("folder1")