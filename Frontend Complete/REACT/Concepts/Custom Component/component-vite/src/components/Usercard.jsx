import React from "react";
import "./Usercard.css"
import nayanpic from "../assets/1.jpg"


const UserCard=()=>{
    return(
        <div className="user-container">
            <p id="user-name">
                Nayan Mahalle
            </p>
            <img src={nayanpic} alt="" id="user-img" />
            <p id="user-desc">
                Description Of Nayan Mahalle
            </p>
        </div>
    )
}

export default UserCard;