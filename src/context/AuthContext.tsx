import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import api from '../api/api'
import { User } from '../types'

interface AuthContextType {
  isAuthenticated: boolean
  isLoading: boolean
  user: User | null
  token: string | null
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  checkAuth: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>(null!)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'))
  const navigate = useNavigate()

  // Set the auth token in axios headers and localStorage
  const setAuthToken = useCallback((newToken: string | null) => {
    if (newToken) {
      api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
      localStorage.setItem('token', newToken)
    } else {
      delete api.defaults.headers.common['Authorization']
      localStorage.removeItem('token')
    }
    setToken(newToken)
  }, [])

  const checkAuth = useCallback(async () => {
    setIsLoading(true)
    try {
      // If we have a token in localStorage, set it in axios headers
      const storedToken = localStorage.getItem('token')
      if (storedToken) {
        api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`
      }

      const response = await api.get('/auth/me')
      setIsAuthenticated(true)
      setUser(response.data.data.user)
      setAuthToken(response.data.token || storedToken)
    } catch (error) {
      console.log('error', error)
      setIsAuthenticated(false)
      setUser(null)
      setAuthToken(null)
    } finally {
      setIsLoading(false)
    }
  }, [setAuthToken])

  const login = async (email: string, password: string) => {
    try {
      const response = await api.post('/auth/login', { email, password })
      setIsAuthenticated(true)
      setUser(response.data.data.user)
      setAuthToken(response.data.token)
      navigate('/')
    } catch (error) {
      throw error
    }
  }

  const signup = async (email: string, password: string, name: string) => {
    try {
      const response = await api.post('/auth/signup', { email, password, name })
      setIsAuthenticated(true)
      setUser(response.data.data.user)
      setAuthToken(response.data.token)
      navigate('/')
    } catch (error) {
      throw error
    }
  }

  const logout = async () => {
    try {
      await api.get('/auth/logout')
      setIsAuthenticated(false)
      setUser(null)
      setAuthToken(null)
      navigate('/login')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  const value = useMemo(
    () => ({
      isAuthenticated,
      isLoading,
      user,
      token,
      login,
      signup,
      logout,
      checkAuth
    }),
    [isAuthenticated, isLoading, user, token, login, signup, logout, checkAuth]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
