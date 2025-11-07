import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { DashboardIcon, SchedulerIcon, TimetableIcon, EditIcon, FacultyIcon, TemplateIcon, StudentsIcon, AnalyticsIcon, LogsIcon, SettingsIcon, AvailabilityIcon, LeaveIcon } from '../../icons'
import './admin.css'

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: DashboardIcon, end: true },
  { to: '/admin/python-scheduler', label: 'Python Scheduler', icon: SchedulerIcon },
  { to: '/admin/timetables', label: 'Timetable List', icon: TimetableIcon },
  { to: '/admin/editor', label: 'Timetable Editor', icon: EditIcon },
  { to: '/admin/faculty', label: 'Faculty Management', icon: FacultyIcon },
  { to: '/admin/templates', label: 'Timing Templates', icon: TemplateIcon },
  { to: '/admin/availability', label: 'Availability', icon: AvailabilityIcon },
  { to: '/admin/leave-requests', label: 'Leave Requests', icon: LeaveIcon },
  { to: '/admin/students', label: 'Students', icon: StudentsIcon },
  { to: '/admin/analytics', label: 'Analytics', icon: AnalyticsIcon },
  { to: '/admin/logs', label: 'Logs', icon: LogsIcon },
  { to: '/admin/settings', label: 'Settings', icon: SettingsIcon },
]

export default function AdminLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  async function ensureAdmin() {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' })
      if (!res.ok) throw new Error('auth')
      const data = await res.json()
      if (data?.role !== 'admin') navigate('/login')
    } catch {
      navigate('/login')
    }
  }
  useEffect(() => { ensureAdmin() }, [])
  const crumbs = location.pathname.split('/').filter(Boolean)
  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <Link to="/admin" className="brand"><span className="dot">●</span> Admin</Link>
        <nav className="side-nav" aria-label="Admin">
          {navItems.map(i => (
            <NavLink key={i.to} to={i.to} end={i.end}>
              <span className="ico" aria-hidden>{i.icon ? <i.icon /> : null}</span> {i.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="main">
        <header className="topbar">
          <div className="breadcrumbs" aria-label="Breadcrumbs">
            {crumbs.map((c, idx) => (
              <span key={idx} className="crumb">{c}</span>
            ))}
          </div>
          <div className="user-menu">
            <span className="avatar" aria-hidden>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-5.33 0-8 2.67-8 6v2h16v-2c0-3.33-2.67-6-8-6z"/></svg>
            </span>
            <button className="btn btn-ghost" onClick={async ()=>{ await fetch('/api/auth/logout', { method:'POST', credentials:'include' }); navigate('/login') }}>Logout</button>
          </div>
        </header>
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}


