import React, { useEffect, useState } from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { MdOutlineEdit } from "react-icons/md";
import { useNavigate } from "react-router-dom";
const BASE_URL = import.meta.env.VITE_API_URL;

const UserProfile = () => {
  const Navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const [user, setUser] = useState({});

  useEffect(() => {
    const getUser = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/profile/${userId}`);
        setUser(res.data);
      } catch (err) {
        console.log("Error during fetching User: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getUser();
  }, []);
  return (
    <div className="flex flex-col bg-gray-100 min-h-screen min-w-screen">
      <Navbar />
      <div className="relative overflow-hidden min-h-125 lg:min-h-112.5">
        {/* Background Image */}
        <img
          src="https://people.iitism.ac.in/~mvegm/images/iitism_cover.jpg"
          alt="cover"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-[#03204d]/95 via-[#03204d]/85 to-[#03204d]/60" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-0 min-h-125 lg:min-h-112.5 flex items-center">
          <div className="flex flex-col md:flex-row items-center md:items-center gap-8 lg:gap-12 w-full">
            {/* Profile Image */}
            <div className="shrink-0">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="profile"
                className="
            w-40 h-40
            sm:w-48 sm:h-48
            lg:w-56 lg:h-56
            rounded-full
            border-4 border-amber-300
            object-cover
          "
              />
            </div>

            {/* Details */}
            <div className="text-white text-left flex-1">
              <p className="text-amber-300 text-sm mb-2">{user.role}</p>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
                {user.name}
              </h1>

              <p className="text-amber-100 text-sm sm:text-base mb-6">
                {user.bio}
              </p>

              <div className="space-y-3 text-sm sm:text-base text-slate-200">
                <p>
                  🎓 {user.department}, {user.batch}
                </p>
                {user.role === "alumni" && (
                  <p className="flex justify-center md:justify-start">
                    💼 {user.position} @{" "}
                    <span className="font-bold ml-1.5">
                      {user.company}
                    </span>{" "}
                  </p>
                )}
                <p>✉️ {user.email}</p>
              </div>
              <button
                className="mt-5 bg-white text-blue-600 px-2 border-2 rounded-lg font-medium flex gap-2 items-center py-1 cursor-pointer hover:bg-blue-100 transition-all"
                onClick={() => Navigate(`/profile/update/${userId}`)}
              >
                {" "}
                <MdOutlineEdit size={20} /> Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default UserProfile;
