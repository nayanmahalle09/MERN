import { useState,useEffect } from "react";

function LoggerComponent(){
    const[count,setCount]=useState(0);

    useEffect(()=>{
        console.log("Component rendered or count changed:",count);
    })

    function updateCount(){
        setCount(count+1);
    }



return(
    <div>
    <h1>Count:{count}</h1>
    <button onClick={updateCount}>Increment</button>
    </div>
)

}

export default LoggerComponent;