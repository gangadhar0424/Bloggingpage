import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import PostEditor from '../components/PostEditor'
import { fetchPost, updatePost } from '../features/posts/postSlice'

export default function EditPost() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { current } = useSelector(s => s.posts)

  useEffect(() => { dispatch(fetchPost(id)) }, [dispatch, id])

  const handleUpdate = async (data) => {
    const action = await dispatch(updatePost({ id, data }))
    if (updatePost.fulfilled.match(action)) {
      navigate(`/post/${id}`)
    }
  }

  if (!current) return null

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-semibold mb-4">Edit Post</h1>
      <PostEditor initial={current} onSubmit={handleUpdate} submitText="Save changes" />
    </div>
  )
}
