
import React from 'react'
import Child1 from "./Components/Child1"

const App = () => {
  const username="Nayan";
  return (
    <div>
        <Child1 username={username}/>
    </div>
  )
}

export default App;
