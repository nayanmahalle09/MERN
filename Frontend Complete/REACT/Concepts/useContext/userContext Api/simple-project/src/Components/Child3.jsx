
import { userContext,themeContext } from "../App";
import { useContext } from "react";

function Child3(){
     const user =useContext(userContext);
     const {theme,setTheme}=useContext(themeContext);

     function toggleTheme(){
        if(theme==="light")
            setTheme("gray")
        else
            setTheme("light")
     }
    return(
        <div>
            <button onClick={toggleTheme}> Change Theme</button>
            <div>
                Data:{user.name}
            </div>
        </div>
       
    )
}

export default Child3;