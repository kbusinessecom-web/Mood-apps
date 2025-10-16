/**
 * Redux Store Configuration
 * Combines all slices and middleware
 */

import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import userReducer from './slices/userSlice'
import moodReducer from './slices/moodSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    mood: moodReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
