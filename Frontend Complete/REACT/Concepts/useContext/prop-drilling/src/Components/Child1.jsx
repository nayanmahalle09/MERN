import React from 'react'
import Child2 from "./Child2"

const Child1 = (props) => {
  return (
    <>
        <Child2 username={props.username}/>
    </>
  )
}

export default Child1;
