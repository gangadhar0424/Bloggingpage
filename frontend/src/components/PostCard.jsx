import { Link } from 'react-router-dom'

export default function PostCard({ post }) {
  return (
    <article className="rounded-xl border bg-white dark:bg-gray-900 p-4 shadow-sm hover:shadow transition">
      <Link to={`/post/${post._id}`} className="block">
        <h3 className="text-lg font-semibold">{post.title}</h3>
        <p className="mt-2 line-clamp-3 opacity-80">{post.excerpt || post.summary || post.content?.slice(0,150)}</p>
        <div className="mt-3 text-xs opacity-60 flex gap-2">
          <span>{new Date(post.createdAt || post.created_at || Date.now()).toLocaleDateString()}</span>
          {post.author?.name && <span>• {post.author.name}</span>}
        </div>
      </Link>
    </article>
  )
}
