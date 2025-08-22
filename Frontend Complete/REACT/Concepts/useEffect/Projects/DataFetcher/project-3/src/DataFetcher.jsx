import { useState,useEffect } from 'react'


function DataFetcher() {
  const [data, setData] = useState([]);
  const [loading,setLoading]=useState(true);

 useEffect(()=>{
  fetch("https://jsonplaceholder.typicode.com/posts")
        .then(response=>response.json())
        .then(data=>{
              setData(data)
              setLoading(false)
        });
 },[]);



 return (
  <div>
      
       {loading ? (<h1>Loading....</h1>):
       
      (
        <ul>
            <li key={data.id}>
                {data.id}--------{data.title}
            </li>
        </ul>
      )
       
       
       }
      
  </div>
 )

}

export default DataFetcher;
