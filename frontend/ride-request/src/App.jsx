import { useEffect, useState } from 'react'
import './App.css'
import Home from './Pages/HomePage'
import Login from './Pages/LoginPage'

function App() {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/me`, {
      credentials: 'include',
    })
      .then((response) => (response.ok ? response.json() : null))
      .then(setUser)
      .catch(() => setUser(null))
  }, [])

  async function logout() {
    await fetch(`${import.meta.env.VITE_API_URL}/api/logout`, {
      method: 'POST',
      credentials: 'include',
    })
    setUser(null)
  }

  if (user === undefined) {
    return <p>Loading...</p>
  }

  return (
    <>
      {user ? <Home user={user} onLogout={logout} /> : <Login onLogin={setUser} />}
    </>
  )
}

export default App
