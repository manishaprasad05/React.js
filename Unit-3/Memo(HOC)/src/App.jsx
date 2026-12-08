import { useState } from 'react'
import MovieCard from './MovieCard.jsx'
function App() {
  const [count,setCount]=useState(0);
  return (
    <>
        <h2>Parent counter:{count}</h2>
        <button onClick={()=>setCount(count+1)}>
          Increase Counter
        </button>
        {/* This Component will not re-render when the button is clicked..*/}
        <MovieCard title="Inception" releasedyear={1994}>
          </MovieCard>
    </>
  )
}
export default App
