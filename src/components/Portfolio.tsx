import './Portfolio.css'

function Portfolio() {
  const achievements = [
    {
      title: 'National Championship 2024',
      category: 'Tournament',
      description: '1st Place - Secured victory in the prestigious National Free Fire Championship',
      date: '2024',
      icon: '🏆',
    },
    {
      title: 'Regional Invitational Series',
      category: 'Tournament',
      description: '3x Champion - Dominated the regional invitational tournaments consecutively',
      date: '2023-2024',
      icon: '🥇',
    },
    {
      title: 'Content Creator Milestone',
      category: 'Community',
      description: 'Reached 50K+ followers across streaming platforms. Building esports community',
      date: '2024',
      icon: '📱',
    },
    {
      title: 'Professional Team Captain',
      category: 'Team',
      description: 'Leading a competitive squad to victory in major esports tournaments',
      date: '2023-2024',
      icon: '👥',
    },
    {
      title: 'Gaming Sponsorships',
      category: 'Partnerships',
      description: 'Official partnerships with premium gaming peripherals and energy drink brands',
      date: '2024',
      icon: '🤝',
    },
    {
      title: 'Streaming Success',
      category: 'Content',
      description: 'Regular live streams with 5K+ concurrent viewers during tournaments',
      date: '2024',
      icon: '📺',
    },
  ]

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="section-header">
          <h2>Achievements & Portfolio</h2>
          <div className="header-underline"></div>
        </div>

        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <div key={index} className="achievement-card">
              <div className="achievement-icon">{achievement.icon}</div>
              <h3>{achievement.title}</h3>
              <div className="achievement-category">{achievement.category}</div>
              <p>{achievement.description}</p>
              <div className="achievement-date">{achievement.date}</div>
            </div>
          ))}
        </div>

        <div className="highlights">
          <h3>Notable Highlights</h3>
          <div className="highlights-list">
            <div className="highlight-item">
              <span className="highlight-dot"></span>
              <span>Avg. Placement: Top 3 in every competitive tournament</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-dot"></span>
              <span>Highest Kill Count: 28 kills in a single ranked match</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-dot"></span>
              <span>Tournament Earnings: 500K+ Prize Pool Winnings</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-dot"></span>
              <span>Performance: Consistently ranked in Global Top 100 Players</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Portfolio
