import React, { useState, useCallback } from 'react';
import Child from './Child';

function Parent() {
  const [count, setCount] = useState(0);

  console.log("Parent is rendered")
 
  const handleClick=useCallback(()=>{
    console.log("Child CLicked")
  },[])

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <p>Count is: {count}</p>
      <Child prop={handleClick} />
    </div>
  );
}

export default Parent;
