import { useState } from 'react';
import './App.css';

function App() {
  const [color, setColor] = useState("white"); 

  function changeColor(color) {
    setColor(color);
  }

  return (
    <div className='div'
    style={{backgroundColor:color}}>
      <button
        className='green'
        onClick={() => changeColor('green')}
        style={{"background-color":"green"}}
      >
        Green
      </button>

      <button
        className='red'
        onClick={() => changeColor('red')}
        style={{backgroundColor:"red"}}
      >
        Red
      </button>

      <button
        className='black'
        onClick={() => changeColor('black')}
        style={{backgroundColor:"grey"}}
      >
        Black
      </button>
    </div>
  );
}

export default App;
