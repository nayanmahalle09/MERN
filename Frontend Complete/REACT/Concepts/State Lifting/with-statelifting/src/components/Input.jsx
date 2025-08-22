import React,{ useState } from 'react'

function Input(props){
    return(
        <div>
            <input

            type='text'
            placeholder='Enter Your Name'
            value={props.name}
            onChange={(event)=>props.setName(event.target.value)}
    

            > 
            </input>

            <p>Your Name is {props.name}</p>

        </div>
    )

}

export default Input;