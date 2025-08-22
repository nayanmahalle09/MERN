import { useState } from 'react';
import Child from './Child';

function Parent() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Nayan");

  function handleIncrement() {
    setCount(count + 1);
  }

  function changeName() {
    setName(name === "Nayan" ? "Aditya" : "Nayan");
  }

  return (
    <div>
      <button onClick={handleIncrement}>Increment Count</button>
      <button onClick={changeName}>Change Name</button>
      <p>Count is: {count}</p>
      <Child name={name} />
    </div>
  );
}

export default Parent;
