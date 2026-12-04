import Feed from "../components/Feed"
import Navbar from "../components/Navbar"

export default function Home({ user, onLogout }) {
  return (
    <>
      <Navbar username={user.username} onLogout={onLogout} />
      <Feed currentUser={user} />
    </>
  )
}
