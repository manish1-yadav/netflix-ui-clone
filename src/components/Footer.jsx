import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-title">Questions? Contact us.</h3>
        </div>
        <div className="footer-links">
          <div className="footer-column">
            <a href="#" className="footer-link">FAQ</a>
            <a href="#" className="footer-link">Investor Relations</a>
            <a href="#" className="footer-link">Privacy</a>
            <a href="#" className="footer-link">Speed Test</a>
          </div>
          <div className="footer-column">
            <a href="#" className="footer-link">Help Center</a>
            <a href="#" className="footer-link">Jobs</a>
            <a href="#" className="footer-link">Cookie Preferences</a>
            <a href="#" className="footer-link">Legal Notices</a>
          </div>
          <div className="footer-column">
            <a href="#" className="footer-link">Account</a>
            <a href="#" className="footer-link">Ways to Watch</a>
            <a href="#" className="footer-link">Corporate Information</a>
            <a href="#" className="footer-link">Only on Netflix</a>
          </div>
          <div className="footer-column">
            <a href="#" className="footer-link">Media Center</a>
            <a href="#" className="footer-link">Terms of Use</a>
            <a href="#" className="footer-link">Contact Us</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-text">Netflix Clone - UI Recreation</p>
          <p className="footer-text">© 2024 Netflix Clone. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

