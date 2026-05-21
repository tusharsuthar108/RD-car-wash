import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const mapDirectionsUrl = "https://maps.app.goo.gl/kkDvZ6RHbXHV6jcB6?g_st=awb";
  const businessEmail = "jaysinhrajput44@gmail.com"; 

  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });

  const handleSendMessage = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage({ type: "", text: "" });

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setStatusMessage({
          type: "success",
          text: "Message sent! Check your inbox for our automated service instructions right now."
        });
        formRef.current.reset();
      })
      .catch((error) => {
        console.error("Email error:", error);
        setStatusMessage({
          type: "danger",
          text: "Something went wrong. Please connect with our hotlines directly for faster support."
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div id="location" className="py-5 bg-light">
      <div className="container py-4">
        <div className="row g-4 align-items-stretch">
          
          {/* Quick Connect Panel */}
          <div className="col-lg-5">
            <div className="card bg-white border-0 shadow-sm p-4 h-100 d-flex flex-column justify-content-between rounded-4">
              <div>
                <h3 className="fw-bold text-dark mb-2">
                  Connect <span className="text-primary">With Us</span>
                </h3>
                <p className="text-muted small mb-4">
                  Send a fast digital request message below to get an instant auto-response callback layout delivered directly to your inbox.
                </p>

                {/* Telephone Line 1 */}
                <a href="tel:+919998131337" className="text-decoration-none d-block card bg-light border-0 p-3 mb-2 rounded-3 text-dark hover-shadow transition">
                  <div className="d-flex align-items-center">
                    <div className="p-2 bg-primary text-white rounded-3 me-3 px-3">
                      <i className="bi bi-telephone-outbound-fill"></i>
                    </div>
                    <div>
                      <small className="text-muted d-block fw-semibold">Call Jaysinh</small>
                      <span className="fw-bold">+91 99981 31337</span>
                    </div>
                  </div>
                </a>

                {/* Telephone Line 2 */}
                <a href="tel:+916353406129" className="text-decoration-none d-block card bg-light border-0 p-3 mb-3 rounded-3 text-dark hover-shadow transition">
                  <div className="d-flex align-items-center">
                    <div className="p-2 bg-primary text-white rounded-3 me-3 px-3">
                      <i className="bi bi-telephone-outbound-fill"></i>
                    </div>
                    <div>
                      <small className="text-muted d-block fw-semibold">Call Raviraj</small>
                      <span className="fw-bold">+91 63534 06129</span>
                    </div>
                  </div>
                </a>

                {/* Live Message Dispatch Portal */}
                <form ref={formRef} onSubmit={handleSendMessage} className="bg-light p-3 rounded-3 border">
                  <h6 className="fw-bold text-dark mb-3"><i className="bi bi-chat-left-dots-fill text-primary me-2"></i>Send Online Message</h6>
                  
                  {statusMessage.text && (
                    <div className={`alert alert-${statusMessage.type} p-2 small`} role="alert">
                      {statusMessage.text}
                    </div>
                  )}

                  <div className="mb-2">
                    <input type="text" name="customer_name" required className="form-control form-control-sm border-0 shadow-sm" placeholder="Your Name" />
                  </div>
                  <div className="mb-2">
                    {/* Crucial parameter string mapped straight to EmailJS template routing */}
                    <input type="email" name="customer_email" required className="form-control form-control-sm border-0 shadow-sm" placeholder="Your Email Address" />
                  </div>
                  <div className="mb-2">
                    <textarea name="customer_message" rows="2" required className="form-control form-control-sm border-0 shadow-sm" placeholder="Your message or question..."></textarea>
                  </div>
                  <button type="submit" disabled={loading} className="btn btn-primary btn-sm w-100 fw-bold rounded-2">
                    {loading ? (
                      <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                    ) : (
                      <i className="bi bi-send-fill me-1"></i>
                    )}
                    Send & Get Instant Auto-Reply
                  </button>
                </form>
              </div>

              <a href={mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary w-100 py-2.5 fw-bold rounded-3 shadow-sm mt-3 bg-white">
                <i className="bi bi-geo-alt-fill me-2"></i>Launch Route Navigation
              </a>
            </div>
          </div>

          {/* Interactive Map Segment */}
          <div className="col-lg-7">
            <div className="card bg-white border-0 shadow-sm p-3 h-100 rounded-4">
              <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2 mb-3 px-2">
                <div>
                  <h5 className="fw-bold text-dark m-0">
                    <i className="bi bi-map me-2 text-primary"></i>Studio Location Map
                  </h5>
                  <small className="text-muted">Madhapar Anjar Highway, Bhuj-Kutch</small>
                </div>
                <a href={mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm rounded-pill fw-semibold px-3">
                  <i className="bi bi-arrow-turn-up-right me-1"></i>Open Directions
                </a>
              </div>
              <div className="rounded-3 overflow-hidden border flex-grow-1" style={{ minHeight: "340px", height: "100%" }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14638.163458632125!2d69.6917631!3d23.2960682!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39511fcd68fe6da5%3A0xc31fa4f97fc18b82!2sRamadhani%20Car%20Wash!5e0!3m2!1sen!2sin!4v1716250000000!5m2!1sen!2sin"
                  title="Ramadhani Car Wash Location Map"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "340px" }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}