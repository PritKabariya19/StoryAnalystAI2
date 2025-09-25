import React from 'react';
import './App.css'; // Import the CSS file

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-left">
            <h2 className="footer-logo">Job<span className="highlight">Hunt</span></h2>
            <p className="footer-text">© 2024 Your Company. All rights reserved.</p>
          </div>

          <div className="footer-social">
            <a href="https://facebook.com" aria-label="Facebook" className="footer-social-icon">
              {/* SVG code */}
            </a>
            <a href="https://twitter.com" aria-label="Twitter" className="footer-social-icon">
              {/* SVG code */}
            </a>
            <a href="https://linkedin.com" aria-label="LinkedIn" className="footer-social-icon">
              {/* SVG code */}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
