import { useState } from 'react'
import LoginBtn from './components/LoginBtn'
import LogoutBtn from './components/LogoutBtn'

function App() {
  const [isLoggedIn, setLoggedIn] = useState(true)

  return (
    
    <div>
      <h2>{isLoggedIn ? "Welcome!" : "Please log in."}</h2>

      {!isLoggedIn && <LoginBtn setLoggedIn={setLoggedIn} />}
      {isLoggedIn && <LogoutBtn setLoggedIn={setLoggedIn} />}
    </div>
  );
}

export default App
