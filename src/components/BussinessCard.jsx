import React from 'react';
// Imports your actual local physical flyer asset safely via Vite compilation
import businessCardImg from '../assets/bscard.jpg'; 

export default function BusinessCard() {
  return (
    <div className="py-5 bg-white">
      <div className="container py-2 text-center">
        
        {/* Compact, Card-Sized Responsive Framework Container */}
        <div 
          className="mx-auto overflow-hidden rounded-4 shadow"
          style={{ 
            maxWidth: '450px', // Restricts it to a realistic premium card size on desktop
            width: '100%',     // Ensures fluid responsiveness down to small phone screens
            border: '1px solid #f0f0f0',
            backgroundColor: '#ffffff',
            transition: 'all 0.3s ease-in-out',
            cursor: 'pointer'
          }}
          // Interactive hover elevation effect
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.02)';
            e.currentTarget.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.12)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 .5rem 1rem rgba(0,0,0,.15)';
          }}
        >
          <img 
            src={businessCardImg} 
            alt="Ramadhani Premium Car Wash Business Card Flyer" 
            className="img-fluid d-block w-100 h-auto"
            style={{ 
              objectFit: 'contain'
            }}
          />
        </div>
        
      </div>
    </div>
  );
}