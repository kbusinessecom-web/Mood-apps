/**
 * Mood Slice
 * Manages mood entries and statistics
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface MoodState {
  entries: any[]
  stats: any | null
  loading: boolean
}

const initialState: MoodState = {
  entries: [],
  stats: null,
  loading: false,
}

const moodSlice = createSlice({
  name: 'mood',
  initialState,
  reducers: {
    setEntries: (state, action: PayloadAction<any[]>) => {
      state.entries = action.payload
    },
    setStats: (state, action: PayloadAction<any>) => {
      state.stats = action.payload
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
  },
})

export const { setEntries, setStats, setLoading } = moodSlice.actions
export default moodSlice.reducer
