import { useEffect, useState } from 'react'

export default function LeaveRequests(){
  const [list, setList] = useState([])
  const [error, setError] = useState('')

  async function load(){
    try {
      const res = await fetch('/api/admin/leave-requests', { credentials:'include' })
      const data = await res.json()
      if(!res.ok) throw new Error(data?.message || 'Failed to load')
      setList(data)
    } catch(e){ setError(e.message) }
  }
  useEffect(()=>{ load() },[])

  async function approve(id){
    const replacementTeacherId = prompt('Replacement teacher ID for all periods in this request:')
    if(!replacementTeacherId) return
    const res = await fetch(`/api/admin/leave-requests/${id}/approve`, { method:'PUT', headers:{'Content-Type':'application/json'}, credentials:'include', body: JSON.stringify({ replacementTeacherId }) })
    if(res.ok) load()
  }

  async function reject(id){
    const res = await fetch(`/api/admin/leave-requests/${id}/reject`, { method:'PUT', credentials:'include' })
    if(res.ok) load()
  }

  return (
    <section>
      <h2>Leave Requests</h2>
      {error && <p className="alert error">{error}</p>}
      <div className="card">
        <table width="100%">
          <thead><tr><th>Faculty</th><th>Day</th><th>Periods</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {list.map(r => (
              <tr key={r._id}>
                <td>{r.facultyId}</td>
                <td>{r.day}</td>
                <td>{(r.periodIndices||[]).map(p=>`P${p+1}`).join(', ')}</td>
                <td>{r.status}</td>
                <td>
                  {r.status === 'pending' ? (
                    <>
                      <button className="btn" onClick={()=>approve(r._id)}>Approve</button>
                      <button className="btn" onClick={()=>reject(r._id)}>Reject</button>
                    </>
                  ) : r.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}


