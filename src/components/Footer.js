import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-item">
          <h3>Royal College</h3>
          <p>Located in Rourkela, Odisha. We provide top-tier hospitality training with 100% placement assurance in Star Hotels, Airlines, and more.</p>
        </div>
        <div className="footer-item">
          <h3>Quick Links</h3>
          <Link to="/admission">Admission Process</Link>
          <Link to="/partners">Our Partners</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
        <div className="footer-item">
          <h3>Contact</h3>
          <p>Civil Township, Rourkela</p>
          <p>Phone: 7606884917</p>
        </div>
      </div>
      <div style={{ textAlign: 'center', borderTop: '1px solid #333', paddingTop: '20px', marginTop: '30px', fontSize: '0.9rem' }}>
        <p>&copy; 2025 Royal College of Hospitality Management.</p>
      </div>
    </footer>
  );
}

export default Footer;