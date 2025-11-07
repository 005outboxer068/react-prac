import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './Landing.css'

export default function Landing() {
  const [user, setUser] = useState(null)
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/auth/me', { credentials: 'include' })
        if (res.ok) {
          const data = await res.json()
          setUser(data)
        }
      } catch {}
    })()
  }, [])
  const ctaHref = user ? '/dashboard' : '/signup'
  return (
    <main>
      <section className="hero hero-gradient" aria-labelledby="hero-title">
        <div className="hero-inner">
          <h1 id="hero-title" className="display">
            Automatic Timetable Generator <br />
            <span className="amp">&amp; <span className="accent">Scheduler</span></span>
          </h1>
          <p className="lead">Smart, Fast, and Efficient College Timetable Management System</p>
          <div className="cta">
            <Link to={ctaHref} className="btn btn-primary" aria-label="Get Started">Get Started</Link>
            {!user && <Link to="/login" className="btn" aria-label="Login">Login</Link>}
          </div>
        </div>
        <div className="hero-waves" aria-hidden></div>
      </section>

      <section id="features" className="features" aria-label="Key features">
        <h2 className="section-title">Powerful Features</h2>
        <p className="section-sub">Everything you need to manage academic timetables efficiently</p>
        <div className="grid">
          <article className="card">
            <div className="icon">📅</div>
            <h3>Automated Scheduling</h3>
            <p>Generate clash‑free timetables automatically with intelligent algorithms.</p>
          </article>
          <article className="card">
            <div className="icon">👥</div>
            <h3>Faculty Management</h3>
            <p>Manage faculty assignments, availability, and workload distribution.</p>
          </article>
          <article className="card">
            <div className="icon">⏱️</div>
            <h3>Real‑time Updates</h3>
            <p>Instant notifications for schedule changes via Socket.io.</p>
          </article>
          <article className="card">
            <div className="icon">⚡</div>
            <h3>Quick Export</h3>
            <p>Export timetables as PDF or Excel with college branding.</p>
          </article>
          <article className="card">
            <div className="icon">✅</div>
            <h3>Constraint Handling</h3>
            <p>Respects room capacity, faculty limits, and time preferences.</p>
          </article>
          <article className="card">
            <div className="icon">📈</div>
            <h3>Analytics Dashboard</h3>
            <p>Track faculty load, room utilization, and schedule efficiency.</p>
          </article>
        </div>
      </section>

      <section className="how" aria-label="How it works">
        <div className="how-inner">
          <h2>How it works</h2>
          <ol className="steps">
            <li>
              <strong>Upload data</strong>
              <p>Use CSV Upload to import courses, sections, faculty, rooms, and constraints.</p>
            </li>
            <li>
              <strong>Pick timing template</strong>
              <p>Define start/end, period length or count, and break/lunch windows per year.</p>
            </li>
            <li>
              <strong>Generate</strong>
              <p>Run deterministic or randomized mode and watch live logs during scheduling.</p>
            </li>
            <li>
              <strong>Publish</strong>
              <p>Preview, lock critical cells, then publish to notify students and faculty.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="cta-band" aria-label="Get started">
        <div className="cta-inner">
          <h2>Ready to build your next timetable?</h2>
          <p>Create a template and generate for all years in minutes.</p>
          <div className="cta">
            <Link to="/dashboard" className="btn btn-primary">Open Dashboard</Link>
            <a className="btn" href="#features">See Features</a>
          </div>
        </div>
      </section>
    </main>
  )
}


