import { useState, useEffect } from "react";

 function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);
     console.log("Effect Started")

   


    return(()=>{
       console.log("Cleanup Started")
       clearInterval(id)
    })
  }, [count]);

  return <h1>{count}</h1>;
}

export default App;