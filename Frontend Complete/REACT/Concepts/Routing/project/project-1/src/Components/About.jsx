import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {

      const navigate=useNavigate();
    
        function handleClicks(){
            navigate("/Contact");
        }


  return (
    <div style={{padding:"1rem"}}>
      About
      <button style={{padding:"0.2rem",margin:"2rem"}} onClick={handleClicks}>Go to Contact Page</button>
    </div>
  )

}

export default About
