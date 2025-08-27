import PostCard from './PostCard'

export default function PostList({ items }) {
  if (!items?.length) return <div className="py-10 text-center opacity-60">No posts yet.</div>
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map(p => <PostCard key={p._id} post={p} />)}
    </div>
  )
}
