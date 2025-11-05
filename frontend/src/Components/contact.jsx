import React from "react";
import "../Components/contact.css";

const Contact = () => {
  return (
    <div id="contact" className="contact-section">
  <h2 className="contact-title">CONTACT <span>US</span></h2>
  <p className="contact-subtitle">Get in touch with our medical team</p>
  
  <div className="Contact-container">
    {/* LEFT SIDE - IMAGE */}
    <img src='./public/contact.png' alt="Medical Contact"/>
    
    {/* RIGHT SIDE - FORM */}
    <div className="contact-form-container">
      <div className="form-header">
        <h3>Book Appointment</h3>
        <p>Quick & easy form</p>
      </div>
      
      <form className="contact-form">
        <div className="form-row">
          <div className="form-group">
            <label>First Name</label>
            <input type="text" placeholder="First name"/>
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input type="tel" placeholder="Phone number"/>
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Email"/>
          </div>
          <div className="form-group">
            <label>Date</label>
            <input type="date"/>
          </div>
        </div>
        
        <div className="form-group full-width">
          <label>Message</label>
          <textarea placeholder="Brief message..."></textarea>
        </div>
        
        <button type="submit" className="submit-btn">Book Now</button>
      </form>
    </div>
  </div>
</div>
  );
};

export default Contact;