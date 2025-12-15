import React, { useEffect, useState } from 'react'
import api from './api'

export default function Dashboard({ user, onLogout }) {
  const [leaves, setLeaves] = useState([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ startDate: '', endDate: '', reason: '' })
  const [err, setErr] = useState(null)

  const fetchLeaves = async () => {
    setLoading(true)
    try {
      const data = user.role === 'Admin' ? await api.getAllLeaves() : await api.getMyLeaves()
      setLeaves(data.leaves)
    } catch (e) {
      setErr(e.msg || 'Error fetching')
    } finally { setLoading(false) }
  }

  useEffect(() => { fetchLeaves() }, [])

  const submit = async (e) => {
    e.preventDefault()
    setErr(null)
    try {
      await api.createLeave(form)
      setShowForm(false)
      setForm({ startDate: '', endDate: '', reason: '' })
      fetchLeaves()
    } catch (e) {
      setErr(e.msg || 'Create failed')
    }
  }

  const changeStatus = async (id, status) => {
    try {
      await api.updateStatus(id, status)
      fetchLeaves()
    } catch (e) {
      setErr(e.msg || 'Update failed')
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>Welcome, <strong>{user.name}</strong> ({user.role})</div>
        <div>
          <button className="btn btn-secondary me-2" onClick={onLogout}>Logout</button>
        </div>
      </div>

      {user.role === 'Employee' && (
        <div className="mb-3">
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>{showForm ? 'Cancel' : 'Apply Leave'}</button>
        </div>
      )}

      {showForm && (
        <div className="card p-3 mb-3" style={{ maxWidth: 600 }}>
          <form onSubmit={submit}>
            <div className="mb-2">
              <label>Start Date</label>
              <input type="date" className="form-control" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} required />
            </div>
            <div className="mb-2">
              <label>End Date</label>
              <input type="date" className="form-control" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} required />
            </div>
            <div className="mb-2">
              <label>Reason</label>
              <input className="form-control" value={form.reason} onChange={e => setForm({ ...form, reason: e.target.value })} required />
            </div>
            <button className="btn btn-success">Submit</button>
          </form>
        </div>
      )}

      {err && <div className="alert alert-danger">{err}</div>}

      <h5>Leaves</h5>
      {loading ? <div>Loading...</div> : (
        <table className="table table-sm">
          <thead>
            <tr>
              <th>User</th>
              <th>Start</th>
              <th>End</th>
              <th>Days</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map(l => (
              <tr key={l._id}>
                <td>{l.user?.name || user.name}</td>
                <td>{new Date(l.startDate).toLocaleDateString()}</td>
                <td>{new Date(l.endDate).toLocaleDateString()}</td>
                <td>{l.totalDays}</td>
                <td>{l.reason}</td>
                <td>{l.status}</td>
                <td>
                  {user.role === 'Admin' && l.status === 'Pending' && (
                    <>
                      <button className="btn btn-sm btn-success me-1" onClick={() => changeStatus(l._id, 'Approved')}>Approve</button>
                      <button className="btn btn-sm btn-danger" onClick={() => changeStatus(l._id, 'Rejected')}>Reject</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
