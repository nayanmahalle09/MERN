import { useMemo, useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function expensiveTask(num) {
    for (let i = 1; i <= 100000000; i++) {}
    return num * 2;
  }

  function handleClicks() {
    setCount((count) => count + 1);
  }

  const double = useMemo(() => {
    return expensiveTask(4); // ✅ return the result
  }, []); // runs only once because dependencies are []

  return (
    <div>
      <button onClick={handleClicks}>Increment</button>
      <h1>Count is: {count}</h1>
      <h1>Double is: {double}</h1>
    </div>
  );
}

export default App;
