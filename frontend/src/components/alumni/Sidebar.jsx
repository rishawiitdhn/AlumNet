import React, { useState, useEffect } from "react";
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
import ChecklistItem from "./CheckList";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
const BASE_URL = import.meta.env.VITE_API_URL;
import axios from "axios";

export default function Sidebar({ isSidebarOpen }) {
  const userId = localStorage.getItem("userId");
  const Navigate = useNavigate();
  const location = useLocation();
  const [mentorshipRequests, setMentorshipRequests] = useState([{}]);

  useEffect(() => {
    const getMentorshipRequests = async () => {
      try {
        const result = await axios.get(
          `${BASE_URL}/alumni/mentorshipReq/${userId}`,
        );

        const requests = result.data;
        const filterMentorships = requests.filter(
          (req) => req.status === "pending",
        );
        setMentorshipRequests(filterMentorships);
        console.log(filterMentorships)
      } catch (err) {
        console.log("Error during fetching mentorship requests: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getMentorshipRequests();
  }, []);
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-100 flex flex-col justify-between p-6 transition-transform transform lg:translate-x-0 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div>
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-blue-600 text-white p-2 rounded-xl shadow-md shadow-blue-200">
            <IoSchoolOutline size={24} />
          </div>
          <div>
            <h1 className="font-bold text-lg text-slate-900 leading-tight">
              AlumNet
            </h1>
            <p className="text-xs text-slate-400">Connecting Beyond Campus</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1">
          <SidebarLink
            icon={LuLayoutDashboard}
            label="Dashboard"
            onClick={() => Navigate("/")}
            active={location.pathname === "/"}
          />
          <SidebarLink
            icon={LuUserCheck}
            label="Mentorship Requests"
            badge={mentorshipRequests.length!==0 ? mentorshipRequests.length : undefined}
            onClick={() => Navigate("/alumni/mentor-requests")}
            active={location.pathname === "/alumni/mentor-requests"}
          />
          <SidebarLink
            icon={LuUsers}
            label="My Mentorships"
            onClick={() => Navigate("/alumni/myMentorships")}
            active={location.pathname === "/alumni/myMentorships"}
          />
          <SidebarLink
            icon={LuCalendar}
            label="Events"
            onClick={() => Navigate("/")}
            active={location.pathname === "/"}
          />
          <SidebarLink
            icon={LuUsers}
            label="Alumni Directory"
            onClick={() => Navigate("/alumni/alumniDirectory")}
            active={location.pathname === "/alumni/alumniDirectory"}
          />
        </nav>
      </div>

      {/* Sidebar Footer Card */}
      <div className="space-y-4">
        <div className="bg-blue-50 rounded-2xl p-4 text-center relative overflow-hidden">
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-100 rounded-full opacity-50 pointer-events-none" />
          <h4 className="font-bold text-sm text-blue-900 mb-1">
            Make an Impact
          </h4>
          <p className="text-xs text-blue-700 mb-3 px-2">
            Share your knowledge and help students grow in their careers.
          </p>
          <button className="bg-blue-600 text-white text-xs font-semibold py-2 px-4 rounded-xl w-full hover:bg-blue-700 transition">
            Become a Mentor
          </button>
        </div>

        <button className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl w-full transition">
          <LuLogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
