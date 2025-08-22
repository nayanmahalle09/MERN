import React from "react";
import { useState,useCallback} from "react";
import Child from "./Child"


function Parent(){
  const[count,setCount]=useState(0);
  const[name,setName]=useState("Nayan")


  function handleClicks(){
    setCount(count=>count+1);
  }

  const changeName=useCallback(()=>{
    setName(name=>name==="Nayan"?"Aditya":"Nayan");
  },[])


    console.log("Parent is rendered")

    return(
      <div>
      <button onClick={handleClicks}>Increment</button>
      <h3>Count is:{count}</h3>
      <Child NameChange={changeName} name={name}/>
      </div>
    )
  
}

export default Parent;