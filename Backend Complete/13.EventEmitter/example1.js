
const EventEmitter=require("events")
const emitter= new EventEmitter

emitter.on("greet",()=>{
    console.log("Hello Nayan")
})

emitter.on("greet",()=>{
    console.log("Hello Aditya")
})

emitter.emit("greet")
emitter.emit("greet")