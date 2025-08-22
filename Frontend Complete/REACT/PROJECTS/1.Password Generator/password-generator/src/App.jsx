import { useState, useEffect, useRef } from "react";
import React from "react";
import './App.css';

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordReference = useRef(null);

  function passwordGenerator() {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "12345678";
    if (charAllowed) str += "@#$%^&*()`></:";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }

  
  useEffect(() => {
    passwordGenerator();
  }, [numberAllowed, length, charAllowed]);


  function copyPasswordToClipboard() {
    passwordReference.current?.select();
    window.navigator.clipboard.writeText(password);
  
  }

  return (
    <div className="main-container">
      <div className="top-section">
        <input
          type="text"
          value={password}
          placeholder="Your Password"
          className="password-input"
          readOnly
          ref={passwordReference}
        />

        <button className="copy-button" onClick={copyPasswordToClipboard}>
          Copy
        </button>
      </div>

      <div className="bottom-section">
        <input
          type="range"
          min={8}
          max={50}
          id="Range"
          value={length}
          className="range-slider"
          onChange={(e) => {
            setLength(Number(e.target.value));
          }}
        />
        <label htmlFor="Range" className="range-label">Length: {length}</label>

        <div>
          <input
            type="checkbox"
            checked={numberAllowed}
            id="CheckBox1"
            className="checkbox"
            onChange={() => setNumberAllowed(prev => !prev)}
          />
          <label htmlFor="CheckBox1" className="checkbox-label">Numbers</label>
        </div>

        <div>
          <input
            type="checkbox"
            checked={charAllowed}
            id="CheckBox2"
            className="checkbox"
            onChange={() => setCharAllowed(prev => !prev)}
          />
          <label htmlFor="CheckBox2" className="checkbox-label">Characters</label>
        </div>
      </div>
    </div>
  );
}

export default App;
