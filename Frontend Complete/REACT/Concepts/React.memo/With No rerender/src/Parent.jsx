import { useState } from 'react'
import Child from './Child';

function Parent() {
  const[count,setCount]=useState(0);

  function handleClicks(){
    setCount(count+1);
  }

  return(
    <div>
      <button onClick={handleClicks} >Increment</button>
      <p>Count is:{count}</p>
      <Child/>
    </div>

   
  )
}

export default Parent;

 