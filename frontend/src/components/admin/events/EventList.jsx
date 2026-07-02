import React, { useEffect, useState } from "react";
import Navbar from "../../Navbar";
import Footer from "../../Footer";
import {
  FiMapPin,
  FiCalendar,
  FiClock,
  FiChevronRight,
  FiGlobe,
} from "react-icons/fi";
import { HiOutlineCalendar } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import EventCard from "./EventCard";
import axios from "axios";
const BASE_URL = import.meta.env.VITE_API_URL;

const EventList = () => {
  const role = localStorage.getItem("role");
  const Navigate = useNavigate();
  const [events, setEvents] = useState([{}]);

  useEffect(() => {
    const getEvents = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/admin/events`);
        setEvents(res.data);
      } catch (err) {
        console.error("Error registering user: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getEvents();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="grow">
        <div className="min-h-screen bg-slate-50">
          {/* Hero */}
          <div className="bg-linear-to-r from-blue-50 to-indigo-50 px-6 sm:px-10 py-10 flex items-center justify-between overflow-hidden">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
                Events
              </h1>
              <p className="text-slate-500 mt-2 text-sm sm:text-base max-w-md">
                Discover upcoming events, reunions, webinars and networking
                opportunities.
              </p>
            </div>
            <div className="hidden sm:block text-6xl">📅</div>
          </div>

          {/* Events list */}
          <div className="lg:col-span-3 mx-2 sm:mx-10">
            <div className="flex items-center justify-between px-5 mb-4 mt-2">
              <h2 className="text-slate-900 font-semibold text-lg">
                Upcoming Events
              </h2>
              {role==="admin" && <button
                className="font-medium bg-blue-700 px-2 py-1 rounded-lg border-black text-white cursor-pointer"
                onClick={() => Navigate("/admin/create-event")}
              >
                Create New Event
              </button>}
            </div>

            <div className="flex flex-col gap-4">
              {events && events.length>0 && events.map((event, idx) => (
                <EventCard key={idx} event={event} />
              ))}
            </div>

            {/* <div className="flex justify-center mt-6">
              <button className="flex items-center gap-1 border border-blue-600 text-blue-600 text-sm font-medium px-5 py-2 rounded-lg hover:bg-blue-50 transition-colors">
                View All Events
                <FiChevronRight />
              </button>
            </div> */}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default EventList;
