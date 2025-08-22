
import React,{ useState } from 'react'
import Input from "./components/Input"

function App() {
  const [name, setName] = useState("")

  return (
    <>
      <Input name={name} setName={setName}/>
      <Input  name={name} setName={setName}/>
    </>
  )
}

export default App;
