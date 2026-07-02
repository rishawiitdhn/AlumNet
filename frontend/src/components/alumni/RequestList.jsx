import React from "react";
import MentorshipRequests from "./MentorshipRequests";
import axios from "axios";
import { useEffect, useState } from "react";
import Loader from "../Loader";
import {
  LuLayoutDashboard,
  LuUser,
  LuUserCheck,
  LuUsers,
  LuMessageSquare,
  LuCalendar,
  LuFolderHeart,
  LuBriefcase,
  LuSettings,
  LuLogOut,
  LuSearch,
  LuBell,
  LuChevronDown,
} from "react-icons/lu";
import Sidebar from "./Sidebar";
import Header from "./Header";
import AcceptedRequests from "./AcceptedRequests";
import RejectedRequests from "./RejectedRequests";
const BASE_URL = import.meta.env.VITE_API_URL;

const RequestList = () => {
  const userId = localStorage.getItem("userId");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [alumni, setAlumni] = useState({});
  const [isChanged, setIsChanged] = useState(false); // This state is created only to 
                                                    // keep track to re-render the 
                                                    // accepted and rejected mentorship component
                                                    //  so that it will update in real time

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
          {alumni && alumni.isApproved === false && <div className="flex justify-center m-5">
            <p className="text-red-500 text-lg font-medium bg-blue-300 py-1 px-3 rounded-xl">You are not Verified till now!</p>
          </div> }
          {/* DASHBOARD BODY */}
          {alumni && alumni.isApproved === true && <main className="p-4 lg:p-8 space-y-6 max-w-350 w-full mx-auto">
            {/* LOWER SECTION GRID */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
              {/* LEFT 2 COLUMNS (Requests & Active Mentorships) */}
              <div className="xl:col-span-2 space-y-6">
                {/* Recent Mentorship Requests */}
                <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-slate-900">
                      Mentorship Requests
                    </h3>
                  </div>
                  {isLoading && <Loader />}
                  {!isLoading && (
                    <MentorshipRequests
                      isFull="false"
                      isChanged={isChanged}
                      setIsChanged={setIsChanged}
                    />
                  )}
                </div>

                {/* Accepted Requests */}
                <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-slate-900">
                      Accepted Requests
                    </h3>
                  </div>
                  {isLoading && <Loader />}
                  {!isLoading && <AcceptedRequests isChanged={isChanged} />}
                </div>

                {/* Rejected Requests */}
                <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-slate-900">
                      Rejected Requests
                    </h3>
                  </div>
                  {isLoading && <Loader />}
                  {!isLoading && <RejectedRequests isChanged={isChanged} />}
                </div>
              </div>
            </div>
          </main>}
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

export default RequestList;
