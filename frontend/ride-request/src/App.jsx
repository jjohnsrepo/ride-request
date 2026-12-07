import { useEffect, useState } from 'react'
import './App.css'
import Home from './Pages/HomePage'
import Login from './Pages/LoginPage'
import Logout from './Pages/LogoutPage'

function App() {
  const [user, setUser] = useState(undefined)
  const [loggedOut, setLoggedOut] = useState(
    () => window.location.pathname === '/logout',
  )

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
    setLoggedOut(true)
    window.history.pushState({}, '', '/logout')
  }

  function login(loggedInUser) {
    setUser(loggedInUser)
    setLoggedOut(false)
    window.history.replaceState({}, '', '/')
  }

  if (user === undefined) {
    return <p>Loading...</p>
  }

  if (loggedOut) {
    return <Logout />
  }

  return (
    <div className={'mainpage'}>
      {user ? <Home user={user} onLogout={logout} /> : <Login onLogin={login} />}
    </div>
  )
}

export default App
