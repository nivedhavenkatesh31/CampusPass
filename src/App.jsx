import { Routes, Route } from 'react-router'
import AuthProvider from './components/AuthProvider'
import Navbar from './components/Navbar'
import EventList from './components/EventList'
import Home from './pages/Home'
import Events from './pages/Events'
import EventDetails from './pages/EventDetails'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Confirmed from './pages/Confirmed'
import MyBookings from './pages/MyBookings'
import NoMatch from './pages/NoMatch'

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/events' element={<Events />}>
          <Route index element={<EventList key='technical' category='technical' />} />
          <Route path='technical' element={<EventList key='technical' category='technical' />} />
          <Route path='cultural' element={<EventList key='cultural' category='cultural' />} />
        </Route>
        <Route path='/events/:eventId' element={<EventDetails />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/login' element={<Login />} />
        <Route path='/confirmed' element={<Confirmed />} />
        <Route path='/bookings' element={<MyBookings />} />
        <Route path='*' element={<NoMatch />} />
      </Routes>
    </AuthProvider>
  )
}