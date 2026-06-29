const express = require("express");
const router = express.Router({mergeParams: true});
const {register, login, updateProfile, getuserProfile, deleteUserProfile} = require("../controllers/authController.js");

// router.get("/hello", async (req, res)=>{
//     res.send("HEllo world!!");
// })
router.post("/register", register);
router.post("/login", login);
router.patch("/profile/update/:userId", updateProfile);
router.get("/profile/:userId", getuserProfile);
router.delete("/profile/:userId", deleteUserProfile);
module.exports = router;