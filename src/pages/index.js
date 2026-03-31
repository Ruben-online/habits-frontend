import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchHabits, completeHabit, createHabit } from '../store/habitsSlice'
import { useRouter } from 'next/router'
import Link from 'next/link'

export default function Home() {
  const dispatch = useDispatch()
  const router = useRouter()

  const { habits, status, error } = useSelector((state) => state.habits)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  // 🔐 PROTECCIÓN CORREGIDA (SIN RETURN DE router.push)
  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) {
      router.replace('/login') // 👈 correcto (no rompe React)
      return
    }

    dispatch(fetchHabits())
  }, [dispatch, router])

  // ➕ crear hábito
  const handleCreate = (e) => {
    e.preventDefault()

    if (!title) return

    dispatch(
      createHabit({
        title,
        description
      })
    )

    setTitle('')
    setDescription('')
  }

  // ✔ completar hábito
  const handleComplete = (id) => {
    dispatch(completeHabit(id))
  }

  // 🚪 logout
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/login')
  }

  const completed = habits.filter((h) => h.currentStreak > 0).length
  const progress = habits.length ? (completed / habits.length) * 100 : 0

  return (
    <div className="min-h-screen bg-gray-100 p-10 flex flex-col items-center">

      {/* NAV */}
      <div className="w-full max-w-xl flex justify-between mb-6">
        <div className="flex gap-4">
          <Link href="/" className="text-blue-600 underline">
            Home
          </Link>

          <Link href="/register" className="text-green-600 underline">
            Register
          </Link>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-1 rounded"
        >
          Logout
        </button>
      </div>

      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        Mis Hábitos
      </h1>

      {/* ➕ FORM CREAR HÁBITO */}
      <form
        onSubmit={handleCreate}
        className="bg-white p-4 rounded shadow w-full max-w-xl mb-6"
      >
        <h2 className="font-bold mb-2">Crear nuevo hábito</h2>

        <input
          type="text"
          placeholder="Título"
          className="w-full border p-2 mb-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Descripción"
          className="w-full border p-2 mb-2"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Agregar
        </button>
      </form>

      {/* PROGRESO */}
      <div className="w-full max-w-xl mb-6">
        <div className="w-full bg-gray-300 h-4 rounded-full">
          <div
            className="bg-green-500 h-4 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {status === 'loading' && <p>Cargando...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* LISTA */}
      {habits.map((h) => (
        <div
          key={h._id}
          className="bg-white p-4 mb-4 rounded shadow flex justify-between w-full max-w-xl"
        >
          <div>
            <h2 className="font-bold">{h.title}</h2>
            <p>{h.description}</p>
            <p>Racha: {h.currentStreak}</p>
          </div>

          <button
            onClick={() => handleComplete(h._id)}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Done
          </button>
        </div>
      ))}
    </div>
  )
}