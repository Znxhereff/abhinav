import './Hero.css'

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-label">Welcome to the Battleground</div>
          <h1 className="hero-title">
            Znx <span className="highlight">Here</span>
          </h1>
          <p className="hero-subtitle">
            Professional Free Fire Player | Competitive Gamer | Content Creator
          </p>
          <p className="hero-description">
            I'm Abhinav Kumar, a passionate Free Fire pro player competing at the highest level. Join me on my esports journey as I dominate the battleground and inspire the next generation of gamers.
          </p>
          <div className="hero-cta">
            <button className="btn btn-primary">Watch Gameplay</button>
            <button className="btn btn-secondary">Get in Touch</button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="game-card">
            <div className="card-content">
              <div className="stat">
                <div className="stat-value">1000+</div>
                <div className="stat-label">Matches Won</div>
              </div>
              <div className="stat">
                <div className="stat-value">45%</div>
                <div className="stat-label">Win Rate</div>
              </div>
              <div className="stat">
                <div className="stat-value">3.2K</div>
                <div className="stat-label">Avg Kills/Match</div>
              </div>
            </div>
          </div>

          <div className="floating-orbs">
            <div className="orb orb-1"></div>
            <div className="orb orb-2"></div>
            <div className="orb orb-3"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
