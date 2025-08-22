import { useState,useEffect} from 'react'

function TimerComponent(){

    const[seconds,setSeconds]=useState(0);

    useEffect(()=>{
        console.log("setInterval Executed");
        const interval=setInterval(()=>{
            setSeconds(seconds => seconds +1);
        },1000)

        return  ()=>{
            console.log("I am in Clean up code");
            clearInterval(interval);
        
        }

    },[]);


    return(
        <div>

            <h1>Seconds:{seconds}</h1>
        </div>
    )

}


export default TimerComponent;
