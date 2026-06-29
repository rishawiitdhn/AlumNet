const express = require("express");
const { rejectMentorship, acceptMentorship, getAlumniProfile, getAllRequests } = require("../controllers/alumniController");
const router = express.Router({mergeParams: true});

router.patch("/alumni/mentorship/accept/:mentorshipReqId", acceptMentorship);
router.patch("/alumni/mentorship/reject/:mentorshipReqId", rejectMentorship);
router.get("/alumni/mentorshipReq/:alumniId", getAllRequests);
router.get("/alumni/:alumniId", getAlumniProfile);

module.exports = router;