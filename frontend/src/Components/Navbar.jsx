// HospitalNavbar.js
import React, { useState } from 'react';
import './Navbar.css';
import { FaUserDoctor } from "react-icons/fa6";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
    <div className="hospital-container">
      {/* Navbar */}
      <nav className="hospital-navbar">
        <div className="nav-container">
          {/* Logo */}
          <div className="nav-logo">
            <span className="logo-icon"><FaUserDoctor /></span>
            <div className="logo-text">

            </div>
          </div>

          {/* Navigation Links - Center */}
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <div className="nav-links">
              <a href="#home" className="nav-link">Home</a>
              <a href="#doctors" className="nav-link">Doctors</a>
              <a href="#services" className="nav-link">Services</a>
              <a href="#appointment" className="nav-link">Appointment</a>
              <a href="#contact" className="nav-link">Contact Us</a>
              <a href="#about" className="nav-link">About</a>
            </div>
          </div>

          {/* Signup Button - Right */}
          <div className="nav-actions">
            <button className="signup-btn">Sign Up</button>
          </div>

          {/* Mobile Menu Button */}
          <div className="mobile-menu-btn" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      
    </div>



   

    
    </>
  );
};

export default Navbar;