import React from 'react';

export default function Services() {
  const coreServices = [
    { title: "Premium Foam Cannon", icon: "bi-cloud-haze2-fill", desc: "Thick blanket of high-cling snow foam encapsulates and safely releases harsh surface grit." },
    { title: "100% Mineral Water Wash", icon: "bi-droplet-half", desc: "Exclusively utilizes pure treated water to ensure a completely spotless, scale-free mineral finish." },
    { title: "Hand Dry", icon: "bi-hand-thumbs-up-fill", desc: "Streak-free paint finish drying using safe, ultra-plush, heavy-gsm microfiber towels." },
    { title: "Vacuum Interior", icon: "bi-wind", desc: "High-suction extraction clearing dirt, fine sand, and crumbs from every hidden cabin crevice." },
    { title: "Dashboard Cleaning", icon: "bi-layers-fill", desc: "Meticulous dust extraction dressed with a premium matte, non-greasy anti-static protective layer." },
    { title: "Polish & Wax", icon: "bi-stars", desc: "Deep surface gloss finish defending car panels against severe environmental UV fading rays." },
    { title: "Tire Dressing", icon: "bi-disc", desc: "Deep rich rubber restorative conditioning providing a sleek, high-durability dark satin look." },
    { title: "Floor Mats Grooming", icon: "bi-grid-3x3-gap-fill", desc: "Pressure wash deep extraction extraction and conditioning for both rubber and fabric mats." },
    { title: "Glass Cleaning", icon: "bi-fullscreen", desc: "Crystal clear, absolute transparent visibility formulas applied inside and out for safer driving." },
    { title: "Air Freshener", icon: "bi-activity", desc: "Eliminates deep-set organic cabin odor vectors leaving premium clean organic notes behind." },
    { title: "Underbody Wash", icon: "bi-arrow-down-square", desc: "High-pressure clean blast targeted underneath to sweep away destructive rust-causing road grime." },
    { title: "Engine Bay Cleaning", icon: "bi-tools", desc: "Safe cosmetic removal of grease and engine soot finished with safe rubber/plastic dressing shields." },
    { title: "Scratch & Swirl Removal", icon: "bi-patch-check", desc: "Precision compound paint correction targeting spider-web swirls and minor paint transfers." },
    { title: "Ceramic Coating Protection", icon: "bi-shield-shaded", desc: "Advanced nano-quartz shield layers providing ultimate hydrophobic action and intense showroom gloss." },
    { title: "Premium Detailing Studio", icon: "bi-gem", desc: "Comprehensive top-tier bumper-to-bumper cosmetic rejuvenation customized for complete vehicle restoration." }
  ];

  return (
    <div id="services" className="py-5 bg-light">
      <div className="container py-4">
        
        {/* Header Block */}
        <div className="text-center mb-5">
          <h2 className="fw-bold display-5 text-dark">Premium <span className="text-primary">Services</span></h2>
          <div className="mx-auto bg-primary my-3" style={{ width: '50px', height: '4px', borderRadius: '2px' }}></div>
          <p className="text-muted">Engineered with absolute detailing precision to safely restore every square inch of your vehicle.</p>
        </div>

        {/* Dynamic Service Grid Section */}
        <div className="row g-4">
          {coreServices.map((service, index) => (
            <div className="col-12 col-md-6 col-lg-4" key={index}>
              <div 
                className="card h-100 bg-white border-0 p-4 shadow-sm rounded-4"
                style={{ 
                  transition: 'all 0.25s ease-in-out',
                  cursor: 'default'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 20px rgba(0, 123, 255, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 .125rem .25rem rgba(0,0,0,.075)';
                }}
              >
                <div className="d-flex align-items-center mb-3">
                  <div className="p-3 bg-primary bg-opacity-10 rounded-3 text-primary me-3 d-flex align-items-center justify-content-center" style={{ width: '54px', height: '54px', minWidth: '54px' }}>
                    <i className={`bi ${service.icon} fs-3`}></i>
                  </div>
                  <h5 className="m-0 fw-bold text-dark">{service.title}</h5>
                </div>
                <p className="text-muted small mb-0 lh-base">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}