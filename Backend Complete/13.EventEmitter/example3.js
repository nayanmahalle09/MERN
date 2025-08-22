const EventEmitter=require("events")
const emitter=new EventEmitter;

emitter.on("login",(username,prof)=>{
    console.log(`${username} is logged in! and He is ${prof}`)
})

emitter.emit("login","Nayan","Mern Stack Developer")