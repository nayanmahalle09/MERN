import { useState } from 'react'
import LoginBtn from './LoginBtn';
import LogoutBtn from './LogoutBtn';

function App() {
  const [isLoggedIn, setLoggedIn] = useState(true);

  return(
 (isLoggedIn)
 ?< LoginBtn set={setLoggedIn} />
 :<LogoutBtn set={setLoggedIn}></LogoutBtn>

  );
}

export default App
