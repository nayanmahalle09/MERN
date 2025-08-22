import { createContext} from 'react'
import Child1 from './Components/Child1';

const UserContext=createContext();

function App() {
  const username="Nayan";
  return (
    <>
    <UserContext.Provider value={username}>
      
      <Child1/>

    </UserContext.Provider>
    </>
  )
}

export default App;
export {UserContext};
