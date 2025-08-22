
import { UserContext } from '../App';
import { useContext } from 'react';

const Child2 = () => {

    const user=useContext(UserContext);

  return (
    <>
      {user.name}
    </>
  )
}

export default Child2;
