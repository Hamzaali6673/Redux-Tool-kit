import { NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { signOut, selectIsSignedIn, selectUsername } from '../features/auth/authSlice'

export default function NavBar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isSignedIn = useSelector(selectIsSignedIn)
  const username = useSelector(selectUsername)

  const handleSignOut = () => {
    dispatch(signOut())
    navigate('/')
  }

  return (
    <nav>
      <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
        Home
      </NavLink>
      <NavLink to="/tasks" className={({ isActive }) => (isActive ? 'active' : '')}>
        Tasks
      </NavLink>
      <NavLink to="/saved" className={({ isActive }) => (isActive ? 'active' : '')}>
        Saved
      </NavLink>
      <div className="nav-spacer" />
      {isSignedIn ? (
        <>
          <span className="nav-user">Signed in as {username}</span>
          <button className="btn-secondary" onClick={handleSignOut}>
            Sign out
          </button>
        </>
      ) : (
        <NavLink to="/signin" className={({ isActive }) => (isActive ? 'active' : '')}>
          Sign in
        </NavLink>
      )}
    </nav>
  )
}
