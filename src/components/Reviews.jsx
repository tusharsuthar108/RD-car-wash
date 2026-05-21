import React, { useState, useEffect } from 'react';

export default function Reviews() {
  // Generate or retrieve a persistent browser key to recognize the user who posted the review
  const [userSessionKey] = useState(() => {
    let key = localStorage.getItem('ramadhani_user_session');
    if (!key) {
      key = 'user_' + Math.random().toString(36).substring(2, 11) + Date.now();
      localStorage.setItem('ramadhani_user_session', key);
    }
    return key;
  });

  const defaultReviews = [
    {
      id: 1,
      name: "Rajesh Patel",
      itemsWashed: "Fortuner (Premium Full Wash)",
      rating: 5,
      comment: "Absolutely pristine work! The mineral water wash left zero water spots on my black SUV. Highly recommended.",
      suggestion: "Keep up the excellent service alignment.",
      image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&q=80&w=600",
      date: "May 18, 2026",
      ownerKey: "system_default" // Standard visitors won't see edit/delete for this
    }
  ];

  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem('ramadhani_reviews');
    return savedReviews ? JSON.parse(savedReviews) : defaultReviews;
  });

  const [formData, setFormData] = useState({ name: '', itemsWashed: 'Premium Full Wash', rating: 5, comment: '', suggestion: '' });
  const [imageFile, setImageFile] = useState(null);
  const [hoverRating, setHoverRating] = useState(0);
  
  // Editing Tracking State
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({ name: '', itemsWashed: 'Premium Full Wash', rating: 5, comment: '', suggestion: '' });

  useEffect(() => {
    localStorage.setItem('ramadhani_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Convert uploaded image to localized storage payload safely
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Image size should be less than 2MB for browser memory optimization.");
        e.target.value = null;
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageFile(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newReview = {
      id: Date.now(),
      name: formData.name,
      itemsWashed: formData.itemsWashed,
      rating: Number(formData.rating),
      comment: formData.comment,
      suggestion: formData.suggestion || "",
      image: imageFile || null,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      ownerKey: userSessionKey // Locked specifically to this browser tab instance
    };

    setReviews([newReview, ...reviews]);
    setFormData({ name: '', itemsWashed: 'Premium Full Wash', rating: 5, comment: '', suggestion: '' });
    setImageFile(null);
    e.target.reset();
  };

  // Delete Action Protocol
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete your review?")) {
      setReviews(reviews.filter(rev => rev.id !== id));
    }
  };

  // Start Edit Mode Setup
  const startEdit = (review) => {
    setEditingId(review.id);
    setEditFormData({
      name: review.name,
      itemsWashed: review.itemsWashed,
      rating: review.rating,
      comment: review.comment,
      suggestion: review.suggestion
    });
  };

  // Save Modified Content
  const handleSaveEdit = (id) => {
    setReviews(reviews.map(rev => {
      if (rev.id === id) {
        return {
          ...rev,
          name: editFormData.name,
          itemsWashed: editFormData.itemsWashed,
          rating: Number(editFormData.rating),
          comment: editFormData.comment,
          suggestion: editFormData.suggestion,
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + " (Edited)"
        };
      }
      return rev;
    }));
    setEditingId(null);
  };

  return (
    <div id="reviews" className="py-5 bg-white" style={{ marginTop: '0px' }}>
      <div className="container py-2">
        
        {/* Header Block */}
        <div className="text-center mb-5">
          <h2 className="fw-bold display-5 text-dark">Customer <span className="text-primary">Reviews</span></h2>
          <div className="mx-auto bg-primary my-3" style={{ width: '50px', height: '4px', borderRadius: '2px' }}></div>
          <p className="text-muted">Read genuine feedback or share your structural wash and showroom shine transformation updates.</p>
        </div>

        <div className="row g-5">
          {/* Left Column: Input Form Frame */}
          <div className="col-lg-5">
            <div className="card bg-light border-0 shadow-sm p-4 rounded-4 position-sticky" style={{ top: '100px', zIndex: 10 }}>
              <h4 className="fw-bold text-dark mb-3">Share Your Experience</h4>
              <p className="text-muted small mb-4">Post metrics and upload pictures of your cleaned vehicle right below.</p>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="text-secondary small fw-semibold mb-1">Your Name</label>
                  <input type="text" required className="form-control bg-white border-0 py-2 shadow-sm" placeholder="Enter your name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>

                <div className="mb-3">
                  <label className="text-secondary small fw-semibold mb-1">Vehicle / Service Washed</label>
                  <select className="form-select bg-white border-0 py-2 shadow-sm" value={formData.itemsWashed} onChange={(e) => setFormData({...formData, itemsWashed: e.target.value})}>
                    <option>Premium Full Wash</option>
                    <option>Interior Deep Clean</option>
                    <option>Polishing & Wax Coat</option>
                    <option>Complete Detailing Packages</option>
                    <option>Two-Wheeler Premium Wash</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="text-secondary small fw-semibold d-block mb-1">Your Rating</label>
                  <div className="d-flex gap-1 fs-4 text-warning">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <i 
                        key={star}
                        className={`bi ${star <= (hoverRating || formData.rating) ? 'bi-star-fill' : 'bi-star'}`}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setFormData({...formData, rating: star})}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                      ></i>
                    ))}
                  </div>
                </div>

                {/* Brand New Real-Time Image Upload Component Layer */}
                <div className="mb-3">
                  <label className="text-secondary small fw-semibold mb-1">Attach Vehicle Showroom Photo</label>
                  <input type="file" accept="image/*" className="form-control bg-white border-0 py-2 shadow-sm" onChange={handleImageChange} />
                  {imageFile && (
                    <div className="mt-2 position-relative d-inline-block">
                      <img src={imageFile} alt="Preview" className="rounded border shadow-sm" style={{ maxHeight: '80px', objectFit: 'cover' }} />
                      <button type="button" className="btn btn-danger btn-sm rounded-circle position-absolute top-0 end-0 p-1 py-0 m-1" style={{ fontSize: '10px' }} onClick={() => setImageFile(null)}>×</button>
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="text-secondary small fw-semibold mb-1">Comments / Review</label>
                  <textarea rows="3" required className="form-control bg-white border-0 py-2 shadow-sm" placeholder="How does your vehicle look?" value={formData.comment} onChange={(e) => setFormData({...formData, comment: e.target.value})}></textarea>
                </div>

                <div className="mb-4">
                  <label className="text-secondary small fw-semibold mb-1">Any Future Suggestions? <span className="text-muted fw-normal">(Optional)</span></label>
                  <input type="text" className="form-control bg-white border-0 py-2 shadow-sm" placeholder="What can we improve?" value={formData.suggestion} onChange={(e) => setFormData({...formData, suggestion: e.target.value})} />
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2.5 fw-bold rounded-3 shadow-sm">
                  <i className="bi bi-cloud-arrow-up-fill me-2"></i>Publish Dynamic Review
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Display Dynamic Grid Interface */}
          <div className="col-lg-7">
            <div className="d-flex flex-column gap-4">
              {reviews.map((rev) => (
                <div key={rev.id} className="card bg-light border-0 p-4 rounded-4 shadow-sm position-relative">
                  
                  {/* Mode Selector Conditional Logic Layer */}
                  {editingId === rev.id ? (
                    // EDIT MODE INTERFACE
                    <div>
                      <h6 className="fw-bold text-primary mb-3"><i className="bi bi-pencil-square me-2"></i>Editing Your Review</h6>
                      <div className="row g-2 mb-2">
                        <div className="col-md-6">
                          <input type="text" className="form-control form-control-sm border shadow-none" value={editFormData.name} onChange={(e) => setEditFormData({...editFormData, name: e.target.value})} />
                        </div>
                        <div className="col-md-6">
                          <select className="form-select form-select-sm border shadow-none" value={editFormData.itemsWashed} onChange={(e) => setEditFormData({...editFormData, itemsWashed: e.target.value})}>
                            <option>Premium Full Wash</option>
                            <option>Interior Deep Clean</option>
                            <option>Polishing & Wax Coat</option>
                            <option>Complete Detailing Packages</option>
                          </select>
                        </div>
                      </div>
                      <div className="mb-2">
                        <select className="form-select form-select-sm border shadow-none text-warning fw-bold" value={editFormData.rating} onChange={(e) => setEditFormData({...editFormData, rating: Number(e.target.value)})}>
                          <option value="5">⭐⭐⭐⭐⭐ (5 Stars)</option>
                          <option value="4">⭐⭐⭐⭐ (4 Stars)</option>
                          <option value="3">⭐⭐⭐ (3 Stars)</option>
                          <option value="2">⭐⭐ (2 Stars)</option>
                          <option value="1">⭐ (1 Star)</option>
                        </select>
                      </div>
                      <textarea rows="2" className="form-control form-control-sm border shadow-none mb-2" value={editFormData.comment} onChange={(e) => setEditFormData({...editFormData, comment: e.target.value})}></textarea>
                      <input type="text" className="form-control form-control-sm border shadow-none mb-3" placeholder="Suggestion" value={editFormData.suggestion} onChange={(e) => setEditFormData({...editFormData, suggestion: e.target.value})} />
                      
                      <div className="d-flex gap-2">
                        <button className="btn btn-success btn-sm px-3 rounded-pill fw-semibold" onClick={() => handleSaveEdit(rev.id)}>Save Updates</button>
                        <button className="btn btn-secondary btn-sm px-3 rounded-pill fw-semibold" onClick={() => setEditingId(null)}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    // VIEW MODE INTERFACE
                    <div>
                      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2 mb-3">
                        <div>
                          <h5 className="fw-bold text-dark m-0">{rev.name}</h5>
                          <span className="badge bg-primary bg-opacity-10 text-primary fw-semibold mt-1 px-2 py-1" style={{ fontSize: '11px' }}>
                            <i className="bi bi-car-front-fill me-1"></i>{rev.itemsWashed}
                          </span>
                        </div>
                        <div className="d-flex flex-column align-items-sm-end">
                          <div className="text-warning">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <i key={i} className={`bi ${i < rev.rating ? 'bi-star-fill' : 'bi-star'}`}></i>
                            ))}
                          </div>
                          <small className="text-muted mt-1" style={{ fontSize: '11px' }}>{rev.date}</small>
                        </div>
                      </div>
                      
                      <p className="text-secondary mb-3 fs-6" style={{ fontStyle: 'italic' }}>
                        "{rev.comment}"
                      </p>

                      {/* Display Post Image Condition */}
                      {rev.image && (
                        <div className="mb-3 overflow-hidden rounded-3 border" style={{ maxHeight: '240px', maxWidth: '100%' }}>
                          <img src={rev.image} alt="User Vehicle Transformation" className="w-100 h-100" style={{ objectFit: 'cover' }} />
                        </div>
                      )}

                      {rev.suggestion && rev.suggestion !== "None" && rev.suggestion.trim() !== "" && (
                        <div className="p-2 px-3 bg-white bg-opacity-70 rounded-3 border-start border-warning border-3 mb-2">
                          <small className="text-dark d-block fw-bold" style={{ fontSize: '11px' }}>
                            <i className="bi bi-lightbulb-fill text-warning me-1"></i>Suggestion Box:
                          </small>
                          <p className="text-muted small m-0 mt-0.5">{rev.suggestion}</p>
                        </div>
                      )}

                      {/* Explicit Owner Key Verification Block (Renders Actions Only for Original Creator) */}
                      {rev.ownerKey === userSessionKey && (
                        <div className="d-flex justify-content-end gap-2 mt-3 pt-2 border-top border-light">
                          <button className="btn btn-link text-decoration-none text-primary small p-0 me-2" style={{ fontSize: '13px' }} onClick={() => startEdit(rev)}>
                            <i className="bi bi-pencil-square me-1"></i>Edit
                          </button>
                          <button className="btn btn-link text-decoration-none text-danger small p-0" style={{ fontSize: '13px' }} onClick={() => handleDelete(rev.id)}>
                            <i className="bi bi-trash-fill me-1"></i>Delete
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}