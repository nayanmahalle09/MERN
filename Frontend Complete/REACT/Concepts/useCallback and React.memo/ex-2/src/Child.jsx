import React from 'react'
import { memo } from 'react'

const Child = ({NameChange,name}) => {
    console.log("Child is rendered")
   
  return (
    <div>
        <button onClick={NameChange}> Change Name</button>
        <p>My Name is {name}</p>
    </div>
  )
}

export default React.memo(Child);
