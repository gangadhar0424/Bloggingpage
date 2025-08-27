import { useDispatch } from 'react-redux'
import PostEditor from '../components/PostEditor'
import { createPost } from '../features/posts/postSlice'
import { useNavigate } from 'react-router-dom'

export default function CreatePost() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleCreate = async (data) => {
    const action = await dispatch(createPost(data))
    if (createPost.fulfilled.match(action)) {
      const post = action.payload?.data || action.payload
      navigate(`/post/${post._id}`)
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-semibold mb-4">New Post</h1>
      <PostEditor onSubmit={handleCreate} submitText="Publish" />
    </div>
  )
}
