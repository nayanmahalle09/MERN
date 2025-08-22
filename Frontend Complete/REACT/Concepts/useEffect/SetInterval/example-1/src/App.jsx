function App(){
  let count = 0;

const intervalId = setInterval(() => {
  count++;
  console.log("Count:", count);

  if (count === 5) {
    clearInterval(intervalId); // stops after 5 times
    console.log("Stopped!");
  }
}, 1000);

}

export default App;