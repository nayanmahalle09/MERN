import Child2 from './Components/Child2';
import { createContext,useState } from 'react'


const UserContext=createContext();

const App = () => {
  const[user,setUser]=useState({name:"Nayan"});
  return (
    <div>
      <UserContext.Provider value={user}>

        <Child2/>

      </UserContext.Provider>
    </div>
  )
}

export default App;
export {UserContext};
