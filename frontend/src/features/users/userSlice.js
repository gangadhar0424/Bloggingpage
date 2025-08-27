import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

const initialState = {
  profile: null,
  status: 'idle',
  error: null
}

// Thunk to fetch user profile by ID
export const fetchUser = createAsyncThunk(
  'users/fetch',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.get(`/users/${id}`)
      return data
    } catch (err) {
      return rejectWithValue(err?.response?.data || { message: 'Failed to load user' })
    }
  }
)

const slice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    // ✅ logout action
    logout: (state) => {
      state.profile = null
      state.status = 'idle'
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.profile = action.payload?.data || action.payload
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload?.message
      })
  }
})

// ✅ Export logout for Navbar.jsx
export const { logout } = slice.actions
export default slice.reducer
