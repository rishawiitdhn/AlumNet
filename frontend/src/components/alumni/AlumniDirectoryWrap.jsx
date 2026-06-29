import React, { useEffect, useState } from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import AlumniDirectory from "./AlumniDirectory";

const AlumniDirectoryWrap = () => {
  return (
    <>
      <div className="container flex flex-col bg-gray-100 min-w-screen">
        <Navbar />
        <AlumniDirectory/>
        <Footer />
      </div>
    </>
  );
};

export default AlumniDirectoryWrap;
