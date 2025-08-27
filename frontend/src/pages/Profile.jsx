import { useSelector } from 'react-redux'

export default function Profile() {
  const { user } = useSelector(s => s.auth)
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-semibold mb-2">Profile</h1>
      <div className="rounded-xl border p-4">
        <div><span className="opacity-70">Name:</span> {user?.name}</div>
        <div><span className="opacity-70">Email:</span> {user?.email}</div>
        <div><span className="opacity-70">Role:</span> {user?.role || 'user'}</div>
        <div><span className="opacity-70">ID:</span> {user?._id}</div>
      </div>
    </div>
  )
}
