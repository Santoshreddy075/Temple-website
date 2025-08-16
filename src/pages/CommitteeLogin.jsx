import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext.jsx'

export default function CommitteeLogin() {
  const [name, setName] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = (e) => {
    e.preventDefault()
    // later: validate with backend & restrict committee accounts
    login({ name: name || 'Committee Member', role: 'committee' })
    navigate('/dashboard')
  }

  return (
    <div style={{ padding: 24 }}>
      <h2>Committee Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
