import React, { useEffect } from "react";
import {
  FiSearch,
  FiUsers,
  FiAward,
  FiCalendar,
  FiBriefcase,
  FiMessageSquare,
} from "react-icons/fi";
import { IoSchoolOutline } from "react-icons/io5";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import PersonAdd from "@mui/icons-material/PersonAdd";
import Settings from "@mui/icons-material/Settings";
import Logout from "@mui/icons-material/Logout";
import { useAuth } from "../AuthContext";
import { toast } from "react-toastify";
import { FaHome } from "react-icons/fa";
import { FaUserGraduate } from "react-icons/fa";
import { FaChalkboardTeacher } from "react-icons/fa";
import { MdOutlineEventNote } from "react-icons/md";
import { SiJquery } from "react-icons/si";
import axios from "axios";
import NavbarLinks from "./NavbarLinks";

const BASE_URL = import.meta.env.VITE_API_URL;

const Navbar = ({role}) => {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const { currUser, setCurrUser, setCurrRole, currRole } = useAuth();

  const [name, setName] = useState("");
  //profile logic material ui
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  //logout functionality
  const handleLogOut = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setCurrUser(null);
    setCurrRole(null);
    navigate("/");
    toast.success("Successfully logged out!");
  };

  useEffect(() => {
    const getUser = async () => {
      try {
        if (userId) {
          const res = await axios.get(`${BASE_URL}/profile/${userId}`);
          setName(res.data.name);
          console.log(res.data.name);
        }
      } catch (err) {
        console.log("Error fetching user: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data);
        }
      }
    };
    getUser();
  }, []);
  return (
    <div className="border-b border-gray-300">
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 relative">
          
          {/* Logo */}
          <div className="ml-6 md:ml-0 flex items-center gap-2 transition-all">
            <div className="rounded-lg bg-[#2563EB] p-2 text-white">
              <IoSchoolOutline className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                AlumNet
              </span>
              <p className="text-[10px] text-slate-500 font-medium tracking-wide -mt-1">
                Connecting Beyond Campus
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <NavbarLinks role={role}/>
          </nav>

          {/* Search Bar & Auth Buttons */}
          <div className="flex items-center gap-5">
            <div className="relative hidden lg:block w-64">
              <input
                type="text"
                placeholder="Search alumni, skills, companies..."
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-4 pr-10 text-xs focus:border-[#2563EB] focus:bg-white focus:outline-none transition-all"
              />
              <FiSearch className="absolute right-3 top-3 h-4 w-4 text-slate-400" />
            </div>
            {!userId && (
              <button
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            )}
            {!userId && (
              <button
                className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors cursor-pointer"
                onClick={() => navigate("/register")}
              >
                Register
              </button>
            )}

            {/* //Dialog logic */}
            {userId && (
              <div>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    textAlign: "center",
                  }}
                >
                  <Tooltip title="Account settings">
                    <IconButton
                      onClick={handleClick}
                      size="small"
                      sx={{ ml: 2 }}
                      aria-controls={open ? "account-menu" : undefined}
                      aria-haspopup="true"
                      aria-expanded={open}
                      className="relative"
                    >
                      <Avatar sx={{ width: 40, height: 40 }}>{name[0]}</Avatar>
                      <p className="absolute top-8.5 right-1 bg-green-500 h-2 w-2 rounded-2xl border-white border-2 p-1"></p>
                    </IconButton>
                  </Tooltip>
                </Box>
                <Menu
                  anchorEl={anchorEl}
                  id="account-menu"
                  open={open}
                  onClose={handleClose}
                  onClick={handleClose}
                  slotProps={{
                    paper: {
                      elevation: 0,
                      sx: {
                        overflow: "visible",
                        filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                        mt: 1.5,
                        width: 200,
                        "& .MuiAvatar-root": {
                          width: 32,
                          height: 32,
                          ml: -0.5,
                          mr: 1,
                        },
                        "&::before": {
                          content: '""',
                          display: "block",
                          position: "absolute",
                          top: 0,
                          right: 14,
                          width: 10,
                          height: 10,
                          bgcolor: "background.paper",
                          transform: "translateY(-50%) rotate(45deg)",
                          zIndex: 0,
                        },
                      },
                    },
                  }}
                  transformOrigin={{ horizontal: "right", vertical: "top" }}
                  anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                > 
                <div className="sidebar-link md:hidden">
                  <MenuItem onClick={()=>{
                    navigate("/");
                    handleClose();
                    
                  }}>
                    <ListItemIcon>
                      <FaHome className="text-xl" />
                    </ListItemIcon>
                    Home
                  </MenuItem>

                  <MenuItem onClick={()=>{
                    navigate("/alumnis");
                    handleClose();
                    
                  }}>
                    <ListItemIcon>
                      <FaUserGraduate className="text-xl" />
                    </ListItemIcon>
                    Alumni Directory
                  </MenuItem>

                  <MenuItem onClick={()=>{
                    navigate("/mentors");
                    handleClose();
                    
                  }}>
                    <ListItemIcon>
                      <FaChalkboardTeacher  className="text-xl" />
                    </ListItemIcon>
                    Mentorship
                  </MenuItem>

                  <MenuItem onClick={()=>{
                    navigate("/events");
                    handleClose();
                    
                  }}>
                    <ListItemIcon>
                      <MdOutlineEventNote  className="text-xl" />
                    </ListItemIcon>
                    Events
                  </MenuItem>

                  <MenuItem onClick={()=>{
                    navigate("/aboutus");
                    handleClose();
                    
                  }}>
                    <ListItemIcon>
                      <SiJquery  className="text-xl" />
                    </ListItemIcon>
                    About Us
                  </MenuItem>
                  <hr className="mx-2 text-slate-300 my-1" />
                  </div>

                  <MenuItem onClick={handleClose}>
                    <Avatar /> Profile
                  </MenuItem>

                  <MenuItem
                    onClick={() => {
                      handleClose();
                      handleLogOut();
                    }}
                  >
                    <ListItemIcon>
                      <Logout fontSize="small" />
                    </ListItemIcon>
                    Logout
                  </MenuItem>
                </Menu>
              </div>
            )}
          </div>
        </div>
      </header>
    </div>
  );
};

export default Navbar;
