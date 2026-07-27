import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useLocation } from 'react-router-dom'
import { signIn, selectIsSignedIn } from '../features/auth/authSlice'

export default function SignIn() {
  const [username, setUsername] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const isSignedIn = useSelector(selectIsSignedIn)

  const from = location.state?.from?.pathname || '/tasks'

  if (isSignedIn) {
    navigate(from, { replace: true })
    return null
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!username.trim()) return
    dispatch(signIn({ username: username.trim() }))
    navigate(from, { replace: true })
  }

  return (
    <div className="container">
      <div className="signin-box">
        <h2>Sign in to Taskly</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. alex"
            autoFocus
          />
          <button className="btn-primary" type="submit" style={{ width: '100%' }}>
            Sign in
          </button>
        </form>
        <p style={{ fontSize: 12, color: '#6b7080', marginTop: 12 }}>
          This is a mock sign-in for the assessment. It generates a bearer
          token stored in Redux and attached to API requests via
          <code> prepareHeaders</code>.
        </p>
      </div>
    </div>
  )
}
