import { useEffect, useState } from 'react'

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']

export default function FacultyUnavailable(){
  const [day, setDay] = useState('Monday')
  const [periods, setPeriods] = useState([])
  const [reason, setReason] = useState('')
  const [list, setList] = useState([])

  function togglePeriod(p){
    setPeriods(prev => prev.includes(p) ? prev.filter(x=>x!==p) : [...prev, p])
  }

  async function submit(){
    const res = await fetch('/api/faculty/leave-request', { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include', body: JSON.stringify({ day, periodIndices: periods, reason }) })
    if(res.ok){ setPeriods([]); setReason(''); load() }
  }

  async function load(){
    const res = await fetch('/api/faculty/my-leave-requests', { credentials:'include' })
    if(res.ok) setList(await res.json())
  }
  useEffect(()=>{ load() },[])

  return (
    <section>
      <h2>Mark Unavailable</h2>
      <div className="card">
        <div className="grid-2">
          <div className="field"><label>Day</label>
            <select value={day} onChange={e=>setDay(e.target.value)}>{DAYS.map(d => <option key={d} value={d}>{d}</option>)}</select>
          </div>
          <div className="field"><label>Reason</label>
            <input value={reason} onChange={e=>setReason(e.target.value)} placeholder="Optional" />
          </div>
        </div>
        <div className="field"><label>Periods</label>
          <div style={{display:'grid', gridTemplateColumns:'repeat(9, auto)', gap:'.35rem'}}>
            {Array.from({length:9}, (_,i)=>i).map(i => (
              <label key={i}><input type="checkbox" checked={periods.includes(i)} onChange={()=>togglePeriod(i)} /> P{i+1}</label>
            ))}
          </div>
        </div>
        <div className="actions"><button className="btn btn-primary" onClick={submit}>Submit</button></div>
      </div>
      <div className="card" style={{marginTop:'.75rem'}}>
        <h3>My Leave Requests</h3>
        <table width="100%">
          <thead><tr><th>Day</th><th>Periods</th><th>Status</th></tr></thead>
          <tbody>
            {list.map(r => (
              <tr key={r._id}><td>{r.day}</td><td>{(r.periodIndices||[]).map(p=>`P${p+1}`).join(', ')}</td><td>{r.status}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}


