import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>InteriorDesign Co.</h3>
          <p>Creating beautiful and functional spaces that reflect your unique style and personality.</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="LinkedIn">💼</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li>Residential Design</li>
            <li>Commercial Design</li>
            <li>Space Planning</li>
            <li>Color Consultation</li>
            <li>Furniture Selection</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>📧 info@interiordesignco.com</p>
          <p>📞 (555) 123-4567</p>
          <p>📍 123 Design Street, Creative City, CC 12345</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 InteriorDesign Co. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
