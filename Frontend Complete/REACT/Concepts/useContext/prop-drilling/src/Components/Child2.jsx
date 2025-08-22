import React from 'react'
import Child3 from "./Child3"

const Child2 = (props) => {
  return (
    <>
      <Child3 username={props.username}/>
    </>
  )
}

export default Child2;
