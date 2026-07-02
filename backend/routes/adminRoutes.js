const express = require("express");
const { getAllAluminis } = require("../controllers/studentController");
const {
  getAllStudents,
  createEvent,
  updateEvent,
  deleteEvent,
  approveAlumni,
  getAllEvents,
} = require("../controllers/adminController");
const router = express.Router({ mergeParams: true });

router.get("/admin/alumnis", getAllAluminis);
router.get("/admin/students", getAllStudents);
router.post("/admin/event", createEvent);
router.get("/admin/events", getAllEvents);
router.patch("/admin/update/:eventId", updateEvent);
router.delete("/admin/delete/:eventId", deleteEvent);
router.patch("/admin/approve/:alumniId", approveAlumni);
module.exports = router;
