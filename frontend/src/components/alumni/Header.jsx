import React from 'react'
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
import {useAuth} from "../../AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom'; 
import { useState, useEffect } from 'react';
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

const Header = ({isSidebarOpen, setIsSidebarOpen, alumni}) => {

  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const {currUser, setCurrUser, setCurrRole, currRole} = useAuth();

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
  }

  useEffect(()=> {
    const getUser = async () => {
      try{
        if(userId){
          const res = await axios.get(`${BASE_URL}/profile/${userId}`);
          setName(res.data.name);
          console.log(res.data.name);
        }
      }catch(err){
        console.log("Error fetching user: ", err);
        if(err.response && err.response.data){
          toast.error(err.response.data);
        }
      }
    }
    getUser();
  }, []);
  return (
    <header className="bg-white border-b border-slate-100 h-16 px-4 lg:px-8 flex items-center justify-between sticky top-0 z-40">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          >
            <LuLayoutDashboard size={20} />
          </button>

          {/* Search Bar */}
          <div className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 w-80 max-w-xs focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition">
            <LuSearch className="text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search alumni, events, mentees..."
              className="bg-transparent text-sm outline-none w-full placeholder:text-slate-400"
            />
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-4 ml-auto">
            {/* <button className="relative p-2 text-slate-600 hover:bg-slate-50 rounded-full transition">
              <LuBell size={20} />
              <span className="absolute top-1 right-1 bg-red-500 text-[10px] font-bold text-white h-4 w-4 rounded-full flex items-center justify-center border-2 border-white">
                2
              </span>
            </button> */}

            {/* <div className="h-8 w-px bg-slate-200" /> */}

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
                      className='relative'
                    >
                      <Avatar sx={{ width: 40, height: 40 }}>{name[0]}</Avatar>
                      <p className='absolute top-8.5 right-1 bg-green-500 h-2 w-2 rounded-2xl border-white border-2 p-1'></p>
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
                  <MenuItem onClick={handleClose}>
                    <Avatar /> Profile
                  </MenuItem>
                  
                  <MenuItem onClick={() => {
                    handleClose();
                    handleLogOut();
                  }}>
                    <ListItemIcon>
                      <Logout fontSize="small" />
                    </ListItemIcon>
                    Logout
                  </MenuItem>
                </Menu>
              </div>
            )}
          </div>
        </header>
  )
}

export default Header