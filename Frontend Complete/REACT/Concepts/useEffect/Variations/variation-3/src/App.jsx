import { useEffect } from 'react';
import { useState } from 'react'


function App() {
  const [count, setCount] = useState(0);
  
  useEffect(()=>{
    alert("I will run on first render occurs and after every time before count is updated ");
    console.log("Logged");
  },[count]);

  function handleClick(){
    setCount(count+1);
  }

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
      <br />
      <br />
      Count is:{count}
    </div>
  )
}

export default App;
