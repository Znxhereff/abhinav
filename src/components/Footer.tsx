import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Znx Here</h4>
          <p>Professional Free Fire Player | Competitive Gamer | Content Creator</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#portfolio">Portfolio</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Follow Me</h4>
          <div className="footer-socials">
            <a href="#" title="YouTube">
              ▶
            </a>
            <a href="#" title="Instagram">
              📱
            </a>
            <a href="#" title="Twitch">
              🎮
            </a>
            <a href="#" title="Twitter">
              𝕏
            </a>
          </div>
        </div>
      </div>

      <div className="footer-divider"></div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Znx Here. All rights reserved. Abhinav Kumar.</p>
        <p className="footer-credit">
          Designed & Built with passion for the gaming community
        </p>
      </div>
    </footer>
  )
}

export default Footer
