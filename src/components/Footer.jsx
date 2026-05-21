import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white text-muted pt-5 pb-3 border-top border-light">
      <div className="container">
        <div className="row g-4 mb-4">
          {/* Brand Identity Column */}
          <div className="col-lg-3 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-2">
              {/* Adjusted wrapper constraints to cleanly set explicit custom logo sizing */}
              <div className="d-flex align-items-center justify-content-center" style={{ width: "45px", height: "45px" }}>
                <img
                  src="/favicon.png" // Ensure this filename matches your actual logo file in the public directory
                  alt="Ramadhani Car Wash Logo"
                  className="img-fluid h-100 object-fit-contain"
                />
              </div>
              <h5
                className="text-dark fw-bold text-uppercase m-0"
                style={{ fontSize: "16px" }}
              >
                રામાધણી પ્રીમિયમ
              </h5>
            </div>
            <p
              className="text-primary small fw-bold tracking-wider mb-3"
              style={{ fontSize: "11px", letterSpacing: "0.5px" }}
            >
              RAMADHANI PREMIUM CAR WASH
            </p>
            <p className="small lh-base">
              Premium detailing services using pure mineral water structures
              providing spotless showroom standards.
            </p>
          </div>

          {/* Quick Navigation Links Column */}
          <div className="col-lg-3 col-md-6 ps-lg-4">
            <h6 className="text-dark fw-bold text-uppercase mb-3">
              Quick Links
            </h6>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <a
                  href="#home"
                  className="text-decoration-none text-muted hover-primary transition-all"
                >
                  <i className="bi bi-chevron-right me-1 small text-primary"></i>{" "}
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-decoration-none text-muted hover-primary transition-all"
                >
                  <i className="bi bi-chevron-right me-1 small text-primary"></i>{" "}
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-decoration-none text-muted hover-primary transition-all"
                >
                  <i className="bi bi-chevron-right me-1 small text-primary"></i>{" "}
                  About
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="text-decoration-none text-muted hover-primary transition-all"
                >
                  <i className="bi bi-chevron-right me-1 small text-primary"></i>{" "}
                  Reviews
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  className="text-decoration-none text-muted hover-primary transition-all"
                >
                  <i className="bi bi-chevron-right me-1 small text-primary"></i>{" "}
                  Find Us
                </a>
              </li>
            </ul>
          </div>

          {/* Service Hours Column */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-dark fw-bold text-uppercase mb-3">
              Service Hours
            </h6>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <i className="bi bi-clock text-primary me-2"></i>
                <span className="fw-semibold text-dark">Monday - Sunday:</span>
                <div className="ps-4 text-muted">9:00 AM - 8:00 PM</div>
              </li>
            </ul>
          </div>

          {/* Business Inquiries / Direct Call Callout */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-dark fw-bold text-uppercase mb-3">
              Business Inquiries
            </h6>
            <div className="d-flex flex-column gap-2">
              <p className="small m-0">
                <a
                  href="tel:+916353406129"
                  className="text-decoration-none text-muted fw-semibold"
                >
                  <i className="bi bi-telephone text-primary me-2"></i>+91 63534
                  06129{" "}
                  <span className="text-muted fw-normal small">(Raviraj)</span>
                </a>
              </p>
              <p className="small m-0">
                <a
                  href="tel:+919998131337"
                  className="text-decoration-none text-muted fw-semibold"
                >
                  <i className="bi bi-telephone text-primary me-2"></i>+91 99981
                  31337{" "}
                  <span className="text-muted fw-normal small">(Jaysinh)</span>
                </a>
              </p>
              <div className="mt-2">
                <a
                  href="tel:+919998131337  "
                  className="btn btn-primary btn-sm w-100 py-2 rounded-3 text-white fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2"
                >
                  <i className="bi bi-telephone-fill small"></i> Call Studio
                  Hotline
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Border / Copyright Block */}
        <hr className="border-light my-4" />
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small">
          <p className="m-0 text-muted">
            &copy; {new Date().getFullYear()} Ramadhani Premium Car Wash. All
            Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}