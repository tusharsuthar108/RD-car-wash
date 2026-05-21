import React from 'react';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm border-bottom border-light py-3">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center gap-2" href="#home">
          <div className=" align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
            <img 
              src="/favicon.png" // Change this filename to match your exact logo file (e.g., /logo.png or /favicon.svg)
              alt="Ramadhani Car Wash Logo" 
              className="img-fluid h-100 object-fit-contain"
            />
          </div>
          <div className="d-flex flex-column">
            <span className="fw-bolder tracking-wide text-dark m-0 lh-1 fs-5" style={{ letterSpacing: '0.5px' }}>
              રામાધણી <span className="text-primary">PREMIUM</span>
            </span>
            <span className="text-uppercase text-muted fw-bold mt-1" style={{ fontSize: '9px', letterSpacing: '1.5px' }}>
              Car Wash & Detailing
            </span>
          </div>
        </a>
        
        {/* Fixed Hamburger Toggle Button */}
        <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav gap-2 align-items-center mt-3 mt-lg-0">
            <li className="nav-item"><a className="nav-link fw-semibold text-dark px-3" href="#home">Home</a></li>
            <li className="nav-item"><a className="nav-link fw-semibold text-dark px-3" href="#services">Services</a></li>
            <li className="nav-item"><a className="nav-link fw-semibold text-dark px-3" href="#about">About</a></li>
            <li className="nav-item"><a className="nav-link fw-semibold text-dark px-3" href="#location">Find Us</a></li>
            <li className="nav-item ms-lg-2">
              <a className="nav-link btn btn-primary text-dark px-3 py-2 rounded-pill shadow-sm" href="tel:+919998131337">
                <i className="bi bi-telephone-fill me-2 small"></i>Call Studio
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}