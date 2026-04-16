import { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
      setIsAuthenticated(true)
    }
    setIsLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      const response = await authService.login({ email, password })
      if (response.data.success) {
        const userData = response.data.data.user
        setUser(userData)
        setIsAuthenticated(true)
        localStorage.setItem('user', JSON.stringify(userData))
        if (response.data.data.token) {
          localStorage.setItem('token', response.data.data.token)
        }
        return { success: true }
      }
      return { success: false, message: response.data.message }
    } catch (error) {
      const message = error.response?.data?.message || 'Login gagal'
      return { success: false, message }
    }
  }

  const register = async (data) => {
    try {
      const response = await authService.register(data)
      if (response.data.success) {
        const userData = response.data.data.user
        setUser(userData)
        setIsAuthenticated(true)
        localStorage.setItem('user', JSON.stringify(userData))
        if (response.data.data.token) {
          localStorage.setItem('token', response.data.data.token)
        }
        return { success: true }
      }
      return { success: false, message: response.data.message, errors: response.data.errors }
    } catch (error) {
      const message = error.response?.data?.message || 'Registrasi gagal'
      const errors = error.response?.data?.errors
      return { success: false, message, errors }
    }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
