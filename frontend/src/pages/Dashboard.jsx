import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchMyPosts, deletePost } from '../features/posts/postSlice'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const dispatch = useDispatch()
  const { items } = useSelector(s => s.posts)

  useEffect(() => { dispatch(fetchMyPosts()) }, [dispatch])

  const remove = (id) => {
    if (confirm('Delete this post?')) dispatch(deletePost(id))
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">My Posts</h1>
        <Link to="/create" className="px-3 py-2 rounded bg-indigo-600 text-white">New Post</Link>
      </div>
      <div className="space-y-2">
        {items.map(p => (
          <div key={p._id} className="flex items-center justify-between rounded border p-3">
            <div className="truncate">
              <Link to={`/post/${p._id}`} className="font-medium hover:underline">{p.title}</Link>
              <div className="text-xs opacity-70">{new Date(p.createdAt || p.created_at).toLocaleString()}</div>
            </div>
            <div className="flex gap-2">
              <Link to={`/edit/${p._id}`} className="px-3 py-1 rounded border">Edit</Link>
              <button onClick={() => remove(p._id)} className="px-3 py-1 rounded border">Delete</button>
            </div>
          </div>
        ))}
        {!items.length && <div className="opacity-60 text-center py-10">No posts yet.</div>}
      </div>
    </div>
  )
}
