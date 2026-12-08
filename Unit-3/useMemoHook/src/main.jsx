import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Maxno from './Maxno.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Maxno />
  </StrictMode>,
)
