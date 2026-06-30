import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">🏠</span>
              <h3><span className="logo-highlight">The</span>Tolet</h3>
            </div>
            <p>Find your dream property with TheTolet. We provide the best real estate solutions.</p>
            <div className="social-links">
              <button onClick={() => window.open('https://facebook.com', '_blank')}><FaFacebook /></button>
              <button onClick={() => window.open('https://twitter.com', '_blank')}><FaTwitter /></button>
              <button onClick={() => window.open('https://instagram.com', '_blank')}><FaInstagram /></button>
              <button onClick={() => window.open('https://linkedin.com', '_blank')}><FaLinkedin /></button>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><button onClick={() => scrollToSection('home')}>Home</button></li>
              <li><button onClick={() => scrollToSection('properties')}>Properties</button></li>
              <li><button onClick={() => scrollToSection('features')}>Features</button></li>
              <li><button onClick={() => scrollToSection('how-it-works')}>How It Works</button></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><button onClick={() => alert('FAQ Page')}>FAQ</button></li>
              <li><button onClick={() => alert('Privacy Policy')}>Privacy Policy</button></li>
              <li><button onClick={() => alert('Terms of Service')}>Terms of Service</button></li>
              <li><button onClick={() => scrollToSection('contact')}>Contact Us</button></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul className="contact-info">
              <li><FaMapMarkerAlt /> 123 Main Street, New York</li>
              <li><FaPhone /> +1 (555) 123-4567</li>
              <li><FaEnvelope /> info@thetolet.com</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 TheTolet. All rights reserved. | Made with ❤️ for property lovers</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;