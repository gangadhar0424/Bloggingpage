import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { deletePost, fetchPost } from '../features/posts/postSlice'
import Loader from '../components/Loader'

export default function PostDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { current } = useSelector(s => s.posts)
  const { user } = useSelector(s => s.auth)

  useEffect(() => { dispatch(fetchPost(id)) }, [dispatch, id])

  if (!current) return <Loader />

  const canEdit = user && (user._id === current.author?._id || user.role === 'admin')

  const remove = async () => {
    const yes = confirm('Delete this post?')
    if (yes) {
      const action = await dispatch(deletePost(id))
      if (deletePost.fulfilled.match(action)) navigate('/')
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="prose dark:prose-invert">
        <h1>{current.title}</h1>
        <p className="opacity-70 text-sm">{new Date(current.createdAt || current.created_at || Date.now()).toLocaleString()}</p>
        <div className="not-prose my-4 flex gap-2">
          {canEdit && <Link to={`/edit/${id}`} className="px-3 py-1 rounded bg-indigo-600 text-white">Edit</Link>}
          {canEdit && <button onClick={remove} className="px-3 py-1 rounded border">Delete</button>}
        </div>
        <div className="mt-6 whitespace-pre-wrap">{current.content}</div>
      </div>
    </div>
  )
}
