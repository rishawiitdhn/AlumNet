// This is the alumni Directory that an alumni visit
import React from "react";
import MentorshipRequests from "./MentorshipRequests";
import axios from "axios";
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import AcceptedRequests from "./AcceptedRequests";
import RejectedRequests from "./RejectedRequests";
import AlumniDirectory from "./AlumniDirectory";
import AlumniProfile from "./AlumniProfile";
const BASE_URL = import.meta.env.VITE_API_URL;

const ViewAlumniProfile = () => {
  const userId = localStorage.getItem("userId");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [alumni, setAlumni] = useState({});

  useEffect(() => {
    const getAlumni = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/profile/${userId}`);
        setAlumni(res.data);
      } catch (err) {
        console.log("Error during fetching alumni profile: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };

    getAlumni();
  }, []);
  return (
    <>
      <div className="min-h-screen bg-slate-50 font-sans flex text-slate-800">
        <Sidebar isSidebarOpen={isSidebarOpen} />
        {/* MAIN CONTENT WRAPPER */}
        <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
          {/* HEADER */}
          <Header
            isSidebarOpen={isSidebarOpen}
            setIsSidebarOpen={setIsSidebarOpen}
            alumni={alumni}
          />
          <main>
            <AlumniProfile/>
          </main>
        </div>

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/30 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </div>
    </>
  );
};

export default ViewAlumniProfile;
