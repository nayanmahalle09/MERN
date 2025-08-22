// App.js
import { createContext, useState, useEffect, useRef } from "react";
import Child1 from "./Components/Child1";

// Use different names to avoid conflict
const User = createContext();
const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState("light");
  const username = "Nayan";
  const div = useRef();

  useEffect(() => {
    
      div.current.style.backgroundColor=theme==="light"?"gray":"beige";
    
  }, [theme]); // add dependency

  return (
    <div ref={div} style={{ minHeight: "100vh", padding: "20px" }}>
      <User.Provider value={username}>
        <ThemeContext.Provider value={{ theme, setTheme }}>
          <Child1 />
        </ThemeContext.Provider>
      </User.Provider>
    </div>
  );
}

export default App;
export { User, ThemeContext };
