import React from "react";
import { useState } from "react";

function App(){

  const[count,setCount]=useState(0);

  function expensiveTasks(num){
      console.log("I am inside the Expensive Task")


      for(let i=1;i<=1000000;i++) {}
       return num*2
  }

  const double=expensiveTasks(4);


  function Increment(){
    setCount(count=> count +1)
  }

  return(
    <div>
      <button onClick={Increment}>Increment</button>
     <h2>Count is:{count}</h2>
     <h2>Double is :{double}</h2>

    </div>
  )


}

export default App;


