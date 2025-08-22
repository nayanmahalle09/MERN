import { useState } from "react";
import "./Counter.css"

function Counter(){
    const[count,setCount]=useState(0);
return(
    <div id="counter-container">
        <p id="text">You have clicked {count} times</p>
        <button id="button" 
        
        onClick={()=>{setCount(count+1)}}


        
        
        >Click me </button>
    </div>
)
}

export default Counter;