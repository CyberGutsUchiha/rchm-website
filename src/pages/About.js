import React from 'react';

function About() {
  return (
    <>
      <header className="page-header">
        <h1>About Our College</h1>
      </header>
      <section className="section">
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>Excellence in Hospitality</h2>
          <p style={{ fontSize: '1.1rem', color: '#555', lineHeight: '1.8' }}>
            Royal College of Hospitality Management is dedicated to shaping the future leaders of the hotel industry.
            We offer a specialized <strong>Diploma in Hotel Management</strong> that covers all core areas including
            Food Production, Housekeeping, F&B Service, and Front Office.
          </p>
          <br />
          <p style={{ fontSize: '1.1rem', color: '#555' }}>
            Located in Rourkela, Odisha, we provide <strong>100% Job Assurance</strong> and maintain strong ties with
            star hotels, airlines, and railway catering services.
          </p>
          <div style={{ marginTop: '40px', display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>
              <i className="fas fa-home fa-2x" style={{ color: 'var(--gold-color)' }}></i>
              <h3>Hostel Facility</h3>
              <p>Available for Boys & Girls</p>
            </div>
            <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>
              <i className="fas fa-graduation-cap fa-2x" style={{ color: 'var(--gold-color)' }}></i>
              <h3>Eligibility</h3>
              <p>HSC (10th) Pass</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;