import React, { useState } from 'react'
import api from './api'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setErr(null)
    try {
      const res = await api.login(email, password)
      onLogin(res.user, res.token)
    } catch (e) {
      setErr(e.msg || 'Login failed')
    }
  }

  return (
    <div className="card p-3" style={{ maxWidth: 480 }}>
      <form onSubmit={submit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {err && <div className="alert alert-danger">{err}</div>}
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  )
}
