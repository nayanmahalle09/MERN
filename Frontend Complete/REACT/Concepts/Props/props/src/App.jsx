import React from "react";
import Card from "./card/Card"
import "./App.css"
import thugesh from "./assets/thugesh.jpg"
import shreeman from "./assets/shreeman.jpg"

function App(){
  return (
    <div className="container">
      <Card name="Thugesh" desc="He is the roaster" img={thugesh} style={{"background-color":"azure"}}/>
      <Card name="Shreeman Legend" desc="He is the Gamer" img={shreeman}
       style={{"backgroundColor":"aquamarine"}}/>
    </div>

  )
}

export default App;