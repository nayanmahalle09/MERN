import { useCallback, useState } from 'react';
import Child from "./Child";

function Parent() {
  const [count, setCount] = useState(0);

  const Increment = useCallback(() => {
    setCount(prev => prev + 1);
  }, [count]);

  return (
    <div>
      <button onClick={Increment}>Increment</button>
      <p>Count is: {count}</p>
      <Child Increment={Increment} />
    </div>
  );
}

export default Parent;
