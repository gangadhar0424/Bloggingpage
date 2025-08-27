import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import postsReducer from '../features/posts/postsSlice'
import commentsReducer from '../features/comments/commentsSlice'
import profileReducer from '../features/profile/profileSlice'
import adminReducer from '../features/admin/adminSlice'
import notificationsReducer from '../features/notifications/notificationsSlice'
import bookmarksReducer from '../features/bookmarks/bookmarksSlice'
import followersReducer from '../features/followers/followersSlice'
import themeReducer from '../features/theme/themeSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    posts: postsReducer,
    comments: commentsReducer,
    profile: profileReducer,
    admin: adminReducer,
    notifications: notificationsReducer,
    bookmarks: bookmarksReducer,
    followers: followersReducer,
    theme: themeReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
})
