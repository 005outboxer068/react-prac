import { useEffect, useMemo, useState } from 'react'

export default function TimetablePreview() {
  const [tt, setTt] = useState(null)
  const [tab, setTab] = useState('')

  useEffect(()=>{ (async ()=>{
    const id = new URLSearchParams(location.search).get('id')
    if (!id) return
    const res = await fetch('/api/admin/timetables/'+id, { credentials:'include' })
    if (res.ok) {
      const data = await res.json()
      setTt(data)
      setTab(data?.sections?.[0]?.sectionName || '')
    }
  })() }, [])

  const sections = useMemo(()=> tt?.sections || [], [tt])

  if (!tt) return <section><h2>Timetable Preview</h2><p>Loading...</p></section>

  return (
    <section>
      <h2>Timetable Preview</h2>
      <div className="tabs" role="tablist">
        {sections.map(s => (
          <button key={s.sectionName} role="tab" aria-selected={tab===s.sectionName} className={`tab ${tab===s.sectionName?'active':''}`} onClick={()=>setTab(s.sectionName)}>
            {s.sectionName}
          </button>
        ))}
      </div>
      {sections.filter(s=>s.sectionName===tab).map(s => (
        <TimetableGrid key={s.sectionName} schedule={s.schedule} />
      ))}
    </section>
  )
}


function TimetableGrid({ schedule }) {
  // Build day x period grid similar to exported CSVs
  const dayOrder = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
  const days = Array.from(new Set(schedule.map(s => s.day))).sort((a,b) => dayOrder.indexOf(a) - dayOrder.indexOf(b))
  const periodValues = schedule.map(s => Number(s.periodIndex)).filter(n => Number.isFinite(n))
  const minP = periodValues.length ? Math.min(...periodValues) : 0
  const maxP = periodValues.length ? Math.max(...periodValues) : 0
  // Normalize to 0-based indexing if data is 1-based
  const offset = (minP >= 1) ? -1 : 0
  const normalizedMax = maxP + offset
  // Cap to 9 periods (remove P10) and ensure enough columns for data
  const totalPeriods = Math.min(9, Math.max(9, normalizedMax + 1))

  const byKey = new Map()
  for (const slot of schedule) {
    const p = Number(slot.periodIndex)
    const idx = Number.isFinite(p) ? p + offset : -1
    if (idx >= 0) byKey.set(`${slot.day}|${idx}`, slot)
  }

  const BREAK_INDEX = 2 // P3
  const LUNCH_INDEX = 6 // P7
  const headers = Array.from({ length: totalPeriods }, (_, i) => (i===BREAK_INDEX ? 'BREAK' : i===LUNCH_INDEX ? 'LUNCH' : `P${i+1}`))

  return (
    <div className="card" style={{ overflowX: 'auto' }}>
      <table className="timetable-grid" width="100%">
        <thead>
          <tr>
            <th style={{width:'8rem'}}>Day</th>
            {headers.map(h => <th key={h}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {days.map(day => (
            <tr key={day}>
              <td className="tt-day">{day}</td>
              {(() => {
                const cells = []
                let idx = 0
                while (idx < headers.length) {
                  if (idx === BREAK_INDEX) { cells.push(<td key={day+idx} className="tt-break">BREAK</td>); idx++; continue }
                  if (idx === LUNCH_INDEX) { cells.push(<td key={day+idx} className="tt-lunch">LUNCH</td>); idx++; continue }
                  const slot = byKey.get(`${day}|${idx}`)
                  let text = ''
                  if (slot) {
                    const pieces = []
                    if (slot.courseId) pieces.push(slot.courseId)
                    if (slot.facultyId) pieces.push(`(${slot.facultyId})`)
                    if (slot.kind) pieces.push(`[${slot.kind}]`)
                    if (slot.roomId) pieces.push(`@${slot.roomId}`)
                    text = pieces.join(' ')
                  }
                  // Merge contiguous LAB blocks
                  let span = 1
                  const isLab = /lab/i.test(slot?.kind || text)
                  if (isLab) {
                    let j = idx + 1
                    while (j < headers.length && j !== BREAK_INDEX && j !== LUNCH_INDEX) {
                      const next = byKey.get(`${day}|${j}`)
                      const nextText = next ? `${next.courseId||''} ${next.facultyId?`(${next.facultyId})`:''} ${next.kind?`[${next.kind}]`:''} ${next.roomId?`@${next.roomId}`:''}`.trim() : ''
                      if (/lab/i.test(next?.kind || nextText) && nextText === text) { span++; j++ } else { break }
                    }
                  }
                  cells.push(<td key={day+idx} colSpan={span} className={slot?.conflict? 'row-conflict' : ''}>{text}</td>)
                  idx += span
                }
                return cells
              })()}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

