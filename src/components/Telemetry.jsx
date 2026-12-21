import { useState, useEffect } from 'react'

function Telemetry() {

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
          throw new Error('Unable to retrieve telemetry data')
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
          <a href="#/">Logout</a>
        </nav>

      </header>

      <main className="dashboard-content">

        <p className="dashboard-label">
          MISSION CONTROL / TELEMETRY
        </p>

        <h1>Orbital Telemetry.</h1>

        <p className="dashboard-description">
          Monitor the International Space Station's live orbital parameters.
        </p>

        {loading && <p>Receiving telemetry data...</p>}

        {error && <p className="error-message">{error}</p>}

        {issData && (

          <>

            <div className="status-card">

              <h2>LIVE TELEMETRY DATA</h2>

              <p className="live-status">
                ● SYSTEM OPERATIONAL
              </p>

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

            </div>

            <div className="dashboard-bottom">

              <div className="info-card">
                <h3>01 / ORBITAL ALTITUDE</h3>
                <p>
                  Current distance above Earth's surface.
                </p>
                <h2>{issData.altitude.toFixed(2)} km</h2>
              </div>

              <div className="info-card">
                <h3>02 / ORBITAL VELOCITY</h3>
                <p>
                  Current orbital speed of the ISS.
                </p>
                <h2>{issData.velocity.toFixed(2)} km/h</h2>
              </div>

              <div className="info-card">
                <h3>03 / SATELLITE ID</h3>
                <p>
                  International Space Station.
                </p>
                <h2>25544</h2>
              </div>

            </div>

          </>

        )}

        <a href="#/dashboard" className="tracker-back">
          ← Back to Dashboard
        </a>

      </main>

    </div>

  )

}

export default Telemetry