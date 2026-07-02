import React from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import { FaHome } from "react-icons/fa";
import { FaUserGraduate } from "react-icons/fa";
import { FaChalkboardTeacher } from "react-icons/fa";
import { MdOutlineEventNote } from "react-icons/md";
import { SiJquery } from "react-icons/si";
import { useNavigate } from "react-router-dom";

const NavbarLinksMobile = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  return (
    <div className="sidebar-link md:hidden">
      <MenuItem
        onClick={() => {
          navigate("/");
          handleClose();
        }}
      >
        <ListItemIcon>
          <FaHome className="text-xl" />
        </ListItemIcon>
        Home
      </MenuItem>

      <MenuItem
        onClick={() => {
          navigate("/alumnis");
          handleClose();
        }}
      >
        <ListItemIcon>
          <FaUserGraduate className="text-xl" />
        </ListItemIcon>
        Alumni Directory
      </MenuItem>

      {role !== "admin" && (
        <MenuItem
          onClick={() => {
            navigate("/mentors");
            handleClose();
          }}
        >
          <ListItemIcon>
            <FaChalkboardTeacher className="text-xl" />
          </ListItemIcon>
          Mentorship
        </MenuItem>
      )}

      <MenuItem
        onClick={() => {
          navigate(
            role === "admin"
              ? "/admin/events"
              : role === "student"
                ? "/student/events" 
                : "/alumni/events",
          );
          handleClose();
        }}
      >
        <ListItemIcon>
          <MdOutlineEventNote className="text-xl" />
        </ListItemIcon>
        Events
      </MenuItem>

      <MenuItem
        onClick={() => {
          navigate("/aboutus");
          handleClose();
        }}
      >
        <ListItemIcon>
          <SiJquery className="text-xl" />
        </ListItemIcon>
        About Us
      </MenuItem>
      <hr className="mx-2 text-slate-300 my-1" />
    </div>
  );
};

export default NavbarLinksMobile;
