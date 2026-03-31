import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API = process.env.NEXT_PUBLIC_BACKEND_URL

// =====================
// FETCH HABITS
// =====================
export const fetchHabits = createAsyncThunk('habits/fetch', async () => {
  const token = localStorage.getItem('token')

  const res = await axios.get(`${API}/api/habits`, {
    headers: { Authorization: `Bearer ${token}` }
  })

  return res.data
})

// =====================
// COMPLETE HABIT
// =====================
export const completeHabit = createAsyncThunk('habits/complete', async (id) => {
  const token = localStorage.getItem('token')

  const res = await axios.patch(
    `${API}/api/habits/${id}/complete`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  )

  return res.data.habit
})

// =====================
// ➕ CREATE HABIT (NUEVO)
// =====================
export const createHabit = createAsyncThunk('habits/create', async (data) => {
  const token = localStorage.getItem('token')

  const res = await axios.post(
    `${API}/api/habits`,
    data,
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  )

  return res.data.habit
})

// =====================
// SLICE
// =====================
const slice = createSlice({
  name: 'habits',
  initialState: { habits: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchHabits.pending, (s) => { s.status = 'loading' })

    b.addCase(fetchHabits.fulfilled, (s, a) => {
      s.status = 'succeeded'
      s.habits = a.payload
    })

    b.addCase(completeHabit.fulfilled, (s, a) => {
      const i = s.habits.findIndex(h => h._id === a.payload._id)
      if (i !== -1) s.habits[i] = a.payload
    })

    // ➕ AGREGAR NUEVO HÁBITO AL ESTADO
    b.addCase(createHabit.fulfilled, (s, a) => {
      s.habits.push(a.payload)
    })
  }
})

export default slice.reducer