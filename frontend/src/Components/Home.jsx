import React from "react";
import Navbar from "./Navbar";
import Doctors from './Doctors'
// import Crausel from "./Crausel";
import Speciality from "./Speciality";
import Google from './googleMap';
import Contact from "../Components/contact";
import Table from '../Components/table'
import Banner from "./Banner";
const Home = () => {
  return <div id="home" >
     
      <Navbar/>
      <Banner/>
      <Speciality/>
      {/* <Crausel/> */}
      <Doctors/>
      <Table/>
       <Contact/>
      <Google/>
      
  </div>;
};

export default Home;
