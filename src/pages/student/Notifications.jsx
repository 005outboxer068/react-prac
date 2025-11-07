import { useEffect, useState } from 'react'

export default function StudentNotifications(){
  const [list, setList] = useState([])
  useEffect(() => { (async ()=>{
    const res = await fetch('/api/notifications', { credentials:'include' });
    if (res.ok) setList(await res.json())
  })() }, [])
  return (
    <section>
      <h2>Notifications</h2>
      {list.length === 0 ? <p>No notifications.</p> : (
        <ul>
          {list.map(n => <li key={n._id}><strong>{n.title||'Notice'}:</strong> {n.message}</li>)}
        </ul>
      )}
    </section>
  )
}


