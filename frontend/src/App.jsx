import { useState, useEffect } from 'react'
import axios from './api/axios'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/api/me', { withCredentials: true })
      .then(res => setUser(res.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  const loginWithGoogle = () => {
    window.location.href = '/auth/google'
  }

  const logout = () => {
    axios.post('/api/logout', { withCredentials: true })
      .then(() => setUser(null))
  }

  if (loading) return <div>Loading...</div>

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
      <h1>My App</h1>

      {!user ? (
        <div>
          <p>Please log in to continue.</p>
          <button
            onClick={loginWithGoogle}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 24px',
              fontSize: '16px',
              fontWeight: '500',
              background: '#fff',
              border: '1px solid #dadce0',
              borderRadius: '4px',
              cursor: 'pointer',
              boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
            }}
          >
            <img
              src="https://developers.google.com/identity/images/g-logo.png"
              alt="Google"
              width="18"
              height="18"
            />
            Sign in with Google
          </button>
        </div>
      ) : (
        <div>
          <h2>Welcome, {user.fullName || user.email}!</h2>
          <p>You are successfully logged in.</p>
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </div>
  )
}

export default App
