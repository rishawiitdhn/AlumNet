import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useState, useEffect } from "react";
import { Button, Select, MenuItem, Menu as MuiMenu } from "@mui/material";
const BASE_URL = import.meta.env.VITE_API_URL;
import axios from "axios";
// Mock Data for the Growth Chart
// const chartData = [
//   { name: "Jan", Students: 40, Alumni: 24 },
//   { name: "Feb", Students: 55, Alumni: 35 },
//   { name: "Mar", Students: 85, Alumni: 50 },
//   { name: "Apr", Students: 120, Alumni: 75 },
//   { name: "May", Students: 145, Alumni: 90 },
//   { name: "Jun", Students: 190, Alumni: 120 },
// ];
const GrowthChart = () => {
  const obj = {
    1: "Jan",
    2: "Feb",
    3: "Mar",
    4: "Apr",
    5: "May",
    6: "Jun",
    7: "Jul",
    8: "Aug",
    9: "Sep",
    10: "Oct",
    11: "Nov",
    12: "Dec",
  };

  const [timeRange, setTimeRange] = useState("6months");
  const [chartData, setChartData] = useState();

  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/allUsers`);
        const users = res.data;
        const now = new Date();

        // Create the last 6 months
        const data = [];

        for (let i = 5; i >= 0; i--) {
          const d = new Date(now.getFullYear(), now.getMonth() - i, 1); // if neg occurs in month, js automitacally does for previous year

          data.push({
            month: d.getMonth(),
            year: d.getFullYear(),
            name: obj[d.getMonth() + 1],
            Students: 0,
            Alumni: 0,
          });
        }

        for (const user of users) {
          const created = new Date(user.createdAt);

          const month = created.getMonth();
          const year = created.getFullYear();

          for (const item of data) {
            if (item.month === month && item.year === year) {
              if (user.role === "student") item.Students++;
              else if (user.role === "alumni") item.Alumni++;
            }
          }
        }
        setChartData(data);
      } catch (err) {
        console.log("Error during fetching all users: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getUsers();
  }, []);
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm lg:col-span-2 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            User Sign-up Velocity
          </h2>
          <p className="text-xs text-slate-500">
            Breakdown of student and alumni acquisitions
          </p>
        </div>
        <Select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          size="small"
          className="bg-slate-50 text-xs"
          sx={{ "& .MuiSelect-select": { paddingY: "6px", fontSize: "13px" } }}
        >
          {/* <MenuItem value="30days">Last 30 Days</MenuItem> */}
          <MenuItem value="6months">Last 6 Months</MenuItem>
        </Select>
      </div>

      <div className="w-full h-72 mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorAlumni" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#f1f5f9"
            />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: "#64748b" }}
              stroke="#cbd5e1"
            />
            <YAxis tick={{ fontSize: 12, fill: "#64748b" }} stroke="#cbd5e1" />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="Students"
              stroke="#2563eb"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorStudents)"
            />
            <Area
              type="monotone"
              dataKey="Alumni"
              stroke="#a855f7"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorAlumni)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default GrowthChart;
