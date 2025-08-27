export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit?.() }} className="flex gap-2">
      <input value={value} onChange={e=>onChange(e.target.value)} className="w-full rounded-lg border bg-transparent px-3 py-2" placeholder="Search posts..." />
      <button className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">Search</button>
    </form>
  )
}
