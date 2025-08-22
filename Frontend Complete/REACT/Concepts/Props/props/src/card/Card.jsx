import "./Card.css"
import React from "react"


function Card(props){
    console.log(props)
    
    return(
        <div  style={props.style} className ="user-container">
            <p id="user-name"> {props.name}</p>
            <img  className="img" src={props.img} alt="No image "/>
            <p id="user-desc"> {props.desc}</p>
        </div>
    )
};

export default Card;