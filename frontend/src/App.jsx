import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {

  const [jokes, setjokes] = useState([])
  useEffect(()=>{
    axios.get('/api/jokes')
    .then((Response)=>{
      setjokes(Response.data)
      console.log(Response)
      console.log(Response.data)
    })
    .catch((error)=>{
      console.log(error)
    })
  }, [])
  return (
    <>
      <h1>hello world</h1>
      <h2>JOKES : {jokes.length}</h2>
      {jokes.map( (joke, index) =>(
        <div key={jokes.id}>
          <h3>{joke.content}</h3>
        </div>
      ))}  
    
    </>
  )
}

export default App
