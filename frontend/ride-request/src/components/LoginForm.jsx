import { useState } from "react"
import Navbar from "./Navbar.jsx";
import Logout from "../Pages/Logoutpage.jsx";

export default function LoginForm({ onLogin, onCreateAccount, isSubmitting }) {
  const [isSignup, setIsSignup] = useState(false)
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  function handleSubmit(event) {
    event.preventDefault()

    if (isSignup) {
      onCreateAccount(username.trim(), email.trim(), password)
    } else {
      onLogin(email.trim(), password)
    }
  }

  return (
      <>
    <form onSubmit={handleSubmit}>
      <h2>{isSignup ? "Sign Up" : "Login"}</h2>

      {isSignup && (
        <label>
          Username
          <input
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </label>
      )}

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>

      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>

      <button type="submit" disabled={isSubmitting}>
        {isSignup ? "Sign Up" : "Login"}
      </button>

      <button type="button" onClick={() => setIsSignup(!isSignup)}>
        {isSignup ? "Already have an account? Sign in" : "Don't have an account? Sign up"}
      </button>
    </form>

      </>
  )
}
