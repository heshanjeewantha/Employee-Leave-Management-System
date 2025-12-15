import React, { useState, useEffect } from 'react'
import Login from './Login'
import Dashboard from './Dashboard'

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'))

  useEffect(() => {
    if (!user) return
    localStorage.setItem('user', JSON.stringify(user))
  }, [user])

  const onLogin = (user, token) => {
    localStorage.setItem('token', token)
    setUser(user)
  }

  const onLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <div className="container py-4">
      <h3 className="mb-4">Employee Leave Management</h3>
      {user ? <Dashboard user={user} onLogout={onLogout} /> : <Login onLogin={onLogin} />}
    </div>
  )
}
