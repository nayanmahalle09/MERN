import { useState,useRef} from 'react'

function App(){
  const [count,setCount]=useState(0);
  let value=useRef(0);

  function handleClicks(){
    value.current=value.current+1;
    console.log("Value is :",value.current);
    setCount(count+1);
  }

  return(
  <div>
    <button onClick={handleClicks}>Increment</button>
    <br/>
    <p>
      Count:{count}
    </p>
     <h1>Value Count: {value.current}</h1>
  </div>
  )
}

export default App
