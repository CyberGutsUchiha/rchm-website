import React from 'react';

function Partners() {
  const partners = [
    "MAYFAIR GARDEN", "MAYFAIR WORLDCUP VILLAGE", "RADHIKA REGENCY", "PRESTIGE HOTEL",
    "HOTEL BRINDAVAN", "THE CENTRAL PARK", "REGENCY INN", "PVR CINEMA",
    "PANTHANIVAS", "MANTRA PALACE", "GANGURAM SWEETS", "KANISSHK INTERNATIONAL"
  ];

  return (
    <>
      <header className="page-header">
        <h1>Our Partners</h1>
      </header>
      <section className="section">
        <h2 className="section-title"><span>Training & Placement Partners</span></h2>
        <div className="grid-container">
          {partners.map((partner, index) => (
            <div key={index} className="partner-box">{partner}</div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Partners;