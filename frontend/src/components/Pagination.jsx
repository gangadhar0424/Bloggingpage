export default function Pagination({ page, limit, total, onChange }) {
  const pages = Math.max(1, Math.ceil(total / limit))
  if (pages <= 1) return null
  const go = p => onChange(Math.min(Math.max(1, p), pages))
  return (
    <div className="flex gap-2 items-center justify-center my-6">
      <button className="px-3 py-1 border rounded" onClick={() => go(page-1)} disabled={page===1}>Prev</button>
      <span className="text-sm opacity-70">Page {page} of {pages}</span>
      <button className="px-3 py-1 border rounded" onClick={() => go(page+1)} disabled={page===pages}>Next</button>
    </div>
  )
}
