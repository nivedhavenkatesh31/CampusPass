import { useState } from 'react'
import { useNavigate } from 'react-router'
import axios from 'axios'
import { useAuth } from '../components/AuthProvider'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const auth = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()

    axios.get('http://localhost:5000/users')
      .then((res) => {
        // check the users one by one
        let user = null
        for (const u of res.data) {
          if (u.email === email && u.pass === password) {
            user = u
          }
        }

        if (user) {
          // save the login details in db.json
          axios.post('http://localhost:5000/logins', {
            userId: user.id,
            name: user.name,
            email: user.email,
            time: new Date().toLocaleString()
          })
          auth.login(user)
          navigate('/events')
        } else {
          alert('Wrong email or password')
        }
      })
      .catch((err) => alert(err.message))
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Login</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Login</button>
      <p>Example: demo@example.com / demo123</p>
    </form>
  )
}