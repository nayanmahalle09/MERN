import React, { useContext } from 'react'
import { UserContext } from '../App'

const Child3 = () => {
    const username=useContext(UserContext)
  return (
    <>
    <h1>  {username}</h1>
    
    </>
  )
}

export default Child3
