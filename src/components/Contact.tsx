import { useState } from 'react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  const socialLinks = [
    {
      icon: '▶',
      name: 'YouTube',
      url: '#',
      color: '#ff0000',
    },
    {
      icon: '📱',
      name: 'Instagram',
      url: '#',
      color: '#E4405F',
    },
    {
      icon: '🎮',
      name: 'Twitch',
      url: '#',
      color: '#9146FF',
    },
    {
      icon: '𝕏',
      name: 'Twitter',
      url: '#',
      color: '#000000',
    },
    {
      icon: '💬',
      name: 'Discord',
      url: '#',
      color: '#5865F2',
    },
    {
      icon: '📧',
      name: 'Email',
      url: 'mailto:contact@znxhere.com',
      color: '#ff6b35',
    },
  ]

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <div className="header-underline"></div>
        </div>

        <div className="contact-content">
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message here..."
                  rows={5}
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Send Message
              </button>

              {submitted && <div className="success-message">Message sent successfully!</div>}
            </form>
          </div>

          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <h4>Location</h4>
              <p>India</p>
            </div>

            <div className="info-card">
              <div className="info-icon">💼</div>
              <h4>Business Inquiries</h4>
              <p>partnerships@znxhere.com</p>
            </div>

            <div className="info-card">
              <div className="info-icon">⏰</div>
              <h4>Response Time</h4>
              <p>24-48 hours</p>
            </div>

            <div className="social-section">
              <h4>Connect on Social Media</h4>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    title={social.name}
                    className="social-link"
                    style={{ '--color': social.color } as React.CSSProperties}
                  >
                    <span className="social-icon">{social.icon}</span>
                    <span className="social-tooltip">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
