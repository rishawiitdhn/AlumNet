const express = require("express");
const router = express.Router({mergeParams: true});
const {getAllAluminis, sendMentorshipRequest, getMentorshipsRequest} = require("../controllers/studentController");

router.get("/student/alumnis", getAllAluminis);
router.post("/student/mentorship/request", sendMentorshipRequest);
router.get("/student/mentorship/request/:studentId/:alumniId", getMentorshipsRequest);
module.exports = router;