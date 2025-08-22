const path=require("path")
console.log(`\n Directory Name: ${__dirname} \n \n File Name: ${__filename}\n`)


const filepath1=path.join(__dirname,"public","index.html")

console.log(` path.join: ${filepath1} \n`)

const filepath2=path.resolve(__dirname,"public","index.html")

console.log(` path.resolve: ${filepath2} \n`)

const file = path.basename("/users/nayan/project/index.html");
console.log(file);


console.log(path.extname("style.css"));     
console.log(path.extname("index.html"));    


console.log(path.dirname("/users/nayan/project/index.html"));


