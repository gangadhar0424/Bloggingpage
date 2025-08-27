import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

const initialState = {
  items: [], total: 0, page: 1, limit: 10, status: 'idle', current: null, error: null, query: ''
}

export const fetchPosts = createAsyncThunk('posts/fetchAll', async (params, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/posts', { params })
    return data
  } catch (err) {
    return rejectWithValue(err?.response?.data || { message: 'Failed to load posts' })
  }
})

export const fetchMyPosts = createAsyncThunk('posts/fetchMine', async (params, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/posts/mine', { params })
    return data
  } catch (err) {
    return rejectWithValue(err?.response?.data || { message: 'Failed to load my posts' })
  }
})

export const fetchPost = createAsyncThunk('posts/fetchOne', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/posts/${id}`)
    return data
  } catch (err) {
    return rejectWithValue(err?.response?.data || { message: 'Failed to load post' })
  }
})

export const createPost = createAsyncThunk('posts/create', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/posts', payload)
    return data
  } catch (err) {
    return rejectWithValue(err?.response?.data || { message: 'Failed to create post' })
  }
})

export const updatePost = createAsyncThunk('posts/update', async ({ id, data: body }, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/posts/${id}`, body)
    return data
  } catch (err) {
    return rejectWithValue(err?.response?.data || { message: 'Failed to update post' })
  }
})

export const deletePost = createAsyncThunk('posts/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/posts/${id}`)
    return id
  } catch (err) {
    return rejectWithValue(err?.response?.data || { message: 'Failed to delete post' })
  }
})

const slice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setQuery(s, a) { s.query = a.payload }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchPosts.pending, s => { s.status = 'loading' })
      .addCase(fetchPosts.fulfilled, (s, a) => {
        s.status = 'succeeded'
        s.items = a.payload?.data || a.payload?.items || []
        s.total = a.payload?.total || 0
        s.page = a.meta?.arg?.page || 1
        s.limit = a.meta?.arg?.limit || 10
      })
      .addCase(fetchPosts.rejected, (s, a) => { s.status='failed'; s.error = a.payload?.message })
      .addCase(fetchPost.fulfilled, (s, a) => { s.current = a.payload?.data || a.payload })
      .addCase(createPost.fulfilled, (s, a) => { s.items.unshift(a.payload?.data || a.payload) })
      .addCase(updatePost.fulfilled, (s, a) => {
        const updated = a.payload?.data || a.payload
        s.items = s.items.map(p => p._id === updated._id ? updated : p)
        s.current = updated
      })
      .addCase(deletePost.fulfilled, (s, a) => { s.items = s.items.filter(p => p._id !== a.payload) })
  }
})

export const { setQuery } = slice.actions
export default slice.reducer
