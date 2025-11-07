import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import Logo from './Logo'
import './Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [user, setUser] = useState(null)
  const navigate = useNavigate?.() || (()=>{})
  const location = useLocation?.() || { pathname: '' }
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/auth/me', { credentials: 'include' })
        if (!res.ok) return
        const data = await res.json()
        setUser(data)
      } catch {}
    })()
  }, [])

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function roleDashboardPath(role) {
    if (role === 'admin') return '/admin'
    if (role === 'faculty') return '/faculty'
    return '/student'
  }

  async function logout() {
    try { await fetch('/api/auth/logout', { method:'POST', credentials:'include' }) } catch {}
    setUser(null)
    navigate('/login')
  }

  const isHome = location.pathname === '/'
  const topClass = isHome && !scrolled ? 'top' : 'scrolled'

  return (
    <header className={`nav ${topClass}`}>
      <div className="nav-inner">
        <div className="nav-left">
          <Link to="/" className="logo" aria-label="Home">
            <span className="logo-icon">
              <Logo size={32} />
            </span>
            <span className="logo-text">ATGS</span>
          </Link>
        </div>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen(v => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        <nav id="nav-menu" className={`nav-center ${open ? 'open' : ''}`} aria-label="Primary">
          <a href="#features">Features</a>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/docs">Docs</NavLink>
        </nav>
        <div className={`nav-right ${open ? 'open' : ''}`}>
          {!user ? (
            <>
              <Link to="/login" className="btn btn-ghost">Login</Link>
              <Link to="/signup" className="btn btn-primary">Sign Up</Link>
            </>
          ) : (
            <>
              <Link to={roleDashboardPath(user.role)} className="btn btn-ghost">Dashboard</Link>
              <button className="btn user-chip" onClick={logout} title="Logout">
                <span className="avatar" aria-hidden>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                    <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-5.33 0-8 2.67-8 6v2h16v-2c0-3.33-2.67-6-8-6z"/>
                  </svg>
                </span>
                {user?.user?.name || user?.user?.email || 'Account'}
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
