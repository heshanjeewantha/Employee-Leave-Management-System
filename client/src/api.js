const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

async function request(path, options = {}) {
  const headers = options.headers || {}
  const token = localStorage.getItem('token')
  if (token) headers['Authorization'] = `Bearer ${token}`
  headers['Content-Type'] = 'application/json'

  const res = await fetch(BASE + path, { ...options, headers })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw data
  return data
}

export const login = (email, password) => request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
export const getMyLeaves = () => request('/leaves/my-leaves')
export const getAllLeaves = () => request('/leaves/all')
export const createLeave = (payload) => request('/leaves', { method: 'POST', body: JSON.stringify(payload) })
export const updateStatus = (id, status) => request(`/leaves/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) })

export default { login, getMyLeaves, getAllLeaves, createLeave, updateStatus }
