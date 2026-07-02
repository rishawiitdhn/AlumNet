import React from "react";
import { NavLink } from "react-router-dom";
const NavbarLinks = () => {
  const role = localStorage.getItem("role");
  return (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          `hover:text-[#2563EB] transition-colors ${isActive ? "text-[#2563EB] border-b-2" : ""}`
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/alumnis"
        className={({ isActive }) =>
          `hover:text-[#2563EB] transition-colors ${isActive ? "text-[#2563EB] border-b-2" : ""}`
        }
      >
        Alumni Directory
      </NavLink>

      {role !== "admin" && (
        <NavLink
          to="/mentors"
          className={({ isActive }) =>
            `hover:text-[#2563EB] transition-colors ${isActive ? "text-[#2563EB] border-b-2" : ""}`
          }
        >
          Mentorship
        </NavLink>
      )}

      <NavLink
        to={
          role === "admin"
            ? "/admin/events"
            : role === "student"
              ? "/student/events"
              : "/alumni/events"
        }
        className={({ isActive }) =>
          `hover:text-[#2563EB] transition-colors ${isActive ? "text-[#2563EB] border-b-2" : ""}`
        }
      >
        Events
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) =>
          `hover:text-[#2563EB] transition-colors ${isActive ? "text-[#2563EB] border-b-2" : ""}`
        }
      >
        About Us
      </NavLink>
    </>
  );
};

export default NavbarLinks;
