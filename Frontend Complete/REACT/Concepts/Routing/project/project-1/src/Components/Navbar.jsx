import { NavLink } from "react-router-dom";
import React from 'react'
import "./Navbar.css"

const Navbar = () => {
  return (
    <div>
     <ul>
        <li>
            <NavLink to="/">Home</NavLink>
        </li>

         <li>
            <NavLink to="/about">About</NavLink>
        </li>

         <li>
            <NavLink to="/contact">Contact</NavLink>
        </li>

     </ul>
    </div>
  )
}

export default Navbar
