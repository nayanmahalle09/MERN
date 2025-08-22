import React from 'react'
import{useDispatch} from "react-redux"
import { addTodo } from '../features/todo/todoSlice'


function Addtodo(){

const dispatch=useDispatch();
const [input,setInput]=React.useState("")


const handleAdd=()=>{
    dispatch(addTodo(input))
    setInput("")
}

  return (
      <div style={{ padding: '20px' }}>
      <input
        type="text"
        placeholder="Enter a todo"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ padding: '8px', marginRight: '10px' }}
      />
      <button onClick={handleAdd} style={{ padding: '8px 12px' }}>
        Add Todo
      </button>
    </div>
  )
}

export default Addtodo
