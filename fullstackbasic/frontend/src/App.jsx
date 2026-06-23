import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [jokes, setJokes] = useState([])
  useEffect(()=>{
   axios.get('/jokes')
   .then((Response)=>{
    
    setJokes(Response.data)
    
   })
  },[])

  
   
  

  return (
    <>
     <h1>chai aur code</h1>

     <h2> jokes: {jokes.length} </h2>
          
     <div>
     {jokes.map((joke)=> (
       <div key={joke.id}>
         <div>
         <h1>{joke.title}</h1>

          {joke.content}
         </div>

       </div>
      ))}
  </div>
    </>
  )
}

export default App
