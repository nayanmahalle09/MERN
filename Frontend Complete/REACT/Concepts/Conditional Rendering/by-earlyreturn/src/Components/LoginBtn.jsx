import React from "react";

function LoginBtn(props){
    return(
        <button onClick={()=>{props.set(true)}} >Login</button>
    )
}

export default LoginBtn ;