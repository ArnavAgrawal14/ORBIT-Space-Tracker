function Settings() {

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
          MISSION CONTROL / SETTINGS
        </p>

        <h1>Application Settings.</h1>

        <p className="dashboard-description">
          Manage your ORBIT application preferences.
        </p>

        <section className="settings-grid">

          <article className="info-card">
            <h2>Application</h2>
            <p>ORBIT Space Tracking Platform</p>
            <p>Version 1.0</p>
          </article>

          <article className="info-card">
            <h2>Data Updates</h2>
            <p>ISS position data refreshes automatically every 10 seconds.</p>
          </article>

          <article className="info-card">
            <h2>Data Source</h2>
            <p>International Space Station tracking data.</p>
            <a
              href="https://wheretheiss.at/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Data Provider →
            </a>
          </article>

        </section>

        <a href="#/dashboard" className="tracker-back">
          ← Back to Dashboard
        </a>

      </main>

    </div>

  )

}

export default Settings