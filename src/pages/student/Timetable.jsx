import { useEffect, useState } from 'react'
import TimetableGrid from '../../components/TimetableGrid'

export default function StudentTimetable(){
  const [rows, setRows] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/student/my-timetable', { credentials: 'include' })
        const data = await res.json()
        if (!res.ok) throw new Error(data?.message || 'Failed to load timetable')
        setRows(data.entries || [])
      } catch (e) {
        setError(e.message)
      }
    })()
  }, [])

  return (
    <section>
      <h2>My Timetable</h2>
      {error && <p className="alert error">{error}</p>}
      <TimetableGrid entries={rows} mode="student" />
    </section>
  )
}


