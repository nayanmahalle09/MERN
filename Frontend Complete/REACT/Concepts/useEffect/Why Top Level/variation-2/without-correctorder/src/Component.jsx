import {useState} from "react";

function Component(){
        const [name, setName] = useState('Nayan');
      
        if (Math.random() > 0.5) {
          const [count, setCount] = useState(0); 
          console.log(count);
        }
      
        return <div>Hello {name}</div>;
      }

export default Component;