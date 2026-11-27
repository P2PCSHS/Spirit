
import { useEffect, useState } from 'react'
import { getHello } from './api'

type Status = 'loading' | 'ok' | 'error'

const leaderboard = [
  { grade: 'Seniors', points: 1250 },
  { grade: 'Juniors', points: 1100 },
  { grade: 'Sophomores', points: 950 },
  { grade: 'Freshmen', points: 800 }
]

function App() {
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<Status>('loading')

  useEffect(() => {
    getHello()
      .then((data) => {
        setMessage(data.message)
        setStatus('ok')
      })
      .catch(() => setStatus('error'))
  }, [])

  return (
    <main className = "dashboard">
      <header className = "header">
        <h1>School Spirit Tracker</h1>
        <p>Track you grade's spirit points!</p>
      </header>

      <section className = "leaderboard">
        <h2>Current Leaderboard</h2>

      {leaderboard.map((grade, index) => (
        <div
          className = {`grade-card ${index === 0 ? 'first-place' : ''}`}
          key={grade.grade}
          >
        <div>
          <h3>
            {index + 1}. {grade.grade}
          </h3>
          <p>{grade.points.toLocaleString()} points</p>
        </div>

        {index === 0 && <span className= "leader-label">First Place</span>}
      </div>
      ))}
      </section>

      <p>
        Backend says: {status === 'loading' && <em>loading…</em>}
        {status === 'ok' && <strong>{message}</strong>}
        {status === 'error' && (
          <span className="error">could not reach the backend. Is Flask running?</span>
        )}
      </p>
    </main>
  )
}

export default App
