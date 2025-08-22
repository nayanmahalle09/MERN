const fs=require("fs")

fs.unlink("file1.txt",(err)=>{
    console.log(err)
})

fs.unlinkSync("file2.txt")
