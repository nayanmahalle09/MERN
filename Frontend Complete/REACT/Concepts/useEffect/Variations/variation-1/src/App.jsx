import { use, useEffect, useState } from 'react'


function App() {
 
  const[count,setCount]=useState(0);

  useEffect(()=>{
    alert("I will run on each render");
    console.log("Logged");
  })

  function handleClick(){
    setCount(count+1);
  }


  return(
    <div>
      <button onClick={handleClick}>Click Me</button>
      <br />
      <br />
      Count is:{count};



    </div>
  )
 
}

export default App
