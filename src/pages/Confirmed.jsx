import { useNavigate } from 'react-router'

export default function Confirmed() {
  const navigate = useNavigate()
  return (
    <div className='card'>
      <h1>Booking Confirmed</h1>
      <button onClick={() => navigate('/bookings')}>See My Bookings</button>
    </div>
  )
}