import React from "react";
import { useState,useRef } from "react";
let id;



function App(){


    const[time,setTime]=useState(0);
    

    function startTimer(){
        id= setInterval(()=>{
            setTime(time=>time+1);
        },1000)
    }

    function stopTimer(){
        clearInterval(id);
        id=0;
    }

    function resetTimer(){
        stopTimer();
        setTime(0);
    }
   
    return(
        <div>
       <h1> StopWatch:{time}</h1>
        <br />
        <br />

        <button onClick={startTimer}>Start Timer</button>
        <br />
        <br />
        <button onClick={stopTimer}>Stop Timer</button>
        <br />
        <br />
         <button onClick={resetTimer}>Reset Timer</button>

        </div>
    )
    
}

export default App;