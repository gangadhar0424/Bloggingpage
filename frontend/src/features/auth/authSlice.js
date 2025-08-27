import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

const initialUser = (() => {
  const raw = localStorage.getItem('user')
  try { return raw ? JSON.parse(raw) : null } catch { return null }
})()

const initialState = {
  user: initialUser,
  token: localStorage.getItem('token') || null,
  status: 'idle',
  error: null,
}

export const register = createAsyncThunk('auth/register', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/register', payload)
    return data
  } catch (err) {
    return rejectWithValue(err?.response?.data || { message: 'Register failed' })
  }
})

export const login = createAsyncThunk('auth/login', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/login', payload)
    return data
  } catch (err) {
    return rejectWithValue(err?.response?.data || { message: 'Login failed' })
  }
})

export const getMe = createAsyncThunk('auth/me', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/auth/me')
    return data
  } catch (err) {
    return rejectWithValue(err?.response?.data || { message: 'Failed to fetch profile' })
  }
})

const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null
      state.token = null
      localStorage.removeItem('user')
      localStorage.removeItem('token')
    },
    setCredentials(state, action) {
      const { user, token } = action.payload || {}
      state.user = user || null
      state.token = token || null
      if (token) localStorage.setItem('token', token)
      if (user) localStorage.setItem('user', JSON.stringify(user))
    }
  },
  extraReducers: builder => {
    builder
      .addCase(register.pending, s => { s.status = 'loading' })
      .addCase(register.fulfilled, (s, a) => { s.status = 'succeeded' })
      .addCase(register.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload?.message })
      .addCase(login.pending, s => { s.status = 'loading' })
      .addCase(login.fulfilled, (s, a) => {
        s.status = 'succeeded'
        const { user, token } = a.payload
        s.user = user; s.token = token
        localStorage.setItem('user', JSON.stringify(user))
        localStorage.setItem('token', token)
      })
      .addCase(login.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload?.message })
      .addCase(getMe.fulfilled, (s, a) => { s.user = a.payload?.user || a.payload })
  }
})

export const { logout, setCredentials } = slice.actions
export default slice.reducer
