import { useState } from 'react'

function Login() {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  function handleLogin(event) {
    event.preventDefault()

    if (!username || !password) {
      setMessage('Please enter both username and password.')
      return
    }

    window.location.hash = '#/dashboard'
  }

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>Welcome Back</h1>

        <p>Enter your credentials to access Mission Control.</p>

        <form onSubmit={handleLogin}>

          <label>Username</label>

          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <button type="submit">
            Launch Mission →
          </button>

          {message && <p className="login-message">{message}</p>}

        </form>

        <a href="#/" className="back-home">
          ← Back to Home
        </a>

      </div>

    </div>
  )
}

export default Login