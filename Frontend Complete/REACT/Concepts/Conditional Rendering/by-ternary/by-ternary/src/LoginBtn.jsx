import React from "react";

function LoginBtn(props){
    return(
        <button onClick={()=>{props.set(false)}} >Login</button>
    )
}

export default LoginBtn ;