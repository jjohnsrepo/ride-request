import { useState } from "react"
import './post.css'

export default function Post({
  post,
  currentUser,
  onToggleStatus,
  isUpdating,
}) {
  const [showComments, setShowComments] = useState(false)
  const [comments, setComments] = useState(null)
  const [commentsLoading, setCommentsLoading] = useState(false)
  const [commentsError, setCommentsError] = useState("")
  const [commentBody, setCommentBody] = useState("")
  const [postingComment, setPostingComment] = useState(false)

  const isOwner = post.userId === currentUser?.id
  const actionLabel = post.status ? "Mark unresolved" : "Mark resolved"

  async function loadComments() {
    setCommentsLoading(true)
    setCommentsError("")

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/posts/${post.id}/comments`,
      )
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(data.error ?? "Could not load comments")
      }
      setComments(data)
    } catch (err) {
      setCommentsError(
        err instanceof Error ? err.message : "Could not load comments",
      )
    } finally {
      setCommentsLoading(false)
    }
  }

  function toggleComments() {
    const next = !showComments
    setShowComments(next)
    if (next && comments === null) {
      loadComments()
    }
  }

  async function addComment(event) {
    event.preventDefault()
    setPostingComment(true)
    setCommentsError("")

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/posts/${post.id}/comments`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ body: commentBody.trim() }),
        },
      )
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(data.error ?? "Could not add comment")
      }
      setComments((current) => [
        ...(current ?? []),
        {
          ...data,
          user: { id: currentUser.id, username: currentUser.username },
        },
      ])
      setCommentBody("")
    } catch (err) {
      setCommentsError(
        err instanceof Error ? err.message : "Could not add comment",
      )
    } finally {
      setPostingComment(false)
    }
  }

  return (
    <div className="post">
      <div className="post_header">
          <strong className={'userTitle'}>
            {post.user?.username ?? `User ${post.userId}`}
            {isOwner && " (you)"}
          </strong>
          <span className={'dateString'}>{new Date(post.createdAt).toLocaleString(undefined, {
            dateStyle: "short",
            timeStyle: "short",
          })}
          </span>
        <div>
        <span className={"statusTitle "}>{post.status ? "Resolved" : "Open"}</span>
        {isOwner && (
          <button
            type="button"
            onClick={() => onToggleStatus(post)}
            disabled={isUpdating}
          >
            {isUpdating ? "Saving..." : actionLabel}
          </button>
        )}
        </div>
      </div>
      <h2 className={'locateString'}>
        {post.start_location} to {post.end_location}
      </h2>
      <p className={'postBlog'}>{post.body}</p>
      <footer>
        <button className={'toggleComs'} type="button" onClick={toggleComments}>
          {showComments
            ? "Hide comments"
            : comments
              ? `View comments (${comments.length})`
              : "View comments"}
        </button>
      </footer>

      {showComments && (
        <section className="comments">
          {commentsLoading && <p className={'font'}>Loading comments...</p>}
          {commentsError && <p>{commentsError}</p>}
          {comments?.length === 0 && <p className={'font'}>No comments yet.</p>}
          {comments?.map((comment) => (
            <p className="comment font" key={comment.id}>
              <strong>
                {comment.user?.username ?? `User ${comment.userId}`}
              </strong>{" "}
              <span>{new Date(post.createdAt).toLocaleString(undefined, {
                dateStyle: "short",
                timeStyle: "short",
              })}
              </span>
              <br />
              {comment.body}
            </p>
          ))}

          <form className="comment-form" onSubmit={addComment}>
            <input
                className={'font'}
                type="text"
                placeholder="Write a comment"
                value={commentBody}
                onChange={(event) => {
                  setCommentBody(event.target.value)
                  setCommentsError("")
                }}
            />
            <button
                className={'submitComment'}
                type="submit"
                disabled={postingComment || commentBody.trim() === ""}
            >
              {postingComment ? "Posting..." : "Comment"}
            </button>
          </form>
        </section>
      )}
    </div>
  )
}
