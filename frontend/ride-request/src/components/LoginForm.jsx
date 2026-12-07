import { useState } from "react"
import "./LoginForm.css"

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
      <div className={'mainPage'}>
        <h1 className={'font'}>Welcome to RideRequest</h1>

        <form className={'loginForm'} onSubmit={handleSubmit}>

          {isSignup && (
              <div className="formDiv">
                <label htmlFor={"username"} className={"formLabel font"}>Username: </label>
                <input type="username" id={'username'} className={'usernameBox font'} value={username} placeholder="Username"
                       onChange={(event) => setUsername(event.target.value)} />
              </div>
          )}

          <div className="formDiv font">
            <label htmlFor={"email"} className={"formLabel font"}>Email: </label>
            <input  type="email" id={'email'} className={'emailBox font'} value={email} placeholder="example@dotcom"
                   onChange={(event) => setEmail(event.target.value)} />
          </div>


          <div className="formDiv font">
            <label htmlFor={"password"} className={"formLabel font"}>Password: </label>
            <input  type="password" id={'password'} className={'passwordBox font'} value={password}
                   onChange={(event) => setPassword(event.target.value)} />
          </div>

          <button className={'submitButton font'} type="submit" disabled={isSubmitting}>
            {isSignup ? "Sign Up" : "Login"}
          </button>

          <button className={'signUpButton font'} type="button" onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? "Already have an account? Sign in" : "Don't have an account? Sign up"}
          </button>

        </form>
      </div>
  )
}
