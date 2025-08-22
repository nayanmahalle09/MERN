const fs=require("fs");
fs.writeFileSync("./file1.txt","Sync File")
fs.writeFile("./file2.txt","Async File",(err)=>{
    console.log(err)
})


