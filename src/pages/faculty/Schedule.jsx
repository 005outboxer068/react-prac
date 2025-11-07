import { useEffect, useState } from 'react'
import TimetableGrid from '../../components/TimetableGrid'

export default function FacultySchedule(){
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/faculty/my-routine', { credentials: 'include' })
        const data = await res.json()
        if (!res.ok) throw new Error(data?.message || 'Failed to load')
        setRows(data.entries || [])
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return (
    <section>
      <h2>My Schedule</h2>
      {error && <p className="alert error">{error}</p>}
      {loading ? <p>Loading…</p> : <TimetableGrid entries={rows} mode="faculty" />}
    </section>
  )
}


