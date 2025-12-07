import { StrictMode } from 'react'
import { createRoot, BrowserRouter } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CancerAwareness from './Pages/CancerAwareness.jsx'

createRoot(document.getElementById('root')).render(
  // <BrowserRouter>
    <CancerAwareness />
  // </BrowserRouter>,
)
