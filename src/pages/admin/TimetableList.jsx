import { useEffect, useState } from 'react'

export default function TimetableList() {
  const [list, setList] = useState([])
  const [status, setStatus] = useState('')
  const [department, setDepartment] = useState('')
  const [year, setYear] = useState('')

  async function load() {
    const p = new URLSearchParams()
    if (status) p.set('status', status)
    if (department) p.set('department', department)
    if (year) p.set('year', year)
    const res = await fetch('/api/admin/timetables?'+p.toString(), { credentials: 'include' })
    if (res.ok) setList(await res.json())
  }
  useEffect(()=>{ load() }, [status, department, year])

  async function publish(id) {
    await fetch(`/api/admin/timetables/${id}/publish`, { method:'POST', credentials:'include' })
    load()
  }

  return (
    <section>
      <h2>Timetable List</h2>
      <div className="grid-2">
        <div className="card">
          <div className="field"><label>Status</label>
            <select value={status} onChange={e=>setStatus(e.target.value)}>
              <option value="">All</option>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
          <div className="field"><label>Department</label><input value={department} onChange={e=>setDepartment(e.target.value)} /></div>
          <div className="field"><label>Year</label><input value={year} onChange={e=>setYear(e.target.value)} /></div>
        </div>
      </div>

      <div className="card" style={{marginTop:'1rem'}}>
        <table width="100%">
          <thead>
            <tr><th>Department</th><th>Year</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {list.map(tt => (
              <tr key={tt._id}>
                <td>{tt.department}</td><td>{tt.year}</td><td>{tt.status}</td>
                <td>
                  <a href={`/admin/preview?id=${tt._id}`}>View</a>{' '}
                  <a href={`/admin/editor?id=${tt._id}`}>Edit</a>{' '}
                  {tt.status !== 'published' && <button className="btn" onClick={()=>publish(tt._id)}>Publish</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}


