import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null) // {name, role: 'pilgrim' | 'committee'}

  // restore from localStorage
  useEffect(() => {
    const raw = localStorage.getItem('auth_user')
    if (raw) setUser(JSON.parse(raw))
  }, [])

  const login = ({ name, role }) => {
    const u = { name, role }
    setUser(u)
    localStorage.setItem('auth_user', JSON.stringify(u))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('auth_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
