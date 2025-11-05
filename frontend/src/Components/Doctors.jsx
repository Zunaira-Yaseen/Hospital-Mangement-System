import React from "react";
import "../Components/doctors.css";
import { doctors } from "./assets";


const Doctors = () => {
  return (
    <div className="top-doctors" id="doctors" >
      <h2><span>Top Doctors</span> to Book</h2>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      <div className="doctors-details">
        {doctors.slice(0, 10).map((item, index) => (
          <div
            key={item._id || index} // Use unique identifier
            className="image"
          >
                          <img src={item.image} alt={item.name} className="doctor-img" />

            <div className="details">
              <div className="available">
                <span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span>
                <p>Available</p>
              </div>
              <p>{item.name}</p>
              <p>{item.speciality}</p>
            </div>
          </div>
        ))}
      </div>
      <button>more</button>
    </div>
  );

}
export default Doctors;





