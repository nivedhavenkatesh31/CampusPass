import { useEffect, useState } from 'react'
import { Navigate } from 'react-router'
import axios from 'axios'
import { useAuth } from '../components/AuthProvider'

const API = 'http://localhost:5000/bookings'

export default function MyBookings() {
  const auth = useAuth()
  const [bookings, setBookings] = useState([])

  // get all bookings when the page opens
  useEffect(() => {
    axios.get(API).then((res) => setBookings(res.data))
  }, [])

  
  if (!auth.user) return <Navigate to='/login' />


  const mine = []
  for (const b of bookings) {
    if (b.userId === auth.user.id) {
      mine.push(b)
    }
  }

  const handleCancel = (id) => {
    axios.delete(`${API}/${id}`)
      .then(() => {
      
        const remaining = []
        for (const b of bookings) {
          if (b.id !== id) {
            remaining.push(b)
          }
        }
        setBookings(remaining)
      })
  }

  return (
    <div>
      <h1>My Bookings</h1>
      {mine.length === 0 && <p>No bookings yet</p>}
      {mine.map((b) => (
        <p key={b.id}>
          {b.title} <button onClick={() => handleCancel(b.id)}>Cancel</button>
        </p>
      ))}
    </div>
  )
}