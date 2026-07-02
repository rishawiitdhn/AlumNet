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

export default function EventCard({ event }) {
  const formatTime = (date) => {
    if (!date) return "";

    const jsDate = new Date(date);

    return jsDate.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow">
      <div className="flex-1">
        <h3 className="text-slate-900 font-semibold text-base">
          {event.title}
        </h3>
        <p className="text-slate-500 text-sm mt-1 leading-relaxed">
          {event.description}
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mt-3 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            {event.mode === "online" ? (
              <>
                <FiGlobe className="text-slate-400" />
                <span
                  className="text-blue-600 cursor-pointer font-medium bg-slate-300 px-2 rounded-sm"
                  onClick={() => window.open(event.venue, "_blank")}
                >
                  Online
                </span>
              </>
            ) : (
              <>
                <FiMapPin className="text-slate-400" />
                {event.venue}
              </>
            )}
          </span>
          <span className="flex items-center gap-1.5">
            <FiCalendar className="text-slate-400" />
            {event?.date?.split("T")[0]}
          </span>
          <span className="flex items-center gap-1.5">
            <FiClock className="text-slate-400" />
            {formatTime(event?.date)}
          </span>
        </div>
      </div>

    {/* {<button className="self-start sm:self-center border border-blue-600 text-blue-600 text-sm font-medium px-5 py-2 rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer">
      Register
    </button>} */}
    </div>
  );
}
