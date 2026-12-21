import { useState, useEffect } from 'react'

function Dashboard() {

  const [issData, setIssData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    async function fetchISSData() {
      try {
        const response = await fetch(
          'https://api.wheretheiss.at/v1/satellites/25544'
        )

        if (!response.ok) {
          throw new Error('Unable to fetch ISS data')
        }

        const data = await response.json()

        setIssData(data)
        setError('')

      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchISSData()

    const interval = setInterval(fetchISSData, 10000)

    return () => clearInterval(interval)

  }, [])

  return (

    <div className="dashboard">

      <header className="dashboard-header">

        <h2>ORBIT<span>.</span></h2>

        <nav>
          <a href="#/dashboard">Dashboard</a>
          <a href="#/tracker">Tracker</a>
          <a href="#/telemetry">Telemetry</a>
          <a href="#/news">News</a>
          <a href="#/settings">Settings</a>
          <a href="#/">Logout</a>
        </nav>

      </header>

      <main className="dashboard-content">

        <p className="dashboard-label">
          MISSION CONTROL / OVERVIEW
        </p>

        <h1>Welcome to Mission Control.</h1>

        <p className="dashboard-description">
          Monitor humanity's orbital laboratory in real time.
        </p>

        <div className="status-card">

          <h2>INTERNATIONAL SPACE STATION</h2>

          <p className="live-status">
            ● LIVE ORBITAL DATA
          </p>

          {loading && <p>Connecting to satellite...</p>}

          {error && <p>{error}</p>}

          {issData && (

            <div className="iss-grid">

              <div className="iss-item">
                <h3>Latitude</h3>
                <p>{issData.latitude.toFixed(4)}°</p>
              </div>

              <div className="iss-item">
                <h3>Longitude</h3>
                <p>{issData.longitude.toFixed(4)}°</p>
              </div>

              <div className="iss-item">
                <h3>Altitude</h3>
                <p>{issData.altitude.toFixed(2)} km</p>
              </div>

              <div className="iss-item">
                <h3>Velocity</h3>
                <p>{issData.velocity.toFixed(2)} km/h</p>
              </div>

            </div>

          )}

        </div>

        <div className="dashboard-bottom">

          <div className="info-card">
            <h3>01 / TRACKER</h3>
            <p>Follow the ISS as it travels around Earth.</p>
            <a href="#/tracker">Explore Tracker →</a>
          </div>

          <div className="info-card">
            <h3>02 / TELEMETRY</h3>
            <p>Explore orbital readings and mission data.</p>
            <a href="#/telemetry">View Telemetry →</a>
          </div>

          <div className="info-card">
            <h3>03 / SPACE NEWS</h3>
            <p>Discover the latest developments in space.</p>
            <a href="#/news">Read News →</a>
          </div>

        </div>

      </main>

    </div>

  )
}

export default Dashboard