import React from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useState, useEffect } from "react";
const BASE_URL = import.meta.env.VITE_API_URL;

const MentorshipRequests = ({ isFull, isChanged, setIsChanged }) => {
  const userId = localStorage.getItem("userId");
  let date = new Date(Date.now());
  const curr_year = date.getFullYear();
  const obj = {
    1: "1st Year",
    2: "2nd Year",
    3: "3rd Year",
    4: "Final Year",
  };

  const [mentorshipRequests, setMentorshipRequests] = useState([{}]);
  const [clicked, setClicked] = useState(false);
  const [alumni, setAlumni] = useState({});
  const handleAccept = async (id) => {
    try {
      setClicked(!clicked);
      setIsChanged(!isChanged);
      const res = await axios.patch(
        `${BASE_URL}/alumni/mentorship/accept/${id}`,
      );
      console.log(res);
      toast.success(
        "You accepted the request. Kindly move to My Mentorships section to explore more...",
      );
    } catch (err) {
      console.log("Error during fetching alumni profile: ", err);
      if (err.response && err.response.data) {
        toast.error(err.response.data.message);
      }
    }
  };

    const handleReject = async (id) => {
    try {
      setClicked(!clicked);
      setIsChanged(!isChanged)
      const res = await axios.patch(
        `${BASE_URL}/alumni/mentorship/reject/${id}`,
      );
    } catch (err) {
      console.log("Error during fetching alumni profile: ", err);
      if (err.response && err.response.data) {
        toast.error(err.response.data.message);
      }
    }
  };

  useEffect(() => {
    const getMentorshipRequests = async () => {
      try {
        const result = await axios.get(
          `${BASE_URL}/alumni/mentorshipReq/${userId}`,
        );

        const requests = result.data;
        const filterMentorships = requests.filter((req)=> req.status === "pending");
        setMentorshipRequests(filterMentorships);
      } catch (err) {
        console.log("Error during fetching mentorship requests: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getMentorshipRequests();
  }, [clicked]);


  return (
    <>
      <div className="">
        {mentorshipRequests.length===0 && <div>
          <p className="bg-cyan-100 w-fit px-5 py-1 text-slate-700 rounded-xl text-sm font-semibold">No Mentor Request for now!</p>
        </div> }
        {mentorshipRequests.map(
          (req, idx) =>
            (isFull || idx < 4) && (
              <div
                key={idx}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-slate-500 border-2 rounded-2xl mt-2 p-2 py-2"
              >
                <div className="flex items-start gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1654110455429-cf322b40a906?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt={req.student?.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="md:flex md:gap-4  wrap-break-word">
                    <div>
                      <h4 className="font-semibold text-sm text-slate-900">
                        {req.student?.name}
                      </h4>
                      <p className="text-xs text-slate-400 font-medium">
                        B.Tech {req.student?.department},{" "}
                        {obj[req.student?.batch - curr_year]}
                      </p>
                    </div>
                    <p className="text-xs font-medium text-slate-500 mt-1.5 bg-slate-50 p-2 rounded-xl border border-slate-100/50">
                      "{req.message}"
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-2 md:self-start">
                  <span className="text-xs text-slate-400 mr-2 whitespace-nowrap">
                    {/* {req.time} */}
                  </span>
                  <button
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer"
                    onClick={() => handleAccept(req._id)}
                  >
                    Accept
                  </button>
                  <button className="border border-red-200 hover:bg-red-50 text-red-500 text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer" onClick={() => handleReject(req._id)}>
                    Reject
                  </button>
                </div>
              </div>
            ),
        )}
      </div>
    </>
  );
};

export default MentorshipRequests;
