function App() {
  function handleStart() {
    const id = setInterval(() => {
      console.log("Running...");
    }, 1000);

    console.log("Interval ID is:", id); // 👈 this proves setInterval returns something
  }

  return (
    <div>
      <button onClick={handleStart}>Start Interval</button>
    </div>
  );
}

export default App;
