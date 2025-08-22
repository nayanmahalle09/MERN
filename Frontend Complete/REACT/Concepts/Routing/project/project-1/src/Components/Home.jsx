import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate=useNavigate();

    function handleClicks(){
        navigate("/About")
    }
  return (
    <div style={{padding:"1rem"}}>
      Home
      <button style={{padding:"0.2rem",margin:"2rem"}} onClick={handleClicks}>Go to About Page</button>
    </div>
  )
}

export default Home
