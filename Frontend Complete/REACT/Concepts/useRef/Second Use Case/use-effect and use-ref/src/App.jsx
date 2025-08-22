import { useEffect, useRef } from 'react';

function App() {
  const buttonRef = useRef(null);

  useEffect(() => {
    // This runs *after* the DOM has been painted
    console.log(buttonRef.current); // ✅ Real button element
  });

  return (
    <div>
      <button ref={buttonRef}>Click Me</button>
    </div>
  );
}

export default App;
