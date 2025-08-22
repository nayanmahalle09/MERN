import { useState, useEffect } from 'react';
import axios from "axios";
import './App.css';

function App() {
  const [jokes, setJoke] = useState([])

  useEffect(() => {
  axios.get("/api/jokes")
    .then((response) => {
      console.log("Response type:", typeof response.data);
      console.log("Full response:", response);       // For debugging
      console.log("Actual jokes:", response.data);   // The real content
      setJoke(response.data);
    })
    .catch((err) => {
      console.log("Error:", err);
    });
}, []);

  return (
    <>
      <h1>Nayan First FullStack Project</h1>
      <p>Jokes Available: {jokes.length}</p>
      {
        jokes.map((joke) => (
          <div key={joke.id}>
            <h3>{joke.title}</h3>
            <h4>{joke.content}</h4>
          </div>
        ))
      }
    </>
  )
}

export default App;
