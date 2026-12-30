import { createContext, useContext, useState } from 'react'
/*AuthProvider has one purpose: to let every page know who is logged in.
When you log in, the information starts in the Login page. But other parts need it too:
Event details: who is booking?*/

const AuthContext = createContext(null)

 // localstorage is a default object localStorage.setItem('name', 'Nivedha')	save
/*localStorage.getItem('name')	read (gives null if nothing is saved)
localStorage.removeItem('name')	delete one item
localStorage.clear()	delete everything for this site*/

export default function AuthProvider(props) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')))// since we cant use plain text as object in further code, we are converting it into object using json.parse

  const login = (u) => {
    const saved = { id: u.id, name: u.name }
    //localstorssage acts like a notebook, even if u forget while refreshing u could get details  from it
    localStorage.setItem('user', JSON.stringify(saved))
    setUser(saved)
  }
  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {props.children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)