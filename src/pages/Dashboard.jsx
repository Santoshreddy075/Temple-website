import { useAuth } from '@/context/AuthContext.jsx'

export default function Dashboard() {
  const { user } = useAuth()
  return (
    <div style={{ padding: 24 }}>
      <h2>Dashboard</h2>
      {user?.role === 'committee' ? (
        <ul>
          <li>Manage events</li>
          <li>Approve bookings</li>
          <li>View donations</li>
          <li>Audit logs</li>
        </ul>
      ) : (
        <ul>
          <li>Book pooja</li>
          <li>My bookings</li>
          <li>Donation history</li>
        </ul>
      )}
    </div>
  )
}
