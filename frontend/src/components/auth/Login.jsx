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
import { useAuth } from "../../AuthContext";
import Loader from "../Loader";
const BASE_URL = import.meta.env.VITE_API_URL;

const Login = () => {
    const { currUser, setCurrUser, currRole, setCurrRole } = useAuth();
  const Navigate = useNavigate();
  const [role, setRole] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      const result = await axios.post(`${BASE_URL}/login`, {
        name: data.name,
        email: data.email,
        password: data.password,
        role,
        adminCode: data.adminCode,
      });

      localStorage.setItem("token", result.data.token);
      localStorage.setItem("userId", result.data.userId);
      localStorage.setItem("role", result.data.role);
      setCurrUser(result.data.userId);
      setCurrRole(result.data.role);

      setTimeout(() => {
        setIsLoading(false);
        toast.success("Welcome back to AlumNet!!");
        Navigate("/");
      }, 2000);
      
    } catch (err) {
      console.error("Error registering user: ", err);
      if (err.response && err.response.data) {
        toast.error(err.response.data.message);
      }
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    console.log(e.target.value);
    setRole(e.target.value);
  };
  return (
    <>
      <div className="container flex flex-col bg-gray-100 min-w-full">
        <Navbar />
        <div className=" flex justify-center items-center mt-10 mb-10">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white p-8 rounded-2xl shadow-lg w-9/10 md:w-3/4 lg:w-2/4"
          >
            <h2 className="text-3xl font-bold text-center mb-6">Login</h2>

            {/* Email */}
            <div className="mb-4">
              <label className="block mb-2 font-medium " htmlFor="email">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                id="email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                {...register("email", {
                  required: "* Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email",
                  },
                })}
              />

              {errors.email && (
                <p className="text-red-500 text-sm mt-1 font-semibold">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="mb-6">
              <label className="block mb-2 font-medium" htmlFor="password">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter password"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                {...register("password", {
                  required: "* Password is required",
                  minLength: {
                    value: 6,
                    message: "* Minimum 6 characters required",
                  },
                })}
              />

              {errors.password && (
                <p className="text-red-500 text-sm mt-1 font-semibold">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Role */}
            <FormControl fullWidth className="mb-4">
              <InputLabel id="role-label">Role</InputLabel>

              <Select
                labelId="role-label"
                id="role-select"
                value={role}
                label="Role"
                onChange={handleChange}
              >
                <MenuItem value={"student"}>Student</MenuItem>
                <MenuItem value={"alumni"}>Alumni</MenuItem>
                <MenuItem value={"admin"}>Admin</MenuItem>
              </Select>
            </FormControl>

            {/* Admin Code */}
            {role === "admin" && (
              <div className="mb-4 mt-4">
                <label className="block mb-2 font-medium" htmlFor="adminCode">
                  Admin Code
                </label>

                <input
                  type="text"
                  placeholder="Enter your admin code"
                  id="adminCode"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  {...register("adminCode", {
                    required: "* This is a required field.",
                  })}
                />

                {errors.adminCode && (
                  <p className="text-red-500 text-sm font-semibold mt-1">
                    {errors.adminCode.message}
                  </p>
                )}
              </div>
            )}
            <button
              disabled={isSubmitting || isLoading}
              type="submit"
              className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition mt-4 flex justify-center ${isSubmitting || isLoading ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
            >
              {isLoading ? <Loader/> : <p>Login</p>}
            </button>
          </form>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Login;
