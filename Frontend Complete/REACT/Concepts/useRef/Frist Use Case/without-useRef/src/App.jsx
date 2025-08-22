import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0);
  let value=1;

function handleClicks(){
  value=value+1;
  console.log("Value is:",value);
  setCount(count+1);
}

  return (
    <div>
   <button onClick={handleClicks}>Increment</button>
   <p>Count is:{count}</p>
   <p>Value is:{value}</p>
   </div>
  )
}

export default App
