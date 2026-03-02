import './About.css'

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2>About Me</h2>
          <div className="header-underline"></div>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p>
              I'm Abhinav Kumar, a professional Free Fire player known as <strong>Znx Here</strong> in the gaming community. With years of competitive experience, I've honed my skills in strategy, reflexes, and game awareness to become one of the most formidable players on the battleground.
            </p>
            <p>
              My journey in esports has been marked by consistent victories, tournament placements, and a deep passion for pushing the boundaries of competitive gaming. I believe in the power of dedication, practice, and innovation to achieve excellence.
            </p>
            <p>
              Beyond gameplay, I'm committed to growing the esports community through streaming, content creation, and mentoring aspiring players who want to reach the professional level.
            </p>

            <div className="skills">
              <h3>Core Competencies</h3>
              <div className="skills-grid">
                <div className="skill-item">
                  <div className="skill-icon">🎮</div>
                  <div className="skill-name">Map Control</div>
                </div>
                <div className="skill-item">
                  <div className="skill-icon">⚡</div>
                  <div className="skill-name">Quick Decision Making</div>
                </div>
                <div className="skill-item">
                  <div className="skill-icon">🎯</div>
                  <div className="skill-name">Precision Aiming</div>
                </div>
                <div className="skill-item">
                  <div className="skill-icon">👥</div>
                  <div className="skill-name">Team Coordination</div>
                </div>
                <div className="skill-item">
                  <div className="skill-icon">🛡️</div>
                  <div className="skill-name">Defensive Strategy</div>
                </div>
                <div className="skill-item">
                  <div className="skill-icon">🚀</div>
                  <div className="skill-name">Aggressive Gameplay</div>
                </div>
              </div>
            </div>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <div className="stat-number">5+</div>
              <div className="stat-description">Years in Esports</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">20+</div>
              <div className="stat-description">Tournament Wins</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">50K+</div>
              <div className="stat-description">Community Following</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">4.5</div>
              <div className="stat-description">K/D Ratio</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
