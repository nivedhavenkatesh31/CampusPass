import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import axios from 'axios'

export default function EventList({ category }) {
  const [events, setEvents] = useState([])
  const [search, setSearch] = useState('')
  const [date, setDate] = useState('')

  useEffect(() => {
    axios.get('http://localhost:5000/events')
      .then((res) => setEvents(res.data))
  }, [])

  return (
    <div>
      <input placeholder='Search' value={search} onChange={(e) => setSearch(e.target.value)} />
      <input type='date' value={date} onChange={(e) => setDate(e.target.value)} />

      {events.map((e) => {
        const sameCategory = e.category === category
        const sameName = e.title.toLowerCase().includes(search.toLowerCase())
        const sameDate = date === '' || e.date === date

        if (sameCategory && sameName && sameDate) {
          return (
            <p key={e.id} className='event-card'>
              <Link to={`/events/${e.id}`}>{e.title}</Link>
              <span>{e.date}</span>
            </p>
          )
        }
      })}
    </div>
  )
}