import React, { useEffect, useState } from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import {
  Search,
  School,
  Business,
  Code,
  Work,
  LocationOn,
  Refresh,
  ChevronLeft,
  ChevronRight,
  People,
  Domain,
  Public,
  TrendingUp,
  ArrowForward,
} from "@mui/icons-material";
import MilitaryTechIcon from "@mui/icons-material/MilitaryTech";
import PersonIcon from '@mui/icons-material/Person';
import ApartmentIcon from '@mui/icons-material/Apartment';
import axios from "axios";
import { toast } from "react-toastify";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import InputAdornment from "@mui/material/InputAdornment";
import OutlinedInput from "@mui/material/OutlinedInput";
import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { MdEmojiEvents } from "react-icons/md";
import { FaChalkboardTeacher } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const BASE_URL = import.meta.env.VITE_API_URL;


const AlumniDirectory = () => {
  const navigate = useNavigate();
  const [alumnis, setAlumnis] = useState([]);
  const [seeMore, setSeeMore] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [searchVal, setSearchVal] = useState("");
  const [batch, setBatch] = useState(null);
  const [company, setCompany] = useState("");
  const [skills, setSkills] = useState("");
  const [position, setPosition] = useState("");
  const [companyList, setCompanyList] = useState([]);


  const currentYear = dayjs();
  const role = localStorage.getItem("role");

  useEffect(() => {
    const getAllAlumnis = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/student/alumnis`);
      
        const alumniArray = res.data;
        
        const filteredAlumni = alumniArray.filter((alumni) => alumni.isApproved === true);
        setAlumnis(filteredAlumni);

        const uniqueCompanyList = [...new Set(res.data.map((a) => a.company))];
        setCompanyList(uniqueCompanyList);
      } catch (err) {
        console.log("Error during fetching all alumnis: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getAllAlumnis();
  }, []);

  const handleChangeSearchBox = (e) => {
    setSearchVal(e.target.value);
  };

  useEffect(() => {
    let filtered = [...alumnis];

    if (searchVal.trim() !== "") {
      filtered = filtered.filter(
        (alumni) =>
          alumni.name.toLowerCase().includes(searchVal.toLowerCase()) ||
          alumni.company.toLowerCase().includes(searchVal.toLowerCase()) ||
          alumni.position.toLowerCase().includes(searchVal.toLowerCase()),
      );
    }

    if (batch) {
      filtered = filtered.filter((alumni) => alumni.batch === batch.year());
    }

    if (company) {
      filtered = filtered.filter((alumni) => alumni.company === company);
    }

    if (position) {
      filtered = filtered.filter((alumni) => alumni.position === position);
    }

    setSearchResults(filtered);
  }, [searchVal, alumnis, batch, company, position]);

  const handleChangeBatch = (val) => {
    setBatch(val);
  };

  const handleChangeCompany = (event) => {
    setCompany(event.target.value);
  };

  const handleChangePosition = (event) => {
    setPosition(event.target.value);
  };

  const clearFilters = () => {
    setBatch(null);
    setCompany("");
    setPosition("");
  };

  //view profile function
  const viewProfile = (alumniId) => {
    const userId = localStorage.getItem("userId");
    console.log(userId);
    if(!userId){
      toast.error("You are not logged in!!");
      navigate("/login");
    }
    else{
      navigate(`/alumni/profile/${alumniId}`);
    }
  }
  return (
    <>
      <div className="container flex flex-col bg-gray-100">
        <div className="bg-slate-50 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* ================= HEADER ================= */}
            <div className="relative bg-linear-to-r from-blue-50 to-indigo-100 rounded-2xl p-8 mb-8 overflow-hidden shadow-sm border border-slate-100">
              <div className="relative z-10 max-w-2xl">
                <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                  Alumni Directory
                </h1>
                <p className="mt-2 text-lg text-slate-600">
                  Discover and connect with hundred of alumnis.
                </p>
              </div>

              <div className="absolute right-0 bottom-0 top-0 opacity-10 hidden md:flex items-center justify-end pr-12 pointer-events-none">
                <div className="w-96 h-96 rounded-full bg-blue-400 blur-3xl"></div>
              </div>
            </div>

            {/* ================= FILTERS & CONTROLS ================= */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 mb-8">
              <div className="flex flex-col gap-4">
                {/* Search Input */}
                <div className="relative w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchVal}
                    placeholder="Search alumni by name, company, position..."
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50/50"
                    onChange={handleChangeSearchBox}
                  />
                </div>

                {/* Dropdowns row */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    {/* Batch Filter */}
                    <div className="batch">
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          label="Batch"
                          value={batch}
                          maxDate={currentYear}
                          openTo="year"
                          views={["year"]}
                          yearsOrder="desc"
                          sx={{ minWidth: 250 }}
                          slotProps={{
                            textField: {
                              size: "small",
                              sx: { width: 140 },
                            },
                          }}
                          slots={{
                            openPickerIcon: School,
                          }}
                          onChange={handleChangeBatch}
                        />
                      </LocalizationProvider>
                    </div>

                    {/* Company filter */}
                    <div className="company">
                      <FormControl sx={{ m: 1, minWidth: 145 }} size="small">
                        <InputLabel id="demo-select-small-label">
                          Company
                        </InputLabel>
                        <Select
                          labelId="demo-select-small-label"
                          id="demo-select-small"
                          value={company}
                          label="Company"
                          onChange={handleChangeCompany}
                        >
                          <MenuItem value="">
                            <em>None</em>
                          </MenuItem>
                          {[...new Set(alumnis.map((a) => a.company))]
                            .sort((a, b) => a.localeCompare(b))
                            .map((company) => {
                              return (
                                <MenuItem key={company} value={company}>
                                  {company}
                                </MenuItem>
                              );
                            })}
                        </Select>
                      </FormControl>
                    </div>

                    {/* position filter */}
                    <div className="position">
                      <FormControl sx={{ m: 1, minWidth: 135 }} size="small">
                        <InputLabel id="demo-select-small-label">
                          Position
                        </InputLabel>
                        <Select
                          labelId="demo-select-small-label"
                          id="demo-select-small"
                          value={position}
                          label="Position"
                          onChange={handleChangePosition}
                        >
                          <MenuItem value="">
                            <em>None</em>
                          </MenuItem>
                          {[...new Set(alumnis.map((a) => a.position))]
                            .sort((a, b) => a.localeCompare(b))
                            .map((position) => {
                              return (
                                <MenuItem key={position} value={position}>
                                  {position}
                                </MenuItem>
                              );
                            })}
                        </Select>
                      </FormControl>
                    </div>
                  </div>

                  <button
                    className="flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 transition hover:bg-blue-50 p-1 rounded-md cursor-pointer"
                    onClick={clearFilters}
                  >
                    <Refresh fontSize="small" />
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>

            {/* ================= MAIN CONTENT LAYOUT ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {searchResults.length === 0 ? (
                    <p className="font-bold text-xl">No results found...</p>
                  ) : (
                    searchResults.map(
                      (alumni, idx) =>
                        (seeMore || idx <= 8) && (
                          <div
                            key={alumni._id}
                            className="bg-white rounded-xl border border-slate-100 p-5 flex flex-col items-center text-center shadow-sm hover:shadow-md transition duration-200 relative group"
                          >
                            {/* Profile Image Frame with Active indicator */}
                            <div className="relative mb-4">
                              <img
                                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                alt={alumni.name}
                                className="w-20 h-20 rounded-full object-cover border-2 border-slate-100 shadow-sm"
                              />
                              <span className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                            </div>

                            {/* Alumni Meta */}
                            <h3 className="font-bold text-slate-800 text-base mb-0.5">
                              {alumni.name}
                            </h3>
                            <p className="text-xs text-slate-400 mb-4">
                              Batch of {alumni.batch}
                            </p>

                            {/* position and company */}
                            <p className="text-blue-600 text-sm font-semibold opacity-80 mb-5">
                              {alumni.position} @ {alumni.company}
                            </p>

                            {/* Skills tags container */}
                            <div className="flex flex-wrap justify-center gap-1.5 mb-5 min-h-14 items-start">
                              {alumni.skills.map((skill, index) => (
                                <span
                                  key={index}
                                  className="bg-slate-50 border border-slate-100 text-slate-600 text-[11px] px-2.5 py-0.5 rounded-md font-medium"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>

                            {/* View Profile Button */}
                            <button className="w-full mt-auto py-2 border border-blue-200 text-blue-600 rounded-lg text-xs font-semibold hover:bg-blue-50 transition duration-150 cursor-pointer" onClick={() => viewProfile(alumni._id)}>
                              View Profile
                            </button>
                          </div>
                        ),
                    )
                  )}
                </div>
                {searchResults.length > 0 && (
                  <p
                    className="mt-1 text-blue-600 cursor-pointer active:underline"
                    onClick={() => setSeeMore(!seeMore)}
                  >
                    {seeMore ? "see less..." : "see more..."}
                  </p>
                )}
              </div>

              {/* SIDEBAR WIDGETS (Right side - 1 column width) */}
              <div className="space-y-6">
                {/* Quick Stats Box */}
                <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="text-blue-600" fontSize="small" />
                    <h3 className="font-bold text-slate-800 text-sm tracking-wide uppercase">
                      Quick Stats
                    </h3>
                  </div>
                  <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="bg-blue-100 rounded-2xl p-0.5"><PersonIcon className="text-blue-500"/></span>
                        <div className="flex w-full justify-between pr-5">
                          <span className="font-semibold text-base text-slate-800">Total Alumni</span>
                          <span className="font-semibold text-base text-slate-800">{alumnis.length}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="bg-purple-100 rounded-2xl p-0.5"><ApartmentIcon className="text-purple-500"/></span>
                        <div className="flex w-full justify-between pr-5">
                          <span className="font-semibold text-base text-slate-800">Companies</span>
                          <span className="font-semibold text-base text-slate-800">{companyList.length}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span className=" rounded-2xl p-0.5 bg-orange-100"><MdEmojiEvents className="text-orange-500 text-2xl"/></span>
                        <div className="flex w-full justify-between pr-5">
                          <span className="font-semibold text-base text-slate-800">Events</span>
                          <span className="font-semibold text-base text-slate-800">10+</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className=" rounded-2xl p-0.5 bg-green-100"><FaChalkboardTeacher className="text-green-500 text-2xl"/></span>
                        <div className="flex w-full justify-between pr-5">
                          <span className="font-semibold text-base text-slate-800">Mentorships</span>
                          <span className="font-semibold text-base text-slate-800">10+</span>
                        </div>
                      </div>
                  </div>
                </div>

                {/* Mentorship / Connect CTA Card */}
                {role === "student" && <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
                  <h3 className="font-bold text-slate-800 text-sm tracking-wide uppercase mb-2 flex items-center gap-2">
                    👥 Looking to connect?
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    Join mentorship programs and expand your professional
                    network.
                  </p>
                  <button className="w-full py-2.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 shadow-md shadow-blue-100 transition duration-150">
                    Explore Mentorship
                  </button>
                </div>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AlumniDirectory;
