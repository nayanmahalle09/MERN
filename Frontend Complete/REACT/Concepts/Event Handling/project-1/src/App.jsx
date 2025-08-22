import { useState } from 'react';
import ColorSwitch from './ColorSwtich';

export default function App() {
const [clicks, setClicks] = useState(0);

function handleClickOutside() {
setClicks(c=>c + 1);
}

function getRandomLightColor() {
let r = 150 + Math.round(100 * Math.random());
let g = 150 + Math.round(100 * Math.random());
let b = 150 + Math.round(100 * Math.random());
return `rgb(${r}, ${g}, ${b})`;
}

function handleChangeColor() {
let myDiv =document.getElementById("mydiv");
myDiv.style.backgroundColor = getRandomLightColor();
}

return (
<div id="mydiv" 
style={{ width: '100%', height: '100%',border:"2px solid black" }}
 onClick={handleClickOutside}> 
 <ColorSwitch onChangeColor={handleChangeColor} />
 <br /> 
 <br /> 
 <h2>Clicks on the page: {clicks}</h2> 
 </div>
);
}  
