// Child2.js
import React, { useContext } from 'react';
import { User, ThemeContext } from '../App';

const Child2 = () => {
  const username = useContext(User);
  const { theme, setTheme } = useContext(ThemeContext);

  function toggleTheme() {
    if (theme === "light") {
      setTheme("beige");
    } else {
      setTheme("light");
    }
  }

  return (
    <div>
      <h1>I am {username}</h1>
      <button onClick={toggleTheme}>Change Theme</button>
    </div>
  );
};

export default Child2;
