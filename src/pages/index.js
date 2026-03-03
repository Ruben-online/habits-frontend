import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchHabits } from '../store/habitsSlice'

export default function Home() {
  const dispatch = useDispatch()
  const { habits, status, error } = useSelector((state) => state.habits)

  useEffect(() => {
    dispatch(fetchHabits())
  }, [dispatch])

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Mis Hábitos</h1>

      {status === 'loading' && <p>Cargando hábitos...</p>}
      {status === 'failed' && <p>Error: {error}</p>}

      <ul>
        {habits.map((habit) => (
          <li key={habit._id} className="mb-2">
            <strong>{habit.title}</strong> - {habit.description} - <em>Racha actual: {habit.currentStreak}</em>
          </li>
        ))}
      </ul>
    </div>
  )
}