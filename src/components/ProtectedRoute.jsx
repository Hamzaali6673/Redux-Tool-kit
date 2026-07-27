import { useSelector } from 'react-redux'
import { Navigate, useLocation, Outlet } from 'react-router-dom'
import { selectIsSignedIn } from '../features/auth/authSlice'

export default function ProtectedRoute() {
  const isSignedIn = useSelector(selectIsSignedIn)
  const location = useLocation()

  if (!isSignedIn) {
    return <Navigate to="/signin" state={{ from: location }} replace />
  }

  return <Outlet />
}
