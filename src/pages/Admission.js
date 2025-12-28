import React from 'react';

function Admission() {
  return (
    <>
      <header className="page-header">
        <h1>Admission Details</h1>
      </header>
      <section className="section">
        <div className="grid-container" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          <div className="info-col">
            <h3><i className="fas fa-file-alt"></i> Documents Required</h3>
            <br />
            <ul className="req-list">
              <li><i className="fas fa-check-circle"></i> 10th Board Certificate & Mark sheet (Original / Xerox)</li>
              <li><i className="fas fa-check-circle"></i> CLC / TC Original</li>
              <li><i className="fas fa-check-circle"></i> Passport Size Photograph (8 copies)</li>
              <li><i className="fas fa-check-circle"></i> Resident, Cast Recent Income Certificate</li>
              <li><i className="fas fa-check-circle"></i> Aadhaar Card Xerox</li>
              <li><i className="fas fa-check-circle"></i> Father's & Mother's Aadhaar Card Xerox</li>
              <li><i className="fas fa-check-circle"></i> 2 nos of Passport Photo each</li>
              <li><i className="fas fa-check-circle"></i> Mobile No. link with Aadhaar Card</li>
            </ul>
          </div>
          <div className="info-col">
            <h3><i className="fas fa-info-circle"></i> Course Details</h3>
            <br />
            <ul className="req-list">
              <li><i className="fas fa-graduation-cap"></i> <strong>Course:</strong> Diploma in Hotel Management</li>
              <li><i className="fas fa-user-check"></i> <strong>Eligibility:</strong> HSC (10th) Pass</li>
              <li><i className="fas fa-building"></i> <strong>Hostel:</strong> Available for Boys & Girls</li>
            </ul>
            <div className="fee-box">
              <p>ADMISSION FEES</p>
              <h2>Rs. 5,500/-</h2>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Admission;