import React from 'react';

export default function About() {
  return (
    <div id="about" className="py-5 bg-white">
      <div className="container py-4">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <h2 className="fw-bold display-5 text-dark mb-4">Why Choose <span className="text-primary">Ramadhani Premium Car Wash </span>Studio ?</h2>
            <p className="text-muted lead mb-4">We offer top-of-the-line detailing technology right in Madhapar, Bhuj-Kutch.</p>
            
            <div className="mt-4">
              <div className="d-flex align-items-start mb-4">
                <div className="p-2 bg-success bg-opacity-10 rounded-circle text-success me-3 px-3">
                  <i className="bi bi-check-lg fs-4"></i>
                </div>
                <div>
                  <h5 className="text-dark fw-bold mb-1">100% Mineral Water Wash</h5>
                  <p className="text-muted small m-0">Say goodbye to scaling or hard water spots. We use pure mineral water exclusively.</p>
                </div>
              </div>
              
              <div className="d-flex align-items-start mb-4">
                <div className="p-2 bg-success bg-opacity-10 rounded-circle text-success me-3 px-3">
                  <i className="bi bi-check-lg fs-4"></i>
                </div>
                <div>
                  <h5 className="text-dark fw-bold mb-1">Professional Detailing</h5>
                  <p className="text-muted small m-0">Equipped with industry-standard pressure foam loops, premium waxes, and custom extractors.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="row g-3">
              <div className="col-6">
                <img src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=500" className="img-fluid rounded-4 shadow-sm border" alt="Car Washing" />
              </div>
              <div className="col-6 mt-4">
                <img src="https://images.unsplash.com/photo-1552930294-6b595f4c2974?auto=format&fit=crop&q=80&w=500" className="img-fluid rounded-4 shadow-sm border" alt="Car Detail" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}