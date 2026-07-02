import React, { useEffect, useState } from "react";
import axios from "axios";
const BASE_URL = import.meta.env.VITE_API_URL;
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

//Data for the Distribution Pie Chart
// const pieData = [
//   { name: 'Students', value: 0, color: '#2563eb' },   // Blue-600
//   { name: 'Alumni', value: 0, color: '#a855f7' },     // Purple-500
//   { name: 'Moderators', value: 0, color: '#0ea5e9' },  // Sky-500
// ];

const PieChartGraph = () => {
  const [pieData, setPieData] = useState([{}]);
  useEffect(() => {
    const getUsers = async () => {
      try {
        const data = [
          { name: "Students", value: 0, color: "#2563eb" },
          { name: "Alumni", value: 0, color: "#a855f7" },
          { name: "Moderators", value: 0, color: "#0ea5e9" },
        ];
        const res = await axios.get(`${BASE_URL}/allUsers`);
        const users = res.data;
        for (let user of users) {
          if (user.role === "student") {
            data[0].value++;
          } else if (user.role === "alumni") {
            data[1].value++;
          } else {
            data[2].value++;
          }
        }
        setPieData(data);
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
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-bold text-slate-900">User Demographics</h2>
        <p className="text-xs text-slate-500 mb-4">
          Distribution across platform roles
        </p>

        <div className="w-full h-64 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="45%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value} Users`]} />
              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: "13px", color: "#475569" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PieChartGraph;
