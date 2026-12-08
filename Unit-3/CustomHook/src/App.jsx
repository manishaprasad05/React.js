import {useState} from "react"
import './App.css'
import useToggle from './useToggle.jsx'

function App() 
{
    const{isOn,toggle}=useToggle();
  return (
      <>
      <h1><u>Custom Hook</u></h1>
      <h2>status:{isOn?"ON":"OFF"}</h2>
      <button onClick={toggle}>
        {isOn?"Turn OFF":"Turn ON"}
      </button>
      </>
  )
}

export default App
