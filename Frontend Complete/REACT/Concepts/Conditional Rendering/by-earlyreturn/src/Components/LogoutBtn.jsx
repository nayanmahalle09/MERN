import React from "react";

function LogoutBtn(props){
    return(
        <button onClick={()=>{props.set(false)}} >Logout</button>
    )
}

export default LogoutBtn ;