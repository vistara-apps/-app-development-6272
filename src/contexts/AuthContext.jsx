import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: '1',
    email: 'demo@clipcraft.ai',
    subscriptionTier: 'creator'
  })
  const [isAuthenticated, setIsAuthenticated] = useState(true)

  const login = async (email, password) => {
    // Simulate login
    setUser({ id: '1', email, subscriptionTier: 'creator' })
    setIsAuthenticated(true)
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
  }

  const value = {
    user,
    isAuthenticated,
    login,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}