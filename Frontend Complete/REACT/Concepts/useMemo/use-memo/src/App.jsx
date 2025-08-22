import React from "react";
import { useState,useMemo } from "react";

function App(){

  const[count,setCount]=useState(0);
  const[input,setInput]=useState("");

  function expensiveTasks(input){
      console.log("I am inside the Expensive Task")


      for(let i=1;i<=100000000;i++) {}
       return input*2;
  }

  const double=useMemo(()=>{
    if(input==="") return 0;
    
   return expensiveTasks(input)
  },[input])

  

  function Increment(){
    setCount(count=> count +1)
  }

  return(
    <div>
      <button onClick={Increment}>Increment</button>
     <h2>Count is:{count}</h2>
     <input type="number"
     placeholder="Enter the Number"
     value={input}
     onChange={(e)=>setInput(e.target.value)} />
     <h2>Double is :{double}</h2>

    </div>
  )


}

export default App;


