import { useState, useEffect } from 'react'

function Tracker() {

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
          throw new Error('Unable to retrieve ISS data')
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

    <div className="tracker-page">

      <header className="dashboard-header">

        <h2>ORBIT<span>.</span></h2>

        <nav>
          <a href="#/dashboard">Dashboard</a>
          <a href="#/tracker">Tracker</a>
          <a href="#/telemetry">Telemetry</a>
          <a href="#/news">News</a>
          <a href="#/">Logout</a>
        </nav>

      </header>

      <main className="tracker-content">

        <p className="dashboard-label">
          MISSION CONTROL / TRACKER
        </p>

        <h1>Track the Station.</h1>

        <p className="dashboard-description">
          Follow the International Space Station as it travels around Earth.
        </p>

        {/* Orbital visualization */}

        <section className="orbit-visual">

          <div className="orbit-ring">
            <div className="earth"></div>
            <div className="iss-marker"></div>
          </div>

          <div className="orbit-info">
            <h2>INTERNATIONAL SPACE STATION</h2>
            <p>ORBITAL VISUALIZATION</p>
            <span>ILLUSTRATIVE</span>
          </div>

        </section>

        {/* Live ISS information */}

        <section className="tracker-data">

          <h2>LIVE POSITION DATA</h2>

          {loading && <p>Connecting to ISS...</p>}

          {error && <p className="error-message">{error}</p>}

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

        </section>

        <a href="#/dashboard" className="tracker-back">
          ← Back to Dashboard
        </a>

      </main>

    </div>

  )

}

export default Tracker