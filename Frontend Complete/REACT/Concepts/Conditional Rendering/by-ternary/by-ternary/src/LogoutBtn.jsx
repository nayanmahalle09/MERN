import React from "react";

function LogoutBtn(props){
    return(
        <button onClick={()=>{props.set(true)}} >Logout</button>
    )
}

export default LogoutBtn ;