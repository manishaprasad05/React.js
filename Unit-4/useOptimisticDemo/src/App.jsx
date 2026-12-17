import { useState, useOptimistic,startTransition} from 'react'
import './App.css'

function App() {
  //actual like
  const [likes,setLikes]=useState(0);
  const [optimisticLikes,addOptimisticLikes]=useOptimistic(likes,(currentLikes,newLike)=>currentLikes+newLike)

  async function handleLike()
  {
    startTransition(async()=>{
      addOptimisticLikes(1);
      //delay
      await new Promise((resolve)=>setTimeout(resolve,2000));
      setLikes((prev)=>prev+1);
    });
  }
  return (
    <>
      <h1>Like Application</h1>
      <h2>Likes : {optimisticLikes}</h2>
      <div>
        <button onClick={handleLike}>❤️Like</button>
      </div>
    </>
  )
}

export default App
