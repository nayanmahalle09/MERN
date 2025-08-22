import { useState,useEffect} from 'react'
function App() {
  const [count, setCount] = useState(0);
  const[total,setTotal]=useState(1);

  useEffect(()=>{
    alert("I will run every time when count/total is updated")
    console.log("I am in first Function")

    return(()=>{
      alert("Count is unmounted from the UI")
      console.log("I am in clean-up function")
    })
  },[count]);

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
