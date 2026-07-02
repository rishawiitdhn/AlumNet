import React, { useEffect, useState } from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
const BASE_URL = import.meta.env.VITE_API_URL;

const AlumniProfile = () => {
  const { alumniId } = useParams();
  const [alumni, setAlumni] = useState({});
  const [isRequested, setIsRequested] = useState(false);
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false); // this state for admin viewing alumni profile and work for doing idleness of button during approving

  const studentId = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  //send message(dialog)
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const formJson = Object.fromEntries(formData.entries());
      const message = formJson.message;

      console.log("submitted");
      const res = await axios.post(`${BASE_URL}/student/mentorship/request`, {
        studentId,
        alumniId,
        message,
      });
      setIsRequested(true);
      setStatus(res.data.status);
      toast.success("Message sent");
      handleClose();
    } catch (err) {
      console.log("Error during sending mentor request: ", err);
      if (err.response && err.response.data) {
        toast.error(err.response.data.message);
      }
    }
  };

  const handleApprove = async (id) => {
    try {
      setIsSubmitting(true);
      const res = await axios.patch(`${BASE_URL}/admin/approve/${id}`);
      setIsSubmitting(false);
    } catch (err) {
      console.log("Error during approving user: ", err);
      if (err.response && err.response.data) {
        toast.error(err.response.data.message);
      }
    }
  };
  //   Access alumni profile
  useEffect(() => {
    const getAlumni = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/alumni/${alumniId}`);
        setAlumni(res.data);
      } catch (err) {
        console.log("Error during fetching alumni profile: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getAlumni();

    const getMentorshipRequests = async () => {
      try {
        const res = await axios.get(
          `${BASE_URL}/student/mentorship/request/${studentId}/${alumniId}`,
        );
        if (res.data.length > 0) {
          setIsRequested(true);
          setStatus(res.data[0].status);
        }
      } catch (err) {
        console.log("Error during fetching mentorship req: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getMentorshipRequests();
  }, [handleApprove]);

  return (
    <>
      <div className="flex flex-col bg-gray-100">
        {/* Main layout */}
        <div className="relative overflow-hidden min-h-125 lg:min-h-112.5">
          {/* Background Image */}
          <img
            src="https://people.iitism.ac.in/~mvegm/images/iitism_cover.jpg"
            alt="cover"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-linear-to-r from-[#03204d]/95 via-[#03204d]/85 to-[#03204d]/60" />

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-0 min-h-125 lg:min-h-112.5 flex items-center">
            <div className="flex flex-col md:flex-row items-center md:items-center gap-8 lg:gap-12 w-full">
              {/* Profile Image */}
              <div className="shrink-0">
                <img
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt="profile"
                  className="
            w-40 h-40
            sm:w-48 sm:h-48
            lg:w-56 lg:h-56
            rounded-full
            border-4 border-amber-300
            object-cover
          "
                />
              </div>

              {/* Details */}
              <div className="text-white text-center md:text-left flex-1">
                <p className="text-amber-300 text-sm mb-2">Alumni</p>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
                  {alumni.name}
                </h1>

                <p className="text-amber-100 text-sm sm:text-base mb-6">
                  {alumni.bio}
                </p>

                <div className="space-y-3 text-sm sm:text-base text-slate-200">
                  <p>
                    🎓 {alumni.department}, {alumni.batch}
                  </p>
                  {/* <p>📍 Bengaluru, India</p> */}
                  <p className="flex justify-center md:justify-start">
                    💼 {alumni.position} @{" "}
                    <span className="font-bold ml-1.5">
                      {alumni.company}
                    </span>{" "}
                  </p>
                  <p>✉️ {alumni.email}</p>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                  {isRequested && (
                    <div className="flex gap-4 justify-center">
                      <button className="px-6 py-2 border border-white rounded-lg hover:bg-white/10 transition">
                        Status
                      </button>

                      <button
                        className={`px-6 py-2 border border-white rounded-lg font-bold ${status === "pending" && "bg-yellow-500 hover:bg-yellow-600 transition duration-300"} ${status === "accepted" && "bg-green-500 transition duration-300"} ${status === "rejected" && "bg-red-500 transition duration-300"}`}
                      >
                        {status}
                      </button>
                    </div>
                  )}
                  {!isRequested && role === "student" && (
                    <div className="group relative w-full sm:w-fit">
                      <button
                        className="px-6 py-2 bg-amber-300 text-slate-900 rounded-lg font-medium hover:bg-amber-200 transition w-full"
                        onClick={handleClickOpen}
                      >
                        Request
                      </button>

                      <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 bg-black/80 text-white text-sm px-3 py-2 rounded-lg pointer-events-none">
                        Send Mentorship Request
                      </div>

                      <Dialog
                        open={open}
                        onClose={handleClose}
                        maxWidth="sm"
                        fullWidth
                        paperprops={{
                          sx: {
                            background:
                              "linear-gradient(135deg, #03204d 0%, #0b2f6b 100%)",
                            color: "white",
                            borderRadius: "16px",
                            border: "1px solid rgba(251, 191, 36, 0.3)",
                            boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
                          },
                        }}
                      >
                        <DialogTitle sx={{ color: "#fbbf24", fontWeight: 700 }}>
                          Mentorship Request
                          <div className="mt-2 h-1 w-fit rounded-full bg-amber-400" />
                        </DialogTitle>

                        <DialogContent>
                          <DialogContentText
                            sx={{
                              color: "#273338",
                              mb: 2,
                            }}
                          >
                            Send your query so that the mentor can connect with
                            you.
                          </DialogContentText>

                          <form onSubmit={handleSubmit} id="subscription-form">
                            <TextField
                              autoFocus
                              required
                              multiline
                              rows={4}
                              margin="dense"
                              id="message"
                              name="message"
                              label="Message"
                              fullWidth
                              variant="outlined"
                              inputlabelprops={{
                                sx: {
                                  color: "rgba(255,255,255,0.7)",
                                },
                              }}
                              inputprops={{
                                sx: {
                                  color: "white",
                                  "& .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "rgba(255,255,255,0.3)",
                                  },
                                  "&:hover .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "#fbbf24",
                                  },
                                  "&.Mui-focused .MuiOutlinedInput-notchedOutline":
                                    {
                                      borderColor: "#fbbf24",
                                    },
                                },
                              }}
                            />
                          </form>
                        </DialogContent>

                        <DialogActions sx={{ px: 3, pb: 3 }}>
                          <Button
                            onClick={handleClose}
                            sx={{
                              color: "#03204d",
                              borderRadius: "8px",
                              backgroundColor: "#FF6A1C",
                              fontWeight: 600,
                            }}
                          >
                            Cancel
                          </Button>

                          <Button
                            type="submit"
                            form="subscription-form"
                            sx={{
                              backgroundColor: "#fbbf24",
                              color: "#03204d",
                              fontWeight: 600,
                              px: 3,
                              borderRadius: "8px",
                              "&:hover": {
                                backgroundColor: "#fcd34d",
                              },
                            }}
                          >
                            Send Request
                          </Button>
                        </DialogActions>
                      </Dialog>
                    </div>
                  )}
                  {role === "admin" && (
                    <button
                      disabled={isSubmitting}
                      className={`px-6 py-2 text-slate-900 rounded-lg font-medium transition ${alumni && alumni.isApproved === true ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"} ${isSubmitting ? "opacity-70 cursor-not-allowed" : "cursor-pointer"}`}
                      onClick={()=>handleApprove(alumni._id)}
                    >
                      {alumni && alumni.isApproved === true ? (
                        <p>Approved</p>
                      ) : (
                        <p>Approve</p>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AlumniProfile;
