import React from 'react';
import '../Components/footer.css';
// import { FaUserDoctor } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { IoLogoFacebook } from "react-icons/io";

const Footer = () => {
  return (
    <footer className="custom-footer" id='about'>
      <div className="footer-container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <div className="footer-logo">
              {/* <FaUserDoctor /> */}
              <span className="logo-text">HealthCare</span>
            </div>
            <p className="footer-description">
              Transforming healthcare delivery through innovative technology solutions
              We provide comprehensive hospital management systems that streamline operations, 
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h5 className="footer-heading">Healthcare</h5>
            <div className="footer-links">
              <a href="/" className="footer-link">Home</a>
              <a href="/" className="footer-link">About Us</a>
              <a href="/" className="footer-link">Contact</a>
              <a href="/" className="footer-link">Blog</a>
            </div>
          </div>

          {/* Help Links */}
          <div className="footer-section">
            <h5 className="footer-heading">Help</h5>
            <div className="footer-links">
              <a href="/" className="footer-link">Support</a>
              <a href="/" className="footer-link">Sign Up</a>
              <a href="/" className="footer-link">Sign In</a>
            </div>
          </div>

          {/* Products */}
          <div className="footer-section">
            <h5 className="footer-heading">Services</h5>
            <div className="footer-links">
              <a href="/" className="footer-link">Antibiotics</a>
              <a href="/" className="footer-link">Theraphy</a>
              <a href="/" className="footer-link">Dialysis</a>
            </div>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="footer-bottom">
          <div className="social-links">
            <button className="social-btn">
              <IoLogoFacebook />
            </button>
            <button className="social-btn">
              <FaLinkedin /> 
            </button>
            <button className="social-btn">
              <FaTwitter /> 
            </button>
            <button className="social-btn">
              <FaGithub />
            </button>
          </div>
          <div className="copyright">
            &copy; Devwares, 2024. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;