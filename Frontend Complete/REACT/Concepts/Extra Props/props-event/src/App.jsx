import React, { useState } from 'react';
import Counter from './Counter';

function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    console.log("Clicked! Count is:", count);
    setCount(count + 1);
  }

  return (
    <>
      <Counter handleClicks={handleClick} text="Click Me">
        <h1>{count}</h1>
      </Counter>
    </>
  );
}

export default App;
