/*
  - Displays a blog post preview using consistent styling.
  - Used by both the SSG and SSR pages. 
*/

export default function PostCard({ post }) {
  return (
    <li className="card">
      <h2 className="postTitle">{post.title}</h2>

      <p className="postContent">
        {post.description || "No description available."}
      </p>

      <p className="authorRow">
        By {post.user?.name || "Unknown"} • ❤️ {post.public_reactions_count ?? 0}
      </p>

      <a 
        className="actionLink" 
        href={post.url} 
        target="_blank" 
        rel="noreferrer"
      >
        Read on Dev.to →
      </a>
    </li>
  );
}