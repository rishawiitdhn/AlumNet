import React from "react";
import Navbar from "../../Navbar";
import Footer from "../../Footer";
import { 
  FiUsers, 
  FiUserCheck, 
  FiAlertTriangle, 
  FiBriefcase, 
  FiCheckCircle, 
  FiXCircle 
} from 'react-icons/fi';
import { useState, useEffect } from "react";
import { MdMoreVert } from 'react-icons/md';
import { Button, Select, MenuItem, Menu as MuiMenu } from '@mui/material';
import DataCards from "./DataCards";
import GrowthChart from "./GrowthChart";
import PieChartGraph from "./PieChartGraph";
import Verification from "./Verification";


const AdminDashboard = () => {
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="grow">
        <div className="p-6 space-y-6 max-w-400 w-full mx-auto bg-slate-50 min-h-screen">
      
      {/* Page Title Header Block */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500 text-sm">Monitor system signups, pending verifications, and user growth data.</p>
      </div>

      {/* kpi cards */}
      <DataCards/>

      {/*ANALYTICS GRAPH & PIE CHART DISTRIBUTION GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* User Growth Chart Block */}
        <GrowthChart/>

        {/* User Breakdown Pie Chart Block */}
        <PieChartGraph/>

      </div>

      {/* 3. VERIFICATION QUEUE / DATATABLE */}
        <Verification/>

      {/* MUI Actions Menu Dropdown for Responsive Breakpoints */}
      {/* <MuiMenu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleActionClose}
        elevation={2}
      >
        <MenuItem onClick={() => handleApprove(selectedUser?.id)} className="text-emerald-600 gap-2 text-sm">
          <FiCheckCircle className="w-4 h-4" /> Approve Applicant
        </MenuItem>
        <MenuItem onClick={() => handleApprove(selectedUser?.id)} className="text-rose-600 gap-2 text-sm">
          <FiXCircle className="w-4 h-4" /> Deny Access
        </MenuItem>
      </MuiMenu> */}

    </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminDashboard;
