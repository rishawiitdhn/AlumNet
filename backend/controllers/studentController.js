const mongoose = require("mongoose");
const User = require("../models/userModel.js");
const MentorshipRequest = require("../models/mentorshipReqModel.js");

module.exports.getAllAluminis = async (req, res) => {
    try{
        const result = await User.find({role: "alumni"});
        res.json(result);
    }catch(err){
        res.status(500).json({message: "Server Error"});
        console.log("Error during fetching all alumnis data: ", err);
    }
}

module.exports.sendMentorshipRequest = async (req, res) => {
    try{
        const {studentId, alumniId, message} = req.body;
        
        const newRequest = new MentorshipRequest({
            student: studentId,
            alumni: alumniId,
            message,
        })
        console.log(newRequest);
        const result = await newRequest.save();
        res.send(result);
        
    }catch(err){
        res.status(500).json({message: "Server Error"});
        console.log("Error during sending mentorship request: ", err);
    }
}

module.exports.getMentorshipsRequest = async (req, res) => {
    try{
        const {studentId, alumniId} = req.params;
        const isRequested = await MentorshipRequest.find({student: studentId, alumni: alumniId});
        console.log(isRequested)
        res.send(isRequested);
    }catch(err){
        res.status(500).json({message: "Server Error"});
        console.log("Error during fetching mentorship request: ", err);
    }
}