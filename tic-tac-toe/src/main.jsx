import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import TicTacToe from './Components/TicTacToe/TicTacToe.jsx'
import './Components/TicTacToe/TicTacToe.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TicTacToe/>
  </StrictMode>,
)
