import { useState } from 'react'
import './App.css'
import Home from './Pages/HomePage'
import Login from './Pages/LoginPage'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  function login() {
    setIsAuthenticated(true)
  }

  return (
    <>
      {isAuthenticated ? <Home /> : <Login onLogin={login} />}
    </>
  )
}

export default App
