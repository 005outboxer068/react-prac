import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './Landing.css'

const FeatureIcon = ({ type }) => {
  const icons = {
    calendar: (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
      </svg>
    ),
    users: (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>
    ),
    clock: (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
      </svg>
    ),
    zap: (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
      </svg>
    ),
    check: (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    ),
    chart: (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="18" y1="20" x2="18" y2="10"></line>
        <line x1="12" y1="20" x2="12" y2="4"></line>
        <line x1="6" y1="20" x2="6" y2="14"></line>
      </svg>
    ),
  }
  return <div className="icon">{icons[type]}</div>
}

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
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-decoration"></div>
        <div className="hero-decoration"></div>
        <div className="hero-inner">
          <h1 id="hero-title" className="display">
            Automatic Timetable Generator
            <br />
            <span className="amp">&amp; <span className="accent">Scheduler</span></span>
          </h1>
          <p className="lead">
            Transform your academic scheduling with our intelligent, automated timetable generation system.
            Save time, reduce conflicts, and optimize resource allocation.
          </p>
          <div className="cta">
            <Link to={ctaHref} className="btn btn-primary" aria-label="Get Started">
              Get Started
            </Link>
            {!user && (
              <Link to="/login" className="btn" aria-label="Login">
                Login
              </Link>
            )}
          </div>
        </div>
      </section>

      <section id="features" className="features" aria-label="Key features">
        <h2 className="section-title">Powerful Features</h2>
        <p className="section-sub">
          Everything you need to manage academic timetables efficiently
        </p>
        <div className="grid">
          <article className="feature-card">
            <FeatureIcon type="calendar" />
            <h3>Automated Scheduling</h3>
            <p>
              Generate clash-free timetables automatically with intelligent algorithms
              that optimize for faculty availability and resource constraints.
            </p>
          </article>
          <article className="feature-card">
            <FeatureIcon type="users" />
            <h3>Faculty Management</h3>
            <p>
              Manage faculty assignments, track availability, and ensure balanced
              workload distribution across all departments.
            </p>
          </article>
          <article className="feature-card">
            <FeatureIcon type="clock" />
            <h3>Real-time Updates</h3>
            <p>
              Instant notifications for schedule changes via Socket.io.
              Keep everyone synchronized with live updates.
            </p>
          </article>
          <article className="feature-card">
            <FeatureIcon type="zap" />
            <h3>Quick Export</h3>
            <p>
              Export timetables as PDF or Excel with your college branding.
              Share schedules instantly with students and faculty.
            </p>
          </article>
          <article className="feature-card">
            <FeatureIcon type="check" />
            <h3>Constraint Handling</h3>
            <p>
              Respects room capacity, faculty limits, time preferences, and
              ensures compliance with all academic requirements.
            </p>
          </article>
          <article className="feature-card">
            <FeatureIcon type="chart" />
            <h3>Analytics Dashboard</h3>
            <p>
              Track faculty load, room utilization, and schedule efficiency
              with comprehensive analytics and visual reports.
            </p>
          </article>
        </div>
      </section>

      <section className="how" aria-label="How it works">
        <div className="how-inner">
          <h2>How it works</h2>
          <p className="section-sub">
            Four simple steps to create and publish your complete timetable
          </p>
          <ol className="steps">
            <li>
              <strong>Upload Data</strong>
              <p>
                Use CSV Upload to import courses, sections, faculty, rooms, and constraints.
                Or connect with existing systems for seamless data integration.
              </p>
            </li>
            <li>
              <strong>Pick Timing Template</strong>
              <p>
                Define start/end times, period length or count, and break/lunch windows
                per year. Create templates that match your institution's schedule.
              </p>
            </li>
            <li>
              <strong>Generate Schedule</strong>
              <p>
                Run deterministic or randomized mode and watch live logs during scheduling.
                Our algorithm handles conflicts and optimizes automatically.
              </p>
            </li>
            <li>
              <strong>Review & Publish</strong>
              <p>
                Preview the generated timetable, lock critical cells if needed,
                then publish to instantly notify students and faculty.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="cta-band" aria-label="Get started">
        <div className="cta-inner">
          <h2>Ready to build your next timetable?</h2>
          <p>
            Create a template and generate schedules for all years in minutes.
            Join institutions that trust ATGS for their scheduling needs.
          </p>
          <div className="cta">
            <Link to="/dashboard" className="btn btn-primary">
              Open Dashboard
            </Link>
            <a className="btn" href="#features">
              See Features
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
