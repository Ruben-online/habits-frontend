// src/store/habitsSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

// Async thunk para traer hábitos desde el backend
export const fetchHabits = createAsyncThunk(
  'habits/fetchHabits',
  async () => {
    const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/habits`)
    return response.data
  }
)

// Async thunk para marcar hábito como completado
export const completeHabit = createAsyncThunk(
  'habits/completeHabit',
  async (habitId) => {
    const response = await axios.patch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/habits/${habitId}/complete`
    )
    return response.data.habit
  }
)

// Slice de hábitos
const habitsSlice = createSlice({
  name: 'habits',
  initialState: {
    habits: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch habits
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

      // Complete habit
      .addCase(completeHabit.fulfilled, (state, action) => {
        const updatedHabit = action.payload

        const index = state.habits.findIndex(
          (habit) => habit._id === updatedHabit._id
        )

        if (index !== -1) {
          state.habits[index] = updatedHabit
        }
      })
  }
})

export default habitsSlice.reducer