import { Suspense,lazy } from 'react'
import './App.css'
const Fruits2=lazy(()=>import('./Fruits2'));
function App() {

  return (
    <div>
     <Suspense fallback={<div> Lazy Loading.....</div>}>

        <Fruits2></Fruits2>
</Suspense>
      </div>
      
  );
}

export default App
