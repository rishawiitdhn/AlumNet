const mongoose = require("mongoose");
const User = require("../models/userModel");
const Event = require("../models/eventModel");

module.exports.getAllStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "student" });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "server error" });
    console.log("Error fetching all students: ", err);
  }
};

module.exports.createEvent = async (req, res) => {
  try {
    const { title, description, venue, date, userId, mode } = req.body;
    const newEvent = new Event({
      title,
      description,
      venue,
      date,
      createdBy: userId,
      mode
    });
    const result = await newEvent.save();
    res.send(result);
  } catch (err) {
    res.status(500).json({ message: "server error" });
    console.log("Error during creating event: ", err);
  }
};

module.exports.getAllEvents = async (req, res) => {
  try{
    const now = new Date();
    const result = await Event.deleteMany({date: {$lt: now}});
    const events = await Event.find({});
    res.send(events);
  }catch(err){
    res.status(500).json({ message: "server error" });
    console.log("Error during fetching all events: ", err);
  }
}
module.exports.updateEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { title, description, venue, date, userId } = req.body;
    const event = await Event.findById(eventId);
    if (!event) {
      return res
        .status(404)
        .json({ message: "Event you are looking for not found." });
    }
    const updateEvent = await Event.updateOne(
      { _id: eventId },
      { $set: { title, description, venue, date, createdBy: userId } },
    );
    await updateEvent.save();
    res.json(updateEvent);
  } catch (err) {
    res.status(500).json({ message: "server error" });
    console.log("Error during updating event: ", err);
  }
};

module.exports.deleteEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const event = await Event.findById(eventId);
    if (!event) {
      return res
        .status(404)
        .json({ message: "Event you are looking for not found." });
    }

    const delete_event = await Event.deleteOne({_id: eventId});
    res.json(delete_event);
  } catch (err) {
    res.status(500).json({ message: "server error" });
    console.log("Error during deleting event: ", err);
  }
};

module.exports.approveAlumni = async (req, res) => {
    try{
        const {alumniId} = req.params;
        const alumni = await User.findById(alumniId);
        if(!alumni){
            return res
        .status(404)
        .json({ message: "Alumni not found." });
        }
        alumni.isApproved = !(alumni.isApproved);
        const result = await alumni.save();
        res.json(result);
    }catch(err){
        res.status(500).json({ message: "server error" });
        console.log("Error during approviing alumni: ", err);
    }
}