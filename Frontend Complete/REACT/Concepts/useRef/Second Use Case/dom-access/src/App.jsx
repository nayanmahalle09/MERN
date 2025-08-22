import {useState,useEffect,useRef} from "react";

function App(){
  const[count,setCount]=useState(0);
  let value=useRef(0);

  let BtnRef=useRef();
  console.log(BtnRef);

  function handleClicks(){
    value.current=value.current+1;
    console.log("Value is",value.current);
    setCount(count+1);
  }

  useEffect(() => {
    console.log("Me firse render ho gaya hu");
     console.log(BtnRef);
  })
  
  function changeColor(){
    BtnRef.current.style.background="red";
  }


  return(
    <div>
      <button ref={BtnRef} onClick={handleClicks}>
        Increment
      </button>
      <br />
      <br />
      <button onClick={changeColor}>Change Color of the first Button</button>
      <br />
      <br />
      <div>
        Count is:{count}
      </div>
    </div>
      )
}

export default App;
