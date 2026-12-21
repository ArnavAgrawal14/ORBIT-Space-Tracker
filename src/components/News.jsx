function News() {

  const newsItems = [
    {
      category: 'NASA',
      title: 'Exploring the International Space Station',
      description:
        'Discover the research, experiments and activities taking place aboard the ISS.',
      link: 'https://www.nasa.gov/international-space-station/'
    },
    {
      category: 'SPACE EXPLORATION',
      title: 'The Future of Human Spaceflight',
      description:
        'Learn about the missions and technologies shaping humanity’s future in space.',
      link: 'https://www.nasa.gov/humans-in-space/'
    },
    {
      category: 'ESA',
      title: 'Discover Earth from Space',
      description:
        'Explore how satellites help scientists observe and understand our planet.',
      link: 'https://www.esa.int/Applications/Observing_the_Earth'
    }
  ]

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
          MISSION CONTROL / SPACE NEWS
        </p>

        <h1>Explore the Universe.</h1>

        <p className="dashboard-description">
          Discover space exploration, scientific discoveries
          and the latest developments in human spaceflight.
        </p>

        <section className="news-grid">

          {newsItems.map((news, index) => (

            <article className="info-card" key={index}>

              <p className="dashboard-label">
                {news.category}
              </p>

              <h2>{news.title}</h2>

              <p>{news.description}</p>

              <a
                href={news.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read More →
              </a>

            </article>

          ))}

        </section>

        <a href="#/dashboard" className="tracker-back">
          ← Back to Dashboard
        </a>

      </main>

    </div>

  )
}

export default News