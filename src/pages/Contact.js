import React from 'react';

function Contact() {
  return (
    <>
      <header className="page-header">
        <h1>Contact Us</h1>
      </header>
      <section className="section">
        <div className="grid-container">
          <div className="contact-item">
            <i className="fas fa-map-marker-alt"></i>
            <h3>Campus Address 1</h3>
            <p>YY-8, Civil Township,<br />Rourkela, Sundargarh, Odisha</p>
          </div>
          <div className="contact-item">
            <i className="fas fa-map-marker-alt"></i>
            <h3>Campus Address 2</h3>
            <p>Fertilizer, Jalda, Rangila Chowk,<br />Rourkela, Sundargarh, Odisha</p>
          </div>
          <div className="contact-item">
            <i className="fas fa-phone-volume"></i>
            <h3>Call Us</h3>
            <p>7606884917</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;