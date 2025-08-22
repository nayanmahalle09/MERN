const fs=require("fs")

fs.readFile("file1.txt","utf-8",(err,data)=>{
    if(err) throw err;
    console.log(data)
})


const data=fs.readFileSync("file2.txt","utf-8")
console.log(data)