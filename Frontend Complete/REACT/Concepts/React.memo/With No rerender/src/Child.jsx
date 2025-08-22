import React from 'react'

const Child = () => {
    console.log("Child rendered here....")
  return (
    <div>
        I am Child
    </div>
  )
}

export default React.memo(Child);
