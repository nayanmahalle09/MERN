import React from "react";

function LoginBtn({ setLoggedIn }) {
  return <button onClick={() => setLoggedIn(true)}>Login</button>;
}

export default LoginBtn;
