import { useState } from 'react'

export default function PostEditor({ initial = {}, onSubmit, onCancel, submitText='Publish' }) {
  const [title, setTitle] = useState(initial.title || '')
  const [content, setContent] = useState(initial.content || '')
  const [tags, setTags] = useState((initial.tags || []).join(', '))

  const handle = e => {
    e.preventDefault()
    onSubmit({ title, content, tags: tags.split(',').map(t=>t.trim()).filter(Boolean) })
  }

  return (
    <form onSubmit={handle} className="space-y-3">
      <input className="w-full rounded-lg border bg-transparent px-3 py-2" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
      <textarea className="w-full min-h-[200px] rounded-lg border bg-transparent px-3 py-2" placeholder="Write your post..." value={content} onChange={e=>setContent(e.target.value)} required />
      <input className="w-full rounded-lg border bg-transparent px-3 py-2" placeholder="tags (comma separated)" value={tags} onChange={e=>setTags(e.target.value)} />
      <div className="flex gap-2">
        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">{submitText}</button>
        {onCancel && <button type="button" onClick={onCancel} className="rounded-lg border px-4 py-2">Cancel</button>}
      </div>
    </form>
  )
}
