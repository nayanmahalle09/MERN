import { useState } from "react";

function Component() {
    const [count, setCount] = useState(0);   // Slot 0
    const [name, setName] = useState('Nayan'); // Slot 1
  
    return <div>Hello {name}, count: {count}</div>;
  }
  
export default Component;