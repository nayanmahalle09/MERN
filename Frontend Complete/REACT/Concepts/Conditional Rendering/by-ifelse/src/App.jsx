import { useState } from 'react';
import LoginBtn from './components/LoginBtn';
import LogoutBtn from './components/LogoutBtn';

function App() {
  const [isLoggedIn, setLoggedIn] = useState(true);

  if (isLoggedIn) {
    return <LogoutBtn setLoggedIn={setLoggedIn} />;
  } else {
    return <LoginBtn setLoggedIn={setLoggedIn} />;
  }
}

export default App;
