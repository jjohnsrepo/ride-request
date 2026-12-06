import { useEffect, useState } from "react"
import Post from "./Post"
import CreatePost from "./CreatePost"

export default function Feed({ currentUser }) {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [statusError, setStatusError] = useState("")
  const [updatingId, setUpdatingId] = useState(null)
  const [refreshKey, setRefreshKey] = useState(0)
  const [showCreate, setShowCreate] = useState(false)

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
    setShowCreate(false)
    setError("")
    setLoading(true)
    setRefreshKey((key) => key + 1)
  }

  async function toggleStatus(post) {
    setUpdatingId(post.id)
    setStatusError("")

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/posts/${post.id}/status`,
        {
          method: "PUT",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: !post.status }),
        },
      )
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(data.error ?? "Could not update status")
      }

      setPosts((current) =>
        current.map((item) =>
          item.id === post.id ? { ...item, status: data.status } : item,
        ),
      )
    } catch (err) {
      setStatusError(
        err instanceof Error ? err.message : "Could not update status",
      )
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <>
      <div className="feed-header">
        <button type="button" onClick={() => setShowCreate(true)}>
          Create Post
        </button>
      </div>

      {showCreate && (
        <div className="modal" onClick={() => setShowCreate(false)}>
          <div
            className="modal-box"
            onClick={(event) => event.stopPropagation()}
          >
            <CreatePost
              onCreated={handleCreated}
              onCancel={() => setShowCreate(false)}
            />
          </div>
        </div>
      )}

      {loading && <p>Loading posts...</p>}
      {error && <p>{error}</p>}
      {statusError && <p>{statusError}</p>}
      {!loading && !error && posts.length === 0 && <p>No posts yet.</p>}

      {!loading &&
        !error &&
        posts.map((post) => (
          <Post
            key={post.id}
            post={post}
            currentUser={currentUser}
            onToggleStatus={toggleStatus}
            isUpdating={updatingId === post.id}
          />
        ))}
    </>
  )
}
