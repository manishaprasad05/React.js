import { Suspense,lazy } from 'react'
import Fruits from './Fruits';
import './App.css'

function App() {

  return (
    <div>
     <Suspense fallback={<div>Loading.....</div>}>

        <Fruits></Fruits>
</Suspense>
      </div>
      
  );
}

export default App
