import { Link, Outlet } from 'react-router'

export default function Events() {
  return (
    <div>
      <h1>Events</h1>
      <nav className='tabs'>
        <Link to='technical'>Technical</Link>
        <Link to='cultural'>Cultural</Link>
      </nav>
      <Outlet />
    </div>
  )
}