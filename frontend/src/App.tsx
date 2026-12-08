
import { useEffect, useState } from 'react'
import { getHello } from './api'

type Status = 'loading' | 'ok' | 'error'
/* temporary data for leaderboard, to be replaced with backend data later */
const leaderboard = [
  { grade: 'Seniors', points: 9999 },
  { grade: 'Juniors', points: 106 },
  { grade: 'Sophomores', points: 75 },
  { grade: 'Freshmen', points: 4 }
]

/* temporary data for recent points, to be replaced with backend data later */
const recentPoints = [
  { grade: 'Seniors', points: 50, reason: "Spirit Week", time: "Today" },
  { grade: 'Juniors', points: 30, reason: "Clean classroom", time: "Yesterday" },
  { grade: 'Sophomores', points: 20, reason: "Teamwork challenge", time: "2 days ago" },
  { grade: 'Freshmen', points: 10, reason: "Participation", time: "1 week ago" }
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
  const rankedLeaderboard = [...leaderboard].sort((a, b) => b.points - a.points)
 
  return (
    <main className = "dashboard">
      <header className = "header">
        <h1>Peak to Peak HS Class Spirit Leaderboard</h1>
        <p>Track who's in the lead!</p>
      </header>

      <section className = "leaderboard">
        <h2>Current Leaderboard</h2>
        
        {rankedLeaderboard.map((grade, index) => (
        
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

      <section className = "recent-points">
        <h2>Recent Points</h2>
        {recentPoints.map((activity) => (
          <div className="activity-card" key={activity.grade}>
            <strong>{activity.grade}</strong>
            <span>{activity.points} points</span>
            <span>{activity.reason}</span>
            <span>{activity.time}</span>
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
