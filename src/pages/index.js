import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchHabits, completeHabit } from '../store/habitsSlice'

export default function Home() {
  const dispatch = useDispatch()
  const { habits, status, error } = useSelector((state) => state.habits)

  useEffect(() => {
    dispatch(fetchHabits())
  }, [dispatch])

  const handleComplete = (habitId) => {
    dispatch(completeHabit(habitId))
  }

  // Calcular progreso del día
  const completedHabits = habits.filter(habit => habit.currentStreak > 0).length
  const totalHabits = habits.length
  const progress = totalHabits > 0 ? (completedHabits / totalHabits) * 100 : 0

  return (
    <div className="min-h-screen bg-gray-100 p-10 flex flex-col items-center">

      <h1 className="text-4xl font-bold text-blue-600 mb-8">
        Mis Hábitos
      </h1>

      {/* Barra de progreso dinámica */}
      <div className="w-full max-w-xl mb-8">
        <p className="mb-2 font-semibold">Progreso del día</p>

        <div className="w-full bg-gray-300 rounded-full h-4">
          <div
            className="bg-green-500 h-4 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {status === 'loading' && <p>Cargando hábitos...</p>}
      {status === 'failed' && <p>Error: {error}</p>}

      <div className="w-full max-w-xl">

        {habits.map((habit) => (

          <div
            key={habit._id}
            className="bg-white shadow-md rounded-lg p-4 mb-4 flex justify-between items-center"
          >

            <div>
              <h2 className="text-lg font-bold">
                {habit.title}
              </h2>

              <p className="text-gray-600">
                {habit.description}
              </p>

              <p className="text-sm text-gray-500">
                Racha actual: {habit.currentStreak}
              </p>
            </div>

            <button
              onClick={() => handleComplete(habit._id)}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
            >
              Done
            </button>

          </div>

        ))}

      </div>

    </div>
  )
}