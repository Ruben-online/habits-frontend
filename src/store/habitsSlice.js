// src/store/habitsSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

// Async thunk para traer hábitos desde el backend
export const fetchHabits = createAsyncThunk(
  'habits/fetchHabits',
  async () => {
    // Usamos la URL del backend desde la variable de entorno
    const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/habits`)
    return response.data
  }
)

// Slice de hábitos
const habitsSlice = createSlice({
  name: 'habits',
  initialState: {
    habits: [],
    status: 'idle', // idle | loading | succeeded | failed
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHabits.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchHabits.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.habits = action.payload
      })
      .addCase(fetchHabits.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  }
})

export default habitsSlice.reducer