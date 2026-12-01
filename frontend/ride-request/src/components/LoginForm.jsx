import { useState } from "react"

export default function LoginForm({ onLogin, onCreateAccount }) {
  const [isSignup, setIsSignup] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    if (isSignup) {
      onCreateAccount()
    } else {
      onLogin()
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{isSignup ? "Sign Up" : "Login"}</h2>

      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" />
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" />
      </div>

      <button type="submit">{isSignup ? "Sign Up" : "Login"}</button>

      <p>
        {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
        <button type="button" onClick={() => setIsSignup(!isSignup)}>
          {isSignup ? "Sign in" : "Sign up"}
        </button>
      </p>
    </form>
  )
}
