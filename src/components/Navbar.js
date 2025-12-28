import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/rchm_logo.png'; // Importing the logo

function Navbar() {
  return (
    <>
      <div className="top-bar">
        <span><i className="fas fa-phone-alt"></i> Admission Helpline: 7606884917, 9776682479</span>
        <span><i className="fas fa-envelope"></i> royalcollegegroups@gmail.com</span>
      </div>

      <nav>
        <div className="logo-container">
          <Link to="/" className="logo-img-link">
            <img src={logo} alt="Royal College Logo" />
          </Link>
          <div className="logo-text">
            ROYAL COLLEGE<br />
            <span>OF HOSPITALITY & MANAGEMENT</span>
          </div>
        </div>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/partners">Training Partners</Link></li>
          <li><Link to="/admission">Admission</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <Link to="/admission" className="cta-btn">Apply Now</Link>
      </nav>
    </>
  );
}

export default Navbar;