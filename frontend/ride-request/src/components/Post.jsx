export default function Post({ post }) {
  return (
    <article>
      <header>
        <strong>{post.user?.username ?? `User ${post.userId}`}</strong>
        <span>{new Date(post.createdAt).toLocaleString()}</span>
      </header>
      <h2>
        {post.start_location} to {post.end_location}
      </h2>
      <p>{post.body}</p>
    </article>
  )
}
