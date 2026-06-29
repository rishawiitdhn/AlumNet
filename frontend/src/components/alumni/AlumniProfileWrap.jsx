import React from "react";
import AlumniProfile from "./AlumniProfile";
import Navbar from "../Navbar";
import Footer from "../Footer";
const AlumniProfileWrap = () => {
  return (
    <div>
      <div className=" bg-gray-100">
        <Navbar />
        <AlumniProfile/>
        <Footer />
      </div>
    </div>
  );
};

export default AlumniProfileWrap;
