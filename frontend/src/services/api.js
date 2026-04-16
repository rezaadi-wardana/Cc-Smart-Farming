import axios from 'axios'

const api = axios.create({
  baseURL: '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

export const authService = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
}

export const landService = {
  getAll: () => api.get('/lands'),
  getById: (id) => api.get(`/lands/${id}`),
  create: (data) => api.post('/lands', data),
  update: (id, data) => api.put(`/lands/${id}`, data),
  delete: (id) => api.delete(`/lands/${id}`),
  toggleWatering: (id) => api.post(`/lands/${id}/toggle-watering`),
  toggleFertilizing: (id) => api.post(`/lands/${id}/toggle-fertilizing`),
}

export const userService = {
  getCurrent: () => api.get('/user'),
  update: (data) => api.put('/user', data),
  updatePassword: (data) => api.post('/user/password', data),
}

export const weatherService = {
  getCurrent: () => api.get('/weather'),
}

export const statisticsService = {
  get: (landId = 'all', period = 'daily') => 
    api.get('/statistics', { params: { land_id: landId, period } }),
  getWeather: () => api.get('/statistics/weather'),
}

export default api
