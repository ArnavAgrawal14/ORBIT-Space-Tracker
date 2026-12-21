import { useState, useEffect } from 'react'
import './App.css'
import Dashboard from './components/Dashboard'
import Login from './components/Login'
import Tracker from './components/Tracker'
import Telemetry from './components/Telemetry'
import News from './components/News'
import Settings from './components/Settings'

function App() {

  const [currentPage, setCurrentPage] = useState(
    window.location.hash || '#/'
  )

  useEffect(() => {

    const handleNavigation = () => {
      setCurrentPage(window.location.hash || '#/')
    }

    window.addEventListener('hashchange', handleNavigation)

    return () => {
      window.removeEventListener('hashchange', handleNavigation)
    }

  }, [])

  if (currentPage === '#/login') {
    return <Login />
  }

  if (currentPage === '#/dashboard') {
    return <Dashboard />
  }

  if (currentPage === '#/tracker') {
    return <Tracker />
  }

  if (currentPage === '#/telemetry') {
    return <Telemetry />
  }

  if (currentPage === '#/news') {
    return <News />
  }

  if (currentPage === '#/login') {
    return <Login />
  }

  if (currentPage === '#/settings') {
    return <Settings />
  }

  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <h2 className="logo">ORBIT<span>.</span></h2>

        <div className="nav-links">
          <a href="#/">Home</a>
          <a href="#/login">Log in</a>
        </div>
      </nav>

      {/* Landing Page */}
      <main className="landing">

        <section className="hero-section">

          <p className="eyebrow">
            LIVE SPACE STATION TRACKING
          </p>

          <h1>
            THE INTERNATIONAL
            <br />
            SPACE STATION
          </h1>

          <p className="subtitle">
            Explore the orbit. Track the mission.
            Discover where humanity lives beyond Earth.
          </p>

          <div className="orbit-visual">
            <div className="earth"></div>
            <div className="satellite">✦</div>
          </div>

          <a href="#/login" className="launch-button">
            Log in to launch →
          </a>

        </section>

      </main>

    </div>
  )
}

export default App