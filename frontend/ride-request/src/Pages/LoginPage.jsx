import { useState } from "react"
import LoginForm from "../components/LoginForm"
import "./loginPage.css"
import logo from '../components/rideShareAppLogo.png';

export default function LoginPage({ onLogin }) {
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function login(email, password) {
    setError("")
    setIsSubmitting(true)

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        setError(data.error ?? "Login failed")
        return
      }

      onLogin(data)
    } catch {
      setError("Could not reach the server")
    } finally {
      setIsSubmitting(false)
    }
  }

  async function createAccount(username, email, password) {
    setError("")
    setIsSubmitting(true)

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
        credentials: "include",
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        setError(data.error ?? "Could not create account")
        return
      }

      await login(email, password)
    } catch {
      setError("Could not reach the server")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <div className={'loginLogo'}>
        <img  className={'logo'} src={logo} alt="Ride Share App Logo" />
      </div>
      <LoginForm
        onLogin={login}
        onCreateAccount={createAccount}
        isSubmitting={isSubmitting}
      />
      {error && <p className={'error'}>{error}</p>}

    </>
  )
}
