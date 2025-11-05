import React from "react";
import '../Components/banner.css';

const Banner = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="medical-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
          <div className="shape shape-5"></div>
          <div className="shape shape-6"></div>
          <div className="shape shape-7"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Advanced Healthcare
            </h1>
            <span className="highlight">Management System</span>
            
            <p className="hero-description">
              Streamline your hospital operations with our comprehensive management solution. 
              Efficient, secure, and patient-focused healthcare delivery.
            </p>
            
            <div className="hero-buttons">
              <button className="cta-btn primary">Book Appointment</button>
              <button className="cta-btn secondary">Emergency Care</button>
            </div>
          </div>
          
          <div className="hero-gallery">
            <div className="gallery-main">
              <div className="image-card main-card">
                <img 
                  src='https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=500&fit=crop' 
                  alt="Modern Hospital Facility" 
                  className="hero-img" 
                />
                <div className="image-overlay">
                  <span>Modern Facilities</span>
                </div>
              </div>
            </div>
            
            <div className="gallery-side">
              <div className="image-card side-card">
                <img 
                  src='../public/doctors/docHeader.png' 
                  alt="Advanced Medical Technology" 
                  className="hero-img" 
                />
                <div className="image-overlay">
                  <span>Advanced Technology</span>
                </div>
              </div>
              
              <div className="image-card side-card">
                <img 
                  src='../public/doctors/docDiscussion.png' 
                  alt="Medical Team Discussion" 
                  className="hero-img" 
                />
                <div className="image-overlay">
                  <span>Expert Team</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Banner;