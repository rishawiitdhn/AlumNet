import React from "react";
import { useForm } from "react-hook-form";
import TextField from "@mui/material/TextField";
import Navbar from "../Navbar";
import Footer from "../Footer";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import { FiPlusCircle } from "react-icons/fi";
import Button from "@mui/material/Button";
const BASE_URL = import.meta.env.VITE_API_URL;

const UpdateProfile = () => {
  const Navigate = useNavigate();
  const [skills, setSkills] = useState([]);
  const [skillVal, setSkillVal] = useState("");
  const [isLoading, setIsLoading] = useState(false);    

  const role = localStorage.getItem("role");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const handleChange = (e) => {
    console.log(e.target.value);
    setRole(e.target.value);
  };

  const handleChangeSkill = (e) => {
    e.preventDefault();
    setSkillVal(e.target.value);
  };

  const addSkill = () => {
    if (skillVal.length > 0) {
      setSkills((prev) => [...prev, skillVal]);
      setSkillVal("");
    }
  };

  const deleteSkill = (skill) => {
    const arr = skills.filter((s) => s != skill);
    setSkills(arr);
  };
  const onSubmit = async (data) => {
    try {
    } catch (err) {
      console.error("Error registering user: ", err);
      if (err.response && err.response.data) {
        toast.error(err.response.data.message);
      }
    }
  };

  return (
    <div className="flex flex-col bg-gray-100 min-h-screen min-w-screen">
      <Navbar />
      <div className=" flex justify-center items-center mt-10 mb-10">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-8 rounded-2xl shadow-lg w-9/10 md:w-3/4 lg:w-2/4"
        >
          <h2 className="text-3xl font-bold text-center mb-6">Register Form</h2>

          {/* Name */}
          <div className="mb-4">
            <label className="block mb-2 font-medium" htmlFor="name">
              Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              id="name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              {...register("name", {
                required: { value: true, message: "* Name is required" },
              })}
            />

            {errors.name && (
              <p className="text-red-500 text-sm font-semibold mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Bio */}
          {role !== "admin" && (
            <div className="mb-4">
              <label className="block mb-2 font-medium" htmlFor="bio">
                Bio
              </label>

              <input
                type="text"
                placeholder="Enter your Bio"
                id="bio"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                {...register("bio")}
              />

              {errors.bio && (
                <p className="text-red-500 text-sm font-semibold mt-1">
                  {errors.bio.message}
                </p>
              )}
            </div>
          )}

          {/* Company */}
          {role === "alumni" && (
            <div className="mb-4 mt-4">
              <label className="block mb-2 font-medium" htmlFor="company">
                Company Name
              </label>

              <input
                type="text"
                placeholder="Enter your Company name"
                id="company"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                {...register("company", {
                  required: "* This is a required field.",
                })}
              />

              {errors.company && (
                <p className="text-red-500 text-sm font-semibold mt-1">
                  {errors.company.message}
                </p>
              )}
            </div>
          )}

          {/* position */}
          {role === "alumni" && (
            <div className="mb-4 mt-4">
              <label className="block mb-2 font-medium" htmlFor="position">
                Position
              </label>

              <input
                type="text"
                placeholder="Enter your position in company"
                id="position"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                {...register("position", {
                  required: "* This is a required field.",
                })}
              />

              {errors.position && (
                <p className="text-red-500 text-sm font-semibold mt-1">
                  {errors.position.message}
                </p>
              )}
            </div>
          )}

          {/* Linkedin */}
          {role === "alumni" && (
            <div className="mb-4 mt-4">
              <label className="block mb-2 font-medium" htmlFor="linkedin">
                Linkedin
              </label>

              <input
                type="text"
                placeholder="Enter your Linkedin URL"
                id="linkedin"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                {...register("linkedin", {
                  required: "* This is a required field.",
                })}
              />

              {errors.linkedin && (
                <p className="text-red-500 text-sm font-semibold mt-1">
                  {errors.linkedin.message}
                </p>
              )}
            </div>
          )}

          {/* Department */}
          {role !== "admin" && (
            <div className="mb-4 mt-4">
              <label className="block mb-2 font-medium" htmlFor="department">
                Department Name
              </label>

              <input
                type="text"
                placeholder="Enter your Department name"
                id="department"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                {...register("department", {
                  required: "* This is a required field.",
                })}
              />

              {errors.department && (
                <p className="text-red-500 text-sm font-semibold mt-1">
                  {errors.department.message}
                </p>
              )}
            </div>
          )}

          {role === "alumni" && (
            <div>
              <label htmlFor="" className="block mb-2 font-medium">
                Skills
              </label>
              <div className="chips flex flex-wrap gap-3">
                {skills.map((skill, idx) => {
                  return (
                    <span
                      key={idx}
                      className="flex gap-2 bg-gray-300 w-fit px-2 py-1 items-center justify-center rounded-2xl"
                    >
                      <p className="font-medium text-sm text-gray-700">
                        {skill}
                      </p>
                      <p
                        className="rounded-2xl bg-white hover:bg-gray-50 cursor-pointer flex justify-center items-center transition-all"
                        onClick={() => deleteSkill(skill)}
                      >
                        <CloseIcon fontSize="2" />
                      </p>
                    </span>
                  );
                })}
              </div>

              <div className="inputs mt-4 flex items-center gap-2">
                <TextField
                  id="outlined-basic"
                  variant="outlined"
                  size="small"
                  fullWidth
                  value={skillVal}
                  onChange={handleChangeSkill}
                />
                <Button variant="contained" onClick={addSkill}>
                  Add
                </Button>
              </div>
            </div>
          )}
          <button
            disabled={isSubmitting || isLoading}
            type="submit"
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition mt-4 ${isSubmitting || isLoading ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
          >
            {isLoading ? <Loader /> : <p>Login</p>}
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default UpdateProfile;
