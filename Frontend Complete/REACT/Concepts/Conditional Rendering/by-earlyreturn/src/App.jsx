import { useState } from 'react';
import LoginBtn from './Components/LoginBtn';
import LogoutBtn from './Components/LogoutBtn';

function App() {
  const [isLoggedIn, setLoggedIn] = useState(false);

  // Early return if not logged in
  if (!isLoggedIn) {
    return <LoginBtn set={setLoggedIn} />;
  }

  // Otherwise show logout
  return <LogoutBtn set={setLoggedIn} />;
}

export default App;
