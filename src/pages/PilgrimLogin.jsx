import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext.jsx'

export default function PilgrimLogin() {
  const [name, setName] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = (e) => {
    e.preventDefault()
    login({ name: name || 'Pilgrim', role: 'pilgrim' })
    navigate('/dashboard')
  }

  return (
    <div style={{ padding: 24 }}>
      <h2>Pilgrim Login</h2>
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
