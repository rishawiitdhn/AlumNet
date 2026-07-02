import React, { useEffect, useState } from "react";
import {
  FiUsers,
  FiUserCheck,
  FiAlertTriangle,
  FiBriefcase,
  FiCheckCircle,
  FiXCircle,
} from "react-icons/fi";
import { toast } from "react-toastify";
import axios from "axios";
const BASE_URL = import.meta.env.VITE_API_URL;

const DataCards = () => {
  const [users, setUsers] = useState([{}]);
  const [activeMentorships, setActiveMentorships] = useState([{}]);
  const [pendingRequests, setPendingRequests] = useState([{}]);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/allUsers`);
        setUsers(res.data);
      } catch (err) {
        console.log("Error during fetching all users: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getUsers();

    const getActiveMentorships = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/alumni/mentorship/active`);
        setActiveMentorships(res.data);
      } catch (err) {
        console.log("Error during fetching Active Mentorships: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getActiveMentorships();

    const getPendingRequests = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/alumni/mentorship/pending`);
        console.log(res.data);
        setPendingRequests(res.data);
      } catch (err) {
        console.log("Error during fetching Active Mentorships: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getPendingRequests();
  }, []);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {/* Total Users */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
        <div>
          <p className="text-slate-500 text-sm font-medium">
            Total Network Users
          </p>
          <h3 className="text-2xl font-bold mt-1 text-slate-900">
            {users.length}
          </h3>
          <span className="text-xs font-medium text-emerald-600 mt-1 inline-block">
            Students & Alumni connected
          </span>
        </div>
        <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
          <FiUsers className="w-6 h-6" />
        </div>
      </div>

      {/* Active Mentorships */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
        <div>
          <p className="text-slate-500 text-sm font-medium">
            Active Mentorships
          </p>
          <h3 className="text-2xl font-bold mt-1 text-slate-900">
            {activeMentorships.length}
          </h3>
          <span className="text-xs font-medium text-emerald-600 mt-1 inline-block">
            Active 1-on-1 connections
          </span>
        </div>
        <div className="bg-purple-50 p-3 rounded-xl text-purple-600">
          <FiBriefcase className="w-6 h-6" />
        </div>
      </div>

      {/* Pending Requests */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
        <div>
          <p className="text-slate-500 text-sm font-medium">
            Pending Approvals
          </p>
          <h3 className="text-2xl font-bold mt-1 text-slate-900">
            {pendingRequests.length}
          </h3>
          <span className="text-xs font-medium text-amber-600 mt-1 inline-block">
            Requires verification
          </span>
        </div>
        <div className="bg-amber-50 p-3 rounded-xl text-amber-600">
          <FiUserCheck className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default DataCards;
