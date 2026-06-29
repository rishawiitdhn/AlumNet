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
import ChecklistItem from "./CheckList";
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
  const activeMentorships = [
    {
      id: 1,
      name: "Priya Patel",
      meta: "B.Tech CSE, 3rd Year",
      time: "10:30 AM",
      msg: "Last message: Thank you so much for your advice on DSA!",
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    },
    {
      id: 2,
      name: "Arjun Verma",
      meta: "B.Tech IT, 2nd Year",
      time: "Yesterday",
      msg: "Last message: Can you suggest some resources for system design?",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    },
    {
      id: 3,
      name: "Neha Gupta",
      meta: "B.Tech ECE, 3rd Year",
      time: "2 days ago",
      msg: "Last message: That was really helpful! I'll keep you updated.",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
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
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
            {/* LEFT 2 COLUMNS (Requests & Active Mentorships) */}
            <div className="xl:col-span-2 space-y-6">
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

            {/* RIGHT COLUMN (Upcoming Events & Profile Strength) */}
            <div className="space-y-6">
              {/* Upcoming Events */}
              <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900">Upcoming Events</h3>
                  <button className="text-xs font-semibold text-blue-600 hover:underline">
                    View All
                  </button>
                </div>
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                    <div
                      key={event.id}
                      className="flex gap-3 items-start p-2 rounded-xl hover:bg-slate-50/80 transition"
                    >
                      {/* Fake Thumbnail placeholder */}
                      <div className="w-12 h-12 bg-slate-100 rounded-xl shrink-0 flex items-center justify-center text-slate-400">
                        <LuCalendar size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span
                          className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-md mb-1 ${event.type === "Virtual" ? "bg-blue-50 text-blue-600" : "bg-green-50 text-green-600"}`}
                        >
                          {event.type}
                        </span>
                        <h4 className="font-semibold text-xs text-slate-900 leading-snug line-clamp-2">
                          {event.title}
                        </h4>
                        <p className="text-[11px] text-slate-400 font-medium mt-1">
                          {event.date}
                        </p>
                      </div>
                      <button
                        className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition shrink-0 self-center ${event.action === "Join" ? "bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`}
                      >
                        {event.action}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Profile Strength */}
              <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
                <h3 className="font-bold text-slate-900 mb-4">
                  Profile Strength
                </h3>

                <div className="flex items-center gap-4 mb-5">
                  {/* Circular Progress Representation */}
                  <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                    <svg
                      className="w-full h-full transform -rotate-90"
                      viewBox="0 0 36 36"
                    >
                      <path
                        className="text-slate-100"
                        strokeWidth="3"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="text-blue-600"
                        strokeDasharray="85, 100"
                        strokeWidth="3"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <span className="absolute text-sm font-bold text-slate-800">
                      85%
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">
                      Your profile looks great!
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Complete your profile to connect with more students.
                    </p>
                  </div>
                </div>

                {/* Checklist */}
                <div className="space-y-2.5 mb-5">
                  <ChecklistItem label="Add profile picture" checked />
                  <ChecklistItem
                    label="Add your company and position"
                    checked
                  />
                  <ChecklistItem label="Add your skills" checked />
                  <ChecklistItem
                    label="Add your LinkedIn profile"
                    checked={false}
                  />
                </div>

                <button className="w-full text-center border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs py-2 rounded-xl transition">
                  Edit Profile
                </button>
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
