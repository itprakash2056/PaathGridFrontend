import axios from 'axios'

const api = axios.create({
  baseURL: '/api',    // ← no more https://localhost:44318, proxy handles it
  headers: { 'Content-Type': 'application/json' }
})

// Auto-attach token to every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Auto-handle 401
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api