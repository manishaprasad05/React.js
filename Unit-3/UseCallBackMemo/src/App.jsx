import { useState,useCallback,memo } from 'react'
import './App.css'

  const IncrementButton=memo(({handleClick,buttonName})=>
  {
    console.log(`Child [${buttonName}]rendered`);
  
  return(
    <button onClick={handleClick}>Increment{buttonName}</button>
    );
  });
function App() {
  const [countA, setCountA] = useState(0)
  const [countB, setCountB] = useState(0)

  const IncrementA=()=>{
    setCountA((prev)=>prev+1);
  };
  const IncrementB=useCallback(()=>{
    setCountB((prev)=>prev+1);
  },[]);
  return (
    <>
      <div style={{padding:'20px',fontFamily:'sans-serif'}}>
        <h2>Passing Functions as Props Example</h2>
        <div>
          <p>Count A:{countA}</p>
          <IncrementButton handleClick={IncrementA} buttonName="A"/>
        </div>
        <div style={{marginTop:'20px'}}>
          <p>Count B:{countB}</p>
          {/* Pass optimized function as a props*/ }
          <IncrementButton handleClick={IncrementB} buttonName="B"/>
        </div>
        </div>
    </>
  )
}

export default App
