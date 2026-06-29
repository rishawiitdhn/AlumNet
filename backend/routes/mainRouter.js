const express = require("express");
const router = express.Router({mergeParams: true});
const authRoutes = require("./authRoutes");
const studentRoutes = require("./studentRoutes");
const aluminiRoutes = require("./alumniRoutes");
const chatRoutes = require("./chatRoutes");
const adminRoutes = require("./adminRoutes");

router.use("/", authRoutes);
router.use("/", studentRoutes);
router.use("/", aluminiRoutes);
router.use("/", chatRoutes);
router.use("/", adminRoutes);

// router.get("/", (req, res) => {
//     res.send("HEllo");
// })

module.exports = router;