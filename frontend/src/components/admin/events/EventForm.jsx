import React, { useState } from "react";
import Navbar from "../../Navbar";
import Footer from "../../Footer";
import { useForm } from "react-hook-form";
import Loader from "../../Loader";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import dayjs from "dayjs";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
const BASE_URL = import.meta.env.VITE_API_URL;

const EventForm = () => {
  const userId = localStorage.getItem("userId");
  const Navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const [dateTime, setDateTime] = useState(dayjs());
  const [mode, setMode] = useState("");

  const onSubmit = async (data) => {
    const now = dayjs();
    if (dateTime.isBefore(now)) {
      toast.info("Try upcoming dates!!");
      return;
    }
    if(mode===""){
        toast.error("Kindly provide the mode of Event!!");
        return;
    }
    const res = await axios.post(`${BASE_URL}/admin/event`, {
      title: data.name,
      description: data.description,
      venue: data.venue,
      date: dateTime.toDate(),
      userId,
      mode
    });

    Navigate("/admin/events");
    toast.success("Event Created");
  };

  const handleChange = (event) => {
    setMode(event.target.value);
  };
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className=" flex justify-center items-center mt-10 mb-10">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-8 rounded-2xl shadow-lg w-9/10 md:w-3/4 lg:w-2/4"
        >
          <h2 className="text-3xl font-bold text-center mb-6">Event Form</h2>

          {/* Name */}
          <div className="mb-4">
            <label className="block mb-2 font-medium " htmlFor="name">
              Name
            </label>

            <input
              type="text"
              placeholder="Enter Event Name"
              id="name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              {...register("name", {
                required: "* Name is required",
              })}
            />

            {errors.name && (
              <p className="text-red-500 text-sm mt-1 font-semibold">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="mb-4">
            <label className="block mb-2 font-medium " htmlFor="description">
              Description
            </label>

            <textarea
              type="text"
              rows={4}
              placeholder="Enter Event Description"
              id="description"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              {...register("description", {
                required: "* Description is required",
              })}
            ></textarea>

            {errors.description && (
              <p className="text-red-500 text-sm mt-1 font-semibold">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Mode */}
          <div className="flex flex-col">
            <label htmlFor="mode" className="block font-medium mb-2">Mode</label>
            <FormControl sx={{minWidth: 120 }} size="small" id="mode">
              <Select
                labelId="demo-select-small-label"
                id="demo-select-small"
                value={mode}
                onChange={handleChange}
              >
                <MenuItem value={"online"}>Online</MenuItem>
                <MenuItem value={"offline"}>Offline</MenuItem>
              </Select>
            </FormControl>
          </div>
          
          {/* Venue */}
          <div className="mb-4">
            <label className="block mt-2 mb-2 font-medium " htmlFor="venue">
              Venue
            </label>

            <input
              type="text"
              placeholder="Enter Event Venue"
              id="venue"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              {...register("venue", {
                required: "* Venue is required",
              })}
            />

            {errors.venue && (
              <p className="text-red-500 text-sm mt-1 font-semibold">
                {errors.venue.message}
              </p>
            )}
            <p className="text-sm font-medium text-slate-700">
              ( If Event will be online, provide the Event Link )
            </p>
          </div>

          {/* Date and Time Picker */}
          <div>
            <label className="block mt-1 font-medium " htmlFor="dateandtime">
              Venue Date and Time
            </label>
            <LocalizationProvider dateAdapter={AdapterDayjs} id="dateandtime">
              <DemoContainer components={["DateTimePicker"]}>
                <DateTimePicker
                  value={dateTime}
                  onChange={(newVal) => setDateTime(newVal)}
                />
              </DemoContainer>
            </LocalizationProvider>
          </div>

          <button
            disabled={isSubmitting}
            type="submit"
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition mt-4 flex justify-center ${isSubmitting ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
          >
            {isSubmitting ? <Loader /> : <p>Submit</p>}
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default EventForm;
