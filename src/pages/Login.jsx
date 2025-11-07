import { useState } from 'react'
import { validateEmail, validatePasswordBasic, validateRegistrationNo, validateTeacherId } from '../utils/validation'

export default function Login() {
  const [mode, setMode] = useState('student') // 'student' | 'faculty' | 'admin'
  const [registrationNo, setRegistrationNo] = useState('')
  const [facultyIdentifier, setFacultyIdentifier] = useState('') // email or teacherId
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')

    if (!validatePasswordBasic(password)) {
      setError('Enter your password')
      return
    }

    let body
    if (mode === 'student') {
      if (!validateRegistrationNo(registrationNo)) { setError('Enter a valid registration number'); return }
      body = { registration_no: registrationNo, password }
    } else if (mode === 'faculty') {
      if (validateEmail(facultyIdentifier)) body = { email: facultyIdentifier, password }
      else if (validateTeacherId(facultyIdentifier)) body = { teacher_id: facultyIdentifier, password }
      else { setError('Enter a valid faculty email or teacher ID'); return }
    } else {
      if (!validateEmail(email)) { setError('Enter a valid admin email'); return }
      body = { email, password }
    }

    try {
      setLoading(true)
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(body)
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data?.message || 'Login failed')
      const role = data?.role
      if (role === 'admin') window.location.href = '/admin'
      else if (role === 'faculty') window.location.href = '/faculty'
      else window.location.href = '/student'
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container-narrow">
      <h2>Login</h2>
      <div className="tabs" role="tablist" aria-label="Login type">
        <button role="tab" aria-selected={mode==='student'} className={`tab ${mode==='student'?'active':''}`} onClick={() => setMode('student')}>Student</button>
        <button role="tab" aria-selected={mode==='faculty'} className={`tab ${mode==='faculty'?'active':''}`} onClick={() => setMode('faculty')}>Faculty</button>
        <button role="tab" aria-selected={mode==='admin'} className={`tab ${mode==='admin'?'active':''}`} onClick={() => setMode('admin')}>Admin</button>
      </div>

      {error && <div role="alert" className="alert error">{error}</div>}

      <form onSubmit={onSubmit} className="form" aria-label="Login form">
        {mode === 'student' && (
          <div className="field">
            <label htmlFor="registrationNo">Registration No</label>
            <input id="registrationNo" type="text" value={registrationNo} onChange={e => setRegistrationNo(e.target.value)} autoComplete="username" required />
          </div>
        )}
        {mode === 'faculty' && (
          <div className="field">
            <label htmlFor="facultyIdentifier">Faculty Email or Teacher ID</label>
            <input id="facultyIdentifier" type="text" value={facultyIdentifier} onChange={e => setFacultyIdentifier(e.target.value)} autoComplete="username" required />
          </div>
        )}
        {mode === 'admin' && (
          <div className="field">
            <label htmlFor="email">Admin Email</label>
            <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="username" required />
          </div>
        )}

        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        <div className="actions">
          <button disabled={loading} className="btn btn-primary" type="submit" aria-busy={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
          <a className="link" href="/forgot-password">Forgot password?</a>
        </div>
      </form>
    </main>
  )
}


