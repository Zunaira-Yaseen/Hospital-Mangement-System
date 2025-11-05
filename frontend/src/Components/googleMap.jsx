import React from "react";
import './google.css';
import { TiLocation } from "react-icons/ti";
import { CiPhone } from "react-icons/ci";
import { MdOutlineMail } from "react-icons/md";
import { CiShare2 } from "react-icons/ci";
import { IoLogoFacebook } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";




const GoogleMap = () => {
  return (
    <div id="contact" >
        <div className="google-container">

      <iframe
        title="google map"
        className="right"
        src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d13623.278932085204!2d74.48773025!3d31.391533749999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1762348997002!5m2!1sen!2s"
        width="100%"
        height="500"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>

      <div className="left">
           <h3>Get in Touch</h3>
           <div className="left-icon"><TiLocation />
           <div className="right-details">
            <span className="column1">Adress</span>
            <p className="column2"></p>
           </div>
           </div>
           <div className="left-icon"><CiPhone />
           <div className="right-details">
            <span className="column1">Phone</span>
            <p className="column2"></p>
           </div>
           </div>
           <div className="left-icon"><MdOutlineMail />
           <div className="right-details">
            <span className="column1">Adress</span>
            <p className="column2"></p>
           </div>
           </div>
           <div className="left-icon"><CiShare2 />
           <div className="right-details">
            <span className="column3"><IoLogoFacebook /> <FaLinkedin /> <FaTwitter /> <FaGithub />
</span>
           
           </div>
           </div>
      </div>
        </div>
    </div>
  );
};

export default GoogleMap;