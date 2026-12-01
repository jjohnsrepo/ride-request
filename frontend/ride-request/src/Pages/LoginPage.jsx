import LoginForm from "../components/LoginForm"

export default function LoginPage({ onLogin }) {

  function login() {
    // TODO: call the login API here, then call onLogin()
    onLogin()
  }

  function createAccount() {
    //Function to creatAccount
  }

  return (
    <>
      <h1>Welcome to RideRequest</h1>
      <LoginForm onLogin={login} onCreateAccount={createAccount} />

    </>
  )
}
