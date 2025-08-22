import { useState,useEffect} from 'react'
function App() {
  const [count, setCount] = useState(0);
  const[total,setTotal]=useState(1);

  useEffect(()=>{
    alert("I will run every time when count/total is updated")
  },[count,total]);

  function handleCount(){
    setCount(count+1);
  }

  function handleTotal(){
    setTotal(total+1);
  }

  return (
    <div>
      <button onClick={handleCount}>Update Count:{count}</button>
      <br />
      <br />
      <button onClick={handleTotal}>Update Total:{total}</button>
    </div>
    
  )
}

export default App
