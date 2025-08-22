const fs=require("fs")

fs.appendFile("file1.txt","\nI am Appended Content",(err)=>{
    console.log(err)
})

fs.appendFileSync("file2.txt","\nI am Appended Content")