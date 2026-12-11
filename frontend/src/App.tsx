import { useEffect, useState } from 'react'
import { getHello } from './api'

type Status = 'loading' | 'ok' | 'error'

/* temporary data for leaderboard, to be replaced with backend data later */
const leaderboard = [
  { grade: 'Seniors', points: 9999 },
  { grade: 'Juniors', points: 106 },
  { grade: 'Sophomores', points: 75 },
  { grade: 'Freshmen', points: 4 },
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

  return (
    <main className="min-h-screen bg-[#f0f1f2] p-5 font-sans text-[#315594] sm:p-10">
      <header className="mx-auto mb-8 max-w-5xl rounded-xl border-2 border-black bg-[#3f5b94] p-6 text-[#f0f1f2] sm:p-8">
        <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
          Peak to Peak HS Class Spirit Leaderboard
        </h1>
        <p className="text-[#c5d3e3]">Track who&apos;s in the lead!</p>
      </header>

      <section className="mx-auto max-w-3xl">
        <h2 className="mb-4 text-2xl font-bold">Current Leaderboard</h2>

        <div className="space-y-3">
          {rankedLeaderboard.map((entry, index) => {
            const isFirstPlace = index === 0

            return (
              <div
                key={entry.grade}
                className={`flex items-center justify-between gap-4 rounded-2xl border-2 p-5 shadow-sm ${
                  isFirstPlace
                    ? 'border-[#d29e02] bg-[#f2efe3] text-black'
                    : 'border-[#2b4564] bg-[#dee4e9]'
                }`}
              >
                <div>
                  <h3 className="mb-1.5 text-xl font-bold">
                    {index + 1}. {entry.grade}
                  </h3>
                  <p className="text-[#315796]">{entry.points.toLocaleString()} points</p>
                </div>

                {isFirstPlace && (
                  <span className="rounded-full bg-[#eab308] px-3 py-1.5 text-xs font-bold text-[#422006]">
                    First Place
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <section className="mx-auto my-8 max-w-2xl">
        <h2 className="mb-4 text-2xl font-bold">Recent Points</h2>

        <div className="space-y-2.5">
          {recentPoints.map((activity) => (
            <div
              key={`${activity.grade}-${activity.time}-${activity.reason}`}
              className="flex flex-col justify-between gap-3 rounded-xl border border-[#2f3675] bg-[#dee4e9] p-4 sm:flex-row sm:items-center"
            >
              <strong>{activity.grade}</strong>
              <span>{activity.points} points</span>
              <span>{activity.reason}</span>
              <span className="text-sm text-slate-600">{activity.time}</span>
            </div>
          ))}
        </div>
      </section>

      <p className="mx-auto mt-7 max-w-5xl text-sm text-slate-500">
        Backend says: {status === 'loading' && <em>loading…</em>}
        {status === 'ok' && <strong>{message}</strong>}
        {status === 'error' && (
          <span className="text-[#c0392b]">could not reach the backend. Is Flask running?</span>
        )}
      </p>
    </main>
  )
}

export default App
