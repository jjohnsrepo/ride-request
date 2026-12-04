export default function Post({
  post,
  currentUser,
  onToggleStatus,
  isUpdating,
}) {
  const isOwner = post.userId === currentUser?.id
  const actionLabel = post.status ? "Mark unresolved" : "Mark resolved"

  return (
    <div>
      <div>
        <strong>
          {post.user?.username ?? `User ${post.userId}`}
          {isOwner && " (you)"}
        </strong>
        <span>{new Date(post.createdAt).toLocaleString()}</span>
      </div>
      <h2>
        {post.start_location} to {post.end_location}
      </h2>
      <p>{post.body}</p>
      <footer>
        <span>{post.status ? "Resolved" : "Open"}</span>
        {isOwner && (
          <button
            type="button"
            onClick={() => onToggleStatus(post)}
            disabled={isUpdating}
          >
            {isUpdating ? "Saving..." : actionLabel}
          </button>
        )}
      </footer>
    </div>
  )
}
