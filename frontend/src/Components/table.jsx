import React from "react";
import '../Components/table.css'
import { patients } from "./assets";

const Table = () => {
  return (
    <div className="Appointment" id="appointment">
        <h2>Patient <span>Appointment</span></h2>
      <table>
        <thead>
          <tr>
            <th>Patient-ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Treatment</th>
            <th>Doctor</th>
            <th>Bill-Amount</th>
            <th>Address</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((item, index) => (
            <tr key={item._id || index}>
              <td>{item.patientId || item._id}</td>
              <td>{item.name}</td>
              <td>{item.age}</td>
              <td>{item.gender}</td>
              <td>{item.treatment}</td>
              <td>{item.doctor}</td>
              <td>${item.fees}</td>
              <td>{item.address}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;