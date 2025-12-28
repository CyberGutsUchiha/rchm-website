import React from 'react';
import { Link } from 'react-router-dom';
import bgImage from '../assets/bgimage.jpg';

function Home() {
  return (
    <>
      <div className="news-ticker-area">
        <div className="news-title">LATEST NEWS</div>
        <div className="news-content">
          <marquee behavior="scroll" direction="left">
            <i className="fas fa-bullhorn" style={{ color: 'var(--gold-color)' }}></i>
            Admission Open for <strong>Diploma in Hotel Management</strong>
            &nbsp;&nbsp;|&nbsp;&nbsp;
            <span>Admission Fees: Rs. 5,500/- Only</span>
            &nbsp;&nbsp;|&nbsp;&nbsp;
            <i className="fas fa-check-circle" style={{ color: 'var(--gold-color)' }}></i> 100% Job Assurance
            &nbsp;&nbsp;|&nbsp;&nbsp;
            Eligibility: HSC (10th) Pass. Hostel Facility Available.
          </marquee>
        </div>
      </div>

      <section className="hero" style={{ background: `linear-gradient(rgba(30, 60, 114, 0.8), rgba(30, 60, 114, 0.6)), url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="hero-content">
          <div className="hero-badge">100% JOB ASSURANCE</div>
          <h1 style={{ color: 'white' }}>Diploma in <br /> Hotel Management</h1>
          <p>Your Gateway to a Global Career in Hospitality</p>
          <Link to="/admission"><button className="hero-btn">Admission Fees: Rs. 5,500/- Only</button></Link>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title"><span>Course Streams</span></h2>
        <div className="grid-container">
          <div className="stream-card"><i className="fas fa-utensils"></i><h3>Food Production</h3></div>
          <div className="stream-card"><i className="fas fa-concierge-bell"></i><h3>F&B Service</h3></div>
          <div className="stream-card"><i className="fas fa-bed"></i><h3>House Keeping</h3></div>
          <div className="stream-card"><i className="fas fa-user-tie"></i><h3>Front Office</h3></div>
        </div>
      </section>
    </>
  );
}

export default Home;