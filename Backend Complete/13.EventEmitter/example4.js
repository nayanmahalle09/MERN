const EventEmitter=require("events")
const emitter=new EventEmitter;

emitter.on("login",(arg)=>{
    console.log(`${arg.username} is logged in! and He is ${arg.prof}`)
})

emitter.emit("login",{
    username:"Nayan",
    prof:"Mern stack Developer"
})