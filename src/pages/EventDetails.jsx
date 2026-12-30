import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import axios from 'axios'
import { useAuth } from '../components/AuthProvider'

export default function EventDetails() {
  const { eventId } = useParams()
  const navigate = useNavigate()
  const auth = useAuth()

  const [event, setEvent] = useState(null)
  const [bookings, setBookings] = useState([])

  // get the event and all bookings
  useEffect(() => {
    axios.get('http://localhost:5000/events/' + eventId)
      .then((res) => setEvent(res.data))
    axios.get('http://localhost:5000/bookings')
      .then((res) => setBookings(res.data))
  }, [eventId])

  if (event === null) {
    return <p>Loading...</p>
  }

  // keep only the bookings for this event
  const eventBookings = []
  for (const b of bookings) {
    if (b.eventId === eventId) {
      eventBookings.push(b)
    }
  }

  // count the seats left
  const seatsLeft = event.seats - eventBookings.length

  // check if I have already booked
  let alreadyBooked = false
  for (const b of eventBookings) {
    if (auth.user && b.userId === auth.user.id) {
      alreadyBooked = true
    }
  }

  const handleBook = () => {
    if (!auth.user) {
      navigate('/login')
      return
    }

    axios.post('http://localhost:5000/bookings', {
      eventId: eventId,
      userId: auth.user.id,
      title: event.title
    })
      .then(() => navigate('/confirmed'))
  }

  // choose what to show at the bottom
  let action = <button onClick={handleBook}>Book Now</button>

  if (alreadyBooked) {
    action = <p>You have already booked this event</p>
  } else if (seatsLeft <= 0) {
    action = <p>Event is full</p>
  }

  return (
    <div className='card'>
      <h1>{event.title}</h1>
      <p>Date: {event.date}</p>
      <p>Venue: {event.venue}</p>
      <p>Seats left: {seatsLeft}</p>
      {action}
    </div>
  )
}