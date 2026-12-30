import { useNavigate } from 'react-router'

export default function Home() {
  const navigate = useNavigate()
  return (
    <div className='hero'>
      <h1>College Events</h1>
      <p>Book your seat for fests, workshops and hackathons.</p>
      <button onClick={() => navigate('/events')}>View Events</button>
    </div>
  )
}