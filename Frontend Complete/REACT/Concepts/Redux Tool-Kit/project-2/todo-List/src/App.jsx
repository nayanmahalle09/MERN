import { useState } from 'react'
import Addtodo from './components/Addtodo'
import Todos from './components/Todos'


function App() {

  return (
    <div>
    <h1>Todo-List</h1>
     <Addtodo/>
    <Todos/>
  
    </div>
  )
}

export default App
