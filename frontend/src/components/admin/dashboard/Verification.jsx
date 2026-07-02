import React from "react";
import { useState, useEffect } from "react";
import { MdMoreVert } from "react-icons/md";
import { Button, Select, MenuItem, Menu as MuiMenu } from "@mui/material";
import {
  FiUsers,
  FiUserCheck,
  FiAlertTriangle,
  FiBriefcase,
  FiCheckCircle,
  FiXCircle,
} from "react-icons/fi";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { toast } from "react-toastify";
import axios from "axios";
const BASE_URL = import.meta.env.VITE_API_URL;

const Verification = () => {
  const [pendingUsers, setPendingUsers] = useState([{}]);
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleApprove = async (id) => {
    try {
      const res = await axios.patch(`${BASE_URL}/admin/approve/${id}`);
      handleClose();
    } catch (err) {
      console.log("Error during approving user: ", err);
      if (err.response && err.response.data) {
        toast.error(err.response.data.message);
      }
    }
  };

  useEffect(() => {
    const getAllAlumnis = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/allUsers`);

        const usersArray = res.data;

        const filteredUsers = usersArray.filter(
          (user) => user.isApproved === false,
        );
        setPendingUsers(filteredUsers);
      } catch (err) {
        console.log("Error during fetching all Users: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getAllAlumnis();
  }, [handleApprove]);
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Alumni & Student Verification Queue
          </h2>
          <p className="text-xs text-slate-500">
            Review onboarding credentials before allowing system-wide access.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-semibold uppercase text-slate-400 tracking-wider">
              <th className="py-3 px-5">User Info</th>
              <th className="py-3 px-5">Account Type</th>
              <th className="py-3 px-5">Affiliation / Target</th>
              <th className="py-3 px-5">Batch Year</th>
              <th className="py-3 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {pendingUsers.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-8 text-slate-400 font-medium"
                >
                  All clear! No users waiting for verification.
                </td>
              </tr>
            ) : (
              pendingUsers.map((user) => (
                <tr key={user._id} className="hover:bg-slate-50/50 transition">
                  <td className="py-3.5 px-5">
                    <div className="font-semibold text-slate-900">
                      {user.name}
                    </div>
                    <div className="text-xs text-slate-400">{user.email}</div>
                  </td>
                  <td className="py-3.5 px-5">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        user.role === "Alumni"
                          ? "bg-purple-50 text-purple-700 border border-purple-100"
                          : "bg-blue-50 text-blue-700 border border-blue-100"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-slate-600 font-medium">
                    {user.company}
                  </td>
                  <td className="py-3.5 px-5 text-slate-500">{user.batch}</td>
                  <td className="py-3.5 px-5 text-right">
                    <div className="inline-flex gap-2">
                      <Button
                        variant="outlined"
                        color="success"
                        size="small"
                        startIcon={<FiCheckCircle className="w-4 h-4" />}
                        onClick={() => handleClickOpen()}
                        sx={{
                          textTransform: "none",
                          borderRadius: "6px",
                          fontSize: "12px",
                        }}
                      >
                        Approve
                      </Button>

                      {/* Dialog part */}
                      <Dialog
                        open={open}
                        onClose={handleClose}
                        aria-labelledby="approval-dialog-title"
                        aria-describedby="approval-dialog-description"
                      >
                        <DialogTitle id="approval-dialog-title">
                          Confirm Approval
                        </DialogTitle>

                        <DialogContent>
                          <DialogContentText id="approval-dialog-description">
                            Are you sure you want to approve this user? Once
                            approved, they will gain access to the platform. 
                            <span className="text-blue-400">This action can be reversed later
                            if necessary.</span>
                          </DialogContentText>
                        </DialogContent>

                        <DialogActions>
                          <Button onClick={handleClose} color="inherit">
                            Cancel
                          </Button>

                          <Button
                            onClick={()=>handleApprove(user._id)}
                            variant="contained"
                            color="success"
                          >
                            Approve
                          </Button>
                        </DialogActions>
                      </Dialog>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Verification;
