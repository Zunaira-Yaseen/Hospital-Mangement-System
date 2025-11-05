import React from "react";
import '../Components/speciality.css';
// import { specialityData } from "../images/assets_frontend/assets";
// import { Link } from 'react-router-dom';

const Speciality = () => {
  return (
    <div id='services' className="speciality">
      <h1>Find our <span>services</span> </h1>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.<br />
        Impedit dolorem a dolorum iusto quisquam nemo placeat.
      </p>
      <div className="speciality-container">
      <div className="speciality-item">
          <img src="./public/Gastroenterologist.svg"/>
          <p>Gastronologist </p>
            </div>
                <div className="speciality-item">  
          <img src="./public/Gynecologist.svg"/>
          <p>Gynecologist </p>
            </div>
                 <div className="speciality-item"> 
          <img src="./public/Neurologist.svg"/>
          <p> Neurologist</p>
            </div>
                 <div className="speciality-item"> 
          <img src="./public/Pediatricians.svg"/>
          <p> Pediatricians</p>
            </div>
                 <div className="speciality-item"> 
          <img src="./public/Dermatologist.svg" />
          <p> Dermatologist</p>
        </div>
                 <div className="speciality-item"> 
          <img src="./public/General_physician.svg" />
          <p> Dermatologist</p>
        </div>

     
      </div>
    </div>
  );
};

export default Speciality;
