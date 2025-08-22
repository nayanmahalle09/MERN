// App.js
import React from "react";
import InputBox from "./components/InputBox";

function App() {
  return (
    <div>
      <h1>Without State Lifting</h1>
      <InputBox />
      <InputBox />

    </div>
  );
}

export default App;
