import React, { useState, useCallback } from 'react';
import Child from './Child';

function Parent() {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState('light');

  console.log("🧑‍🦱 Parent rendered");

  // const toggleTheme = useCallback(() => {
  //   setTheme(prev => prev === 'light' ? 'dark' : 'light');
  // }, [theme]);


   const toggleTheme=useCallback(()=>{
    setTheme(
    theme=>{
      if(theme==="light")
        return "dark"

      else
        return "light"
    }
  )
  },[theme])
  

  return (
    <div
  style={{
    background: theme === 'light' ? '#fff' : '#333',
    color: theme === 'light' ? '#000' : '#fff',
    padding: '20px'
  }}
>

      <h2>Theme: {theme}</h2>
      <h3>Count: {count}</h3>
      <button onClick={() => setCount(prev => prev + 1)}>Increment Count</button>


      <Child onToggle={toggleTheme} />
    </div>
  );
}

export default Parent;
