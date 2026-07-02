import React, { useEffect, useState } from "react";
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
import { IoSchoolOutline } from "react-icons/io5";
import SidebarLink from "./SidebarLink";
import Sidebar from "./Sidebar";
import { toast } from "react-toastify";
import axios from "axios";
import MentorshipRequests from "./MentorshipRequests";
import Loader from "../Loader";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import AcceptedRequests from "./AcceptedRequests";
const BASE_URL = import.meta.env.VITE_API_URL;

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [alumni, setAlumni] = useState({});
  const [currentMentorships, setCurrentMentorships] = useState(0);
  const [pendingMentorships, setPendingMentorships] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const Navigate = useNavigate();
  const userId = localStorage.getItem("userId");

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

    const getMentorshipRequests = async () => {
      try {
        const result = await axios.get(
          `${BASE_URL}/alumni/mentorshipReq/${userId}`,
        );
        for (let request of result.data) {
          if (request.status === "pending") {
            setPendingMentorships((prev) => prev + 1);
          } else if (request.status === "accepted") {
            setCurrentMentorships((prev) => prev + 1);
          }
        }
      } catch (err) {
        console.log("Error during fetching mentorship requests: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getMentorshipRequests();
  }, []);

  const stats = [
    {
      title: "Active Mentorships",
      value: `${currentMentorships}`,
      sub: "Students connected",
      icon: LuUsers,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pending Requests",
      value: `${pendingMentorships}`,
      sub: "New mentorship requests",
      icon: LuUserCheck,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Unread Messages",
      value: "5",
      sub: "New messages",
      icon: LuMessageSquare,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Events Joined",
      value: "12",
      sub: "Events this year",
      icon: LuCalendar,
      color: "bg-orange-50 text-orange-600",
    },
  ];
  
  const upcomingEvents = [
    {
      id: 1,
      title: "Alumni Talk: Building a Career in Product Management",
      date: "25 May 2024 • 6:00 PM",
      type: "Virtual",
      action: "Join",
    },
    {
      id: 2,
      title: "Alumni Meet & Network 2024",
      date: "02 June 2024 • 11:00 AM",
      type: "On Campus",
      action: "Register",
    },
    {
      id: 3,
      title: "Resume Building Workshop",
      date: "10 June 2024 • 5:00 PM",
      type: "Virtual",
      action: "Join",
    },
  ];

  return (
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
        {/* DASHBOARD BODY */}
        <main className="p-4 lg:p-8 space-y-6 max-w-350 w-full mx-auto">
          {/* Welcome Text */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              Welcome back, {alumni.name}!{" "}
              <span className="animate-bounce">👋</span>
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Here's what's happening with your connections today.
            </p>
          </div>

          {/* STATS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-start justify-between"
              >
                <div className="space-y-1">
                  <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    {stat.title}
                  </span>
                  <div className="text-3xl font-extrabold text-slate-900">
                    {stat.value}
                  </div>
                  <span className="text-xs text-slate-500 block pt-1">
                    {stat.sub}
                  </span>
                </div>
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <stat.icon size={22} />
                </div>
              </div>
            ))}
          </div>

          {/* LOWER SECTION GRID */}
          <div className="gap-6 items-start">
            {/* LEFT 2 COLUMNS (Requests & Active Mentorships) */}
            <div className="space-y-6">
              {/* Recent Mentorship Requests */}
              <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900">
                    Recent Mentorship Requests
                  </h3>
                  <button
                    className="cursor-pointer text-xs font-semibold text-blue-600 hover:underline"
                    onClick={() => Navigate("/alumni/mentor-requests")}
                  >
                    View All
                  </button>
                </div>
                <MentorshipRequests isFull="false" />
              </div>

              {/* My Active Mentorships */}
              <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900">
                    My Active Mentorships
                  </h3>
                  <button className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer" onClick={()=> Navigate("/alumni/myMentorships")}>
                    View All
                  </button>
                </div>
                <AcceptedRequests />
              </div>
            </div>
          </div>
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
  );
}
