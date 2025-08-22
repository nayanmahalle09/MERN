import React from "react";

function App(){

   
    
    function interval(){
         let value =1;
        const id=setInterval(()=>{
           const add=(value)=>value+1 //returns 2
        //    value=add(value);
            console.log(add(value)); //	Returns 2, but doesn’t update value
        },1000)
    }

    interval();


}

export default App;