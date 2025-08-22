import { useState } from 'react';
import TimerComponent from './TimerComponent';

function App() {
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div>
      <button onClick={() => setShowTimer(!showTimer)}>
        {showTimer ? "Stop Timer (Unmount)" : "Start Timer"}
      </button>

      {showTimer && <TimerComponent />}
    </div>
  );
}

export default App;
