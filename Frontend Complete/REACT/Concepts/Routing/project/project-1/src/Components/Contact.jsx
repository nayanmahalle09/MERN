import React from 'react'
import { useNavigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';

const Contact = () => {
     const navigate=useNavigate();

    function handleClicks(){
        navigate("/")
    }

    function renderNayan(){
        navigate("/contact/Nayan")
    }

     function renderAditya(){
        navigate("/contact/Aditya")
    }

  return (
   
   <div style={{padding:"1rem"}}>
      Contact
      <button style={{padding:"0.2rem",margin:"2rem"}} onClick={handleClicks}>Go to Home Page</button>

      <button onClick={renderNayan}>Contact Nayan</button>
      <button onClick={renderAditya}>Contact Aditya</button>

      <Outlet/>
    </div>
  )
}

export default Contact
