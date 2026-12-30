import { useState } from 'react'
import { useNavigate } from 'react-router'
import axios from 'axios'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()   // stops the page from reloading

    
    axios.post('http://localhost:5000/users', { name: name, email: email, pass: password })
      .then(() => {
        alert('Signup successful')
        navigate('/login')
      })
      .catch(() => alert('Server is not running'))
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Sign up</h1>

      <label>Name</label>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />

      <label>Email</label>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

      <label>Password</label>
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

      <button type="submit">Sign up</button>
    </form>
  )
}