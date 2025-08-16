import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from '@/components/Navbar.jsx'
import Home from '@/pages/Home.jsx'
import PilgrimLogin from '@/pages/PilgrimLogin.jsx'
import CommitteeLogin from '@/pages/CommitteeLogin.jsx'
import Dashboard from '@/pages/Dashboard.jsx'
import ProtectedRoute from '@/components/ProtectedRoute.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login/pilgrim" element={<PilgrimLogin />} />
        <Route path="/login/committee" element={<CommitteeLogin />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={['committee', 'pilgrim']}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
