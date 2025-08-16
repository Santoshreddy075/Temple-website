import { Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  return (
    <nav style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
      <Link to="/">Home</Link> <Link to="/login/pilgrim">Pilgrim Login</Link>{' '}
      <Link to="/login/committee">Committee Login</Link>{' '}
      <Link to="/dashboard">Dashboard</Link>
      <span style={{ float: 'right' }}>
        {user ? (
          <>
            {user.name} ({user.role}) <button onClick={logout}>Logout</button>
          </>
        ) : (
          'Not logged in'
        )}
      </span>
    </nav>
  )
}
