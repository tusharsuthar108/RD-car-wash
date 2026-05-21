import React from 'react';

export default function Hero() {
  return (
    <div id="home" className="py-5 text-center position-relative d-flex align-items-center" 
         style={{ 
           minHeight: '85vh', 
           marginTop: '76px', /* Prevents fixed navbar from overlapping content */
           background: 'linear-gradient(rgba(255, 255, 255, 0.9), rgba(245, 247, 250, 0.95)), url("https://images.unsplash.com/photo-1601362840469-51e4d8d59085?auto=format&fit=crop&q=80&w=1200") center/cover no-repeat' 
         }}>
      <div className="container py-5">
        <div className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill mb-4 fw-bold fs-6 border border-primary border-opacity-25">
          <i className="bi bi-shield-check me-2"></i>મિનરલ વોટરથી વોશ કરવામાં આવશે
        </div>
        <h1 className="display-3 fw-black text-dark mb-2" style={{ fontWeight: '800' }}>
          <span className="text-primary">રામાધણી</span> પ્રીમિયમ કાર વોશ
        </h1>
        <p className="text-uppercase tracking-widest text-muted fw-bold mb-4 fs-6" style={{ letterSpacing: '2px' }}>
          Ramadhani Premium Car Wash Studio
        </p>
        <p className="lead text-secondary max-w-md mx-auto mb-5 px-3" style={{ maxWidth: '650px' }}>
          Give your vehicle the premium treatment it deserves. We use pure mineral water alongside global detailing products for a pristine showroom shine.
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <a href="#services" className="btn btn-primary btn-lg px-4 py-3 fw-bold rounded-pill shadow">Explore Services</a>
          <a href="tel:+919998131337" className="btn btn-outline-secondary btn-lg px-4 py-3 fw-bold rounded-pill  shadow-sm">
            <i className="bi bi-telephone-fill me-2"></i>Contact Hotline
          </a>
        </div>
      </div>
    </div>
  );
}