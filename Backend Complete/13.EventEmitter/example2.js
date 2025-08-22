const EventEmitter=require("events")
const emitter=new EventEmitter;

emitter.on("login",(username)=>{
    console.log(`${username} is logged in!`)
})

emitter.emit("login","Nayan")