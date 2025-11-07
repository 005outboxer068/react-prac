import { useEffect, useState } from 'react'

export default function Availability() {
  const [rooms, setRooms] = useState([])
  const [faculty, setFaculty] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/admin/availability', { credentials:'include' })
        const data = await res.json()
        if (!res.ok) throw new Error(data?.message || 'Failed to load availability')
        setRooms(data.rooms || [])
        setFaculty(data.faculty || [])
      } catch (e) { setError(e.message) }
    })()
  }, [])

  return (
    <section>
      <h2>Availability (latest published)</h2>
      {error && <p className="alert error">{error}</p>}
      <div className="card">
        <h3>Available Rooms</h3>
        <table width="100%">
          <thead><tr><th>Day</th><th>Period</th><th>Rooms (count)</th></tr></thead>
          <tbody>
            {rooms.map((s, i) => (
              <tr key={i}><td>{s.day}</td><td>{(s.periodIndex||0)+1}</td><td>{(s.rooms||[]).length}: {(s.rooms||[]).join(', ')}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card" style={{marginTop:'.75rem'}}>
        <h3>Free Faculty</h3>
        <table width="100%">
          <thead><tr><th>Day</th><th>Period</th><th>Faculty (count)</th></tr></thead>
          <tbody>
            {faculty.map((s, i) => (
              <tr key={i}><td>{s.day}</td><td>{(s.periodIndex||0)+1}</td><td>{(s.faculty||[]).length}: {(s.faculty||[]).join(', ')}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}


