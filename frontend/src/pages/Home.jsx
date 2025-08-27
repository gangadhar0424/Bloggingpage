import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts, setQuery } from '../features/posts/postSlice'
import PostList from '../components/PostList'
import Loader from '../components/Loader'
import Pagination from '../components/Pagination'
import SearchBar from '../components/SearchBar'

export default function Home() {
  const dispatch = useDispatch()
  const { items, status, page, limit, total, query } = useSelector(s => s.posts)

  useEffect(() => { dispatch(fetchPosts({ page, limit, search: query })) }, [dispatch, page, limit, query])

  const onPageChange = (p) => dispatch(fetchPosts({ page: p, limit, search: query }))

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Latest Posts</h1>
      </div>
      <SearchBar value={query} onChange={(v)=>dispatch(setQuery(v))} onSubmit={()=>dispatch(fetchPosts({ page:1, limit, search: query }))} />
      <div className="mt-4">{status === 'loading' ? <Loader/> : <PostList items={items} />}</div>
      <Pagination page={page} limit={limit} total={total} onChange={onPageChange} />
    </div>
  )
}
