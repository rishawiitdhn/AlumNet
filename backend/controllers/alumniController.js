const User = require("../models/userModel");
const MentorshipRequest = require("../models/mentorshipReqModel");
const Conversation = require("../models/conversationModel");
const mongoose = require("mongoose");

module.exports.acceptMentorship = async (req, res) => {
    try{
        const {mentorshipReqId} = req.params;
        const mentorReq = await MentorshipRequest.findById(mentorshipReqId);
        if(!mentorReq){
            return res.status(404).json({message: "No mentor request found!!"});
        }

        mentorReq.status = "accepted";
        await mentorReq.save();

        const newConv = new Conversation({
            participants:[
                mentorReq.student,
                mentorReq.alumni,
            ]
        })
        await newConv.save();

        res.json(newConv);
    }catch(err){
        res.status(500).json({ message: "server error" });
        console.log("Error accepting mentorship request: ", err);
    }
}

module.exports.rejectMentorship = async (req, res) => {
    try{
        const {mentorshipReqId} = req.params;
        const mentorReq = await MentorshipRequest.findById(mentorshipReqId);
        if(!mentorReq){
            return res.status(404).json({message: "No mentor request found!!"});
        }

        mentorReq.status = "rejected";
        await mentorReq.save();
        res.json(mentorReq);
    }catch(err){
        res.status(500).json({ message: "server error" });
        console.log("Error rejecting mentorship request: ", err);
    }
}

module.exports.getAlumniProfile = async (req, res) => {
    try{
        const {alumniId} = req.params;
        const alumni = await User.findById(alumniId);
        if(!alumni){
            return res.status(404).json("Alumni not found in database.");
        }

        res.json(alumni);
    }catch(err){
        res.status(500).json({ message: "server error" });
        console.log("Error fetching Aumni Profile: ", err);
    }
}

module.exports.getAllRequests = async (req, res) => {
    try{
        const {alumniId} = req.params;
        const requests = await MentorshipRequest.find({alumni: alumniId}).populate("student");
        res.send(requests);
    }catch(err){
        res.status(500).json({ message: "server error" });
        console.log("Error fetching All mentorship req: ", err);
    }
}

module.exports.getActiveMentorships = async (req, res) => {
    try{
        const activeMentorships = await MentorshipRequest.find({status: "accepted"});
        res.json(activeMentorships);
    }catch(err){
        res.status(500).json({ message: "server error" });
        console.log("Error fetching Active Mentorships: ", err);
    }
}

module.exports.getPendingRequests = async (req, res) => {
    try{
        const pendingRequests = await MentorshipRequest.find({status: "pending"});
        res.json(pendingRequests);
    }catch(err){
        res.status(500).json({ message: "server error" });
        console.log("Error fetching Active Mentorships: ", err);
    }
}