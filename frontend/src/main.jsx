import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Register from './components/Register.jsx'
import Login from './components/Login.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      <h1>Welcome to you media center</h1>
      <p>Please Log in or register to get started</p>
      <Login onAuth={(user) => console.log('Authenticated user:', user)} />
      <Register onAuth={(user) => console.log('Registered user:', user)} />
      
    </div>
  </StrictMode>,
)
