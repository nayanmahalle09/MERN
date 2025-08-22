import { useState,createContext } from 'react'
import Child1 from "./Components/Child1"
import "./App.css"

const userContext=createContext();
const themeContext=createContext();

function App() {

  const[user, setUser] = useState({name:"Nayan"});
   const [theme, setTheme] = useState("light");

  return (
    <userContext.Provider value={user}>
        {/* <themeContext.Provider value={{theme,setTheme}}> */}
          <themeContext.Provider value={{theme:theme,setTheme:setTheme}}>

        <div id='container' style={{backgroundColor:theme==="light"?"gray":"beige"}}>

        <Child1/>

        </div>

        </themeContext.Provider>
    </userContext.Provider>
    
       
  )
}

export default App;
export{userContext};
export {themeContext};
