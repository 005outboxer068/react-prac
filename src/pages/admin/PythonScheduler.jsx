import { useState } from 'react'

const REQUIRED_FILES = [
  { key: 'day_worksheet.csv', label: 'day_worksheet.csv' },
  { key: 'sections.csv', label: 'sections.csv' },
  { key: 'faculty.csv', label: 'faculty.csv' },
  { key: 'courses.csv', label: 'courses.csv' },
  { key: 'section_course_requirements.csv', label: 'section_course_requirements.csv' },
  { key: 'faculty_courses.csv', label: 'faculty_courses.csv' },
]

const OPTIONAL_FILES = [
  { key: 'rooms.csv', label: 'rooms.csv (optional)' },
]

async function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve((reader.result || '').split(',')[1])
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export default function PythonScheduler() {
  const [timeLimit, setTimeLimit] = useState(90)
  const [optimizeGaps, setOptimizeGaps] = useState(false)
  const [files, setFiles] = useState({})
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function onFileChange(name, file) {
    setFiles(prev => ({ ...prev, [name]: file }))
  }

  async function runScheduler() {
    setError('')
    setResult(null)
    const missing = REQUIRED_FILES.filter(f => !files[f.key])
    if (missing.length) {
      setError(`Missing files: ${missing.map(m => m.label).join(', ')}`)
      return
    }
    setRunning(true)
    try {
      const payloadFiles = []
      const all = [...REQUIRED_FILES, ...OPTIONAL_FILES]
      for (const f of all) {
        const file = files[f.key]
        if (!file) continue
        const content = await fileToBase64(file)
        payloadFiles.push({ name: f.key, content })
      }
      const res = await fetch('/api/admin/python-scheduler/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ files: payloadFiles, timeLimit, optimizeGaps })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.message || 'Scheduler failed')
      setResult(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setRunning(false)
    }
  }

  async function publish() {
    if (!result?.timetableId) { setError('No timetable to publish'); return }
    try {
      const res = await fetch('/api/admin/python-scheduler/publish', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include',
        body: JSON.stringify({ timetableId: result.timetableId, sectionGrids: result.solver?.sectionGrids || {}, facultyGrids: result.solver?.facultyGrids || {} })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.message || 'Publish failed')
      setError('')
      alert('Published successfully')
    } catch (e) {
      setError(e.message)
    }
  }

  function SectionResults({ sections }) {
    const entries = Object.entries(sections || {})
    if (!entries.length) return <p>No sections.</p>
    return entries.map(([sectionName, rows]) => (
      <div key={sectionName} className="card" style={{ marginTop: '.75rem' }}>
        <h3>{sectionName}</h3>
        <table width="100%">
          <thead><tr><th>Day</th><th>Period</th><th>Course</th><th>Faculty</th><th>Room</th><th>Type</th></tr></thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={idx}>
                <td>{r.dayName}</td>
                <td>{r.periodIndex + 1}</td>
                <td>{r.courseId}</td>
                <td>{r.facultyId}</td>
                <td>{r.roomId}</td>
                <td>{r.kind}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ))
  }

  function FacultyResults({ faculty }) {
    const entries = Object.entries(faculty || {})
    if (!entries.length) return <p>No faculty schedules.</p>
    return entries.map(([facultyId, rows]) => (
      <div key={facultyId} className="card" style={{ marginTop: '.75rem' }}>
        <h3>{facultyId}</h3>
        <table width="100%">
          <thead><tr><th>Day</th><th>Period</th><th>Course</th><th>Section</th><th>Room</th><th>Type</th></tr></thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={idx}>
                <td>{r.dayName}</td>
                <td>{r.periodIndex + 1}</td>
                <td>{r.courseId}</td>
                <td>{r.sectionId}</td>
                <td>{r.roomId}</td>
                <td>{r.kind}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ))
  }

  return (
    <section>
      <h2>Python Scheduler</h2>
      <div className="grid-2">
        <div className="card">
          <h3>Parameters</h3>
          <div className="field"><label>Time limit (sec)</label><input type="number" value={timeLimit} onChange={e=>setTimeLimit(Number(e.target.value))} /></div>
          <div className="field"><label><input type="checkbox" checked={optimizeGaps} onChange={e=>setOptimizeGaps(e.target.checked)} /> Optimize gaps</label></div>
        </div>
        <div className="card">
          <h3>Upload CSVs</h3>
          {REQUIRED_FILES.map(f => (
            <div className="field" key={f.key}><label>{f.label}</label><input type="file" accept=".csv" onChange={e=>onFileChange(f.key, e.target.files?.[0])} /></div>
          ))}
          {OPTIONAL_FILES.map(f => (
            <div className="field" key={f.key}><label>{f.label}</label><input type="file" accept=".csv" onChange={e=>onFileChange(f.key, e.target.files?.[0])} /></div>
          ))}
        </div>
      </div>
      <div className="actions" style={{ marginTop: '.75rem' }}>
        <button className="btn btn-primary" onClick={runScheduler} disabled={running}>{running ? 'Running...' : 'Run Solver'}</button>
      </div>
      {error && <p className="alert error" style={{ marginTop: '.5rem' }}>{error}</p>}
      {result && (
        <div style={{ marginTop: '1rem' }}>
          <h3>Solver Status: {result.solver?.status}</h3>
          {result.solver?.warnings?.length ? <p>Warnings: {result.solver.warnings.join(', ')}</p> : null}
          <div className="actions" style={{ margin: '.5rem 0' }}>
            <button className="btn btn-primary" onClick={publish}>Publish</button>
          </div>
          <details open>
            <summary>Sections</summary>
            <SectionResults sections={result.solver?.sections} />
          </details>
          <details>
            <summary>Faculty</summary>
            <FacultyResults faculty={result.solver?.faculty} />
          </details>
          <details>
            <summary>Available Rooms</summary>
            <div className="card" style={{ marginTop: '.5rem' }}>
              <table width="100%">
                <thead><tr><th>Day</th><th>Period</th><th>Rooms</th></tr></thead>
                <tbody>
                  {(result.solver?.availableRooms || []).map((s, i) => (
                    <tr key={i}><td>{s.dayName || s.day}</td><td>{(s.periodIndex||0)+1}</td><td>{(s.rooms||[]).join(', ')}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
          <details>
            <summary>Free Faculty</summary>
            <div className="card" style={{ marginTop: '.5rem' }}>
              <table width="100%">
                <thead><tr><th>Day</th><th>Period</th><th>Faculty</th></tr></thead>
                <tbody>
                  {(result.solver?.availableFaculty || result.solver?.freeFaculty || []).map((s, i) => (
                    <tr key={i}><td>{s.dayName || s.day}</td><td>{(s.periodIndex||0)+1}</td><td>{(s.faculty||s.free||[]).join(', ')}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      )}
    </section>
  )
}

