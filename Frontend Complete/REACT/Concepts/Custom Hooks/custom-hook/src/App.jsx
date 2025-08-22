
import React from "react";
import useCustomHook from "./useCustomHook"; 

function App() {
  const { count, increment, decrement, reset } = useCustomHook(5); 
  

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={increment}> Increment</button>
      <button onClick={decrement}> Decrement</button>
      <button onClick={reset}> Reset</button>
    </div>
  );
}

export default App;
