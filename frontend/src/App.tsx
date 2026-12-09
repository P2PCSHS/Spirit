import { useEffect, useState } from 'react'
import { getHello } from './api'

type Status = 'loading' | 'ok' | 'error'

/* temporary data for leaderboard, to be replaced with backend data later */
const leaderboard = [
  { grade: 'Seniors', points: 1250 },
  { grade: 'Juniors', points: 1100 },
  { grade: 'Sophomores', points: 950 },
  { grade: 'Freshmen', points: 800 },
]

/* temporary data for recent points, to be replaced with backend data later */
const recentPoints = [
  { grade: 'Seniors', points: 50, reason: 'Spirit Week', time: 'Today' },
  { grade: 'Juniors', points: 30, reason: 'Clean classroom', time: 'Yesterday' },
  { grade: 'Sophomores', points: 20, reason: 'Teamwork challenge', time: '2 days ago' },
  { grade: 'Freshmen', points: 10, reason: 'Participation', time: '1 week ago' },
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

  const myGrade = 'Juniors'
  const myPoints = leaderboard.find((grade) => grade.grade === myGrade)?.points || 0
  const firstPlacePoints = rankedLeaderboard[0].points
  const pointsNeeded = firstPlacePoints - myPoints

  return (
    <main className="dashboard">
      <header className="header">
        <h1>School Spirit Tracker</h1>
        <p>Track your grade's spirit points!</p>
      </header>

      <section className="leaderboard">
        <h2>Current Leaderboard</h2>
        <div className = "my-grade">
          <p>
            <strong>{myGrade}:</strong> You have {myPoints} points. {' '}.
            {pointsNeeded > 0
              ? `You need ${pointsNeeded} more points to reach first place!`
              : 'Congratulations! You are in first place!'}   
          </p>
        </div>

        {rankedLeaderboard.map((grade, index) => (
          <div className={`grade-card ${index === 0 ? 'first-place' : ''}`} key={grade.grade}>
            <div>
              <h3>
                {index + 1}. {grade.grade}
              </h3>
              <p>{grade.points.toLocaleString()} points</p>
            </div>

            {index === 0 && <span className="leader-label">First Place</span>}
          </div>
        ))}
      </section>

      <section className="recent-points">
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
