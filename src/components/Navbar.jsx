import { Link, useNavigate } from 'react-router'
import { useAuth } from './AuthProvider'

export default function Navbar() {
  const auth = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    auth.logout()
    navigate('/')
  }

  return (
    <nav className='primary-nav'>
      <Link to='/'>Home</Link>
      <Link to='/events'>Events</Link>
      {auth.user ? (
        <>
          <Link to='/bookings'>My Bookings</Link>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
          <Link to='/login'>Login</Link>
          <Link to='/signup'>Signup</Link>
        </>
      )}
    </nav>
  )
}