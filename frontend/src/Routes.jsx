import React, { useEffect, useState } from "react";
import { useNavigate, useRoutes } from "react-router-dom";

// Auth context
import { useAuth } from "./AuthContext";

// Pages
import Home from "./components/Home";
import Register from "./components/auth/Register";
import Login from "./components/auth/Login";
import AlumniDirectory from "./components/alumni/AlumniDirectory";
import AlumniProfile from "./components/alumni/AlumniProfile";
import Dashboard from "./components/alumni/Dashboard";
import MentorshipRequests from "./components/alumni/MentorshipRequests";
import RequestList from "./components/alumni/RequestList";
import MyMentorships from "./components/alumni/MyMentorships";
import MyMentors from "./components/student/MyMentors";
import AdminDahsboard from "./components/admin/AdminDahsboard";
import AlumniDirectoryWrap from "./components/alumni/AlumniDirectoryWrap"
import ViewAlumniDirectory from "./components/alumni/ViewAlumniDirectory";
import AlumniProfileWrap from "./components/alumni/AlumniProfileWrap";
import ViewAlumniProfile from "./components/alumni/ViewAlumniProfile";
const ProjectRoutes = () => {
  const { currUser, setCurrUser, currRole, setCurrRole } = useAuth();

  const element = useRoutes([
    {
      path: "/",
      element: (currRole==="student") ? <Home/> : ((currRole==="alumni") ? <Dashboard/> : ((currRole === "admin") ? <AdminDahsboard/> : <Home/>))
    },
    {
      path: "/register",
      element: <Register/> 
    },
    {
      path: "/login",
      element: <Login/> 
    },
    {
      path: "/alumnis",
      element: <AlumniDirectoryWrap/> 
    },
    {
      path: "/alumni/profile/:alumniId",
      element: (currRole === "student") ? <AlumniProfileWrap/> : <ViewAlumniProfile/>
    },
    {
      path: "/alumni/mentor-requests",
      element: <RequestList/> 
    },
    {
      path: "/alumni/myMentorships",
      element: <MyMentorships/> 
    },
    {
      path: "/alumni/alumniDirectory",
      element: <ViewAlumniDirectory/> 
    },
    {
      path: "/mentors",
      element: <MyMentors/> 
    },
  ]);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    const role = localStorage.getItem("role");

    if (userId && role) {
      setCurrUser(userId);
      setCurrRole(role);
    }
  }, []);

  return element;
};

export default ProjectRoutes;
