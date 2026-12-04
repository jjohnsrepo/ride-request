import { useEffect, useState } from "react"
import Post from "./Post"
import CreatePost from "./CreatePost"

export default function Feed() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let active = true

    async function loadPosts() {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/posts`, {
          credentials: "include",
        })
        if (!response.ok) {
          throw new Error("Could not load posts")
        }

        const allPosts = await response.json()
        if (!active) return

        setPosts(allPosts)
        setError("")
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Could not load posts")
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadPosts()

    return () => {
      active = false
    }
  }, [refreshKey])

  function handleCreated() {
    setError("")
    setLoading(true)
    setRefreshKey((key) => key + 1)
  }

  return (
    <>
      <CreatePost onCreated={handleCreated} />

      {loading && <p>Loading posts...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && posts.length === 0 && <p>No posts yet.</p>}

      {!loading &&
        !error &&
        posts.map((post) => <Post key={post.id} post={post} />)}
    </>
  )
}
