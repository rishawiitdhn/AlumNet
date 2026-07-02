const mongoose = require("mongoose");
const User = require("../models/userModel.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
dotenv.config();

const admin_code = process.env.ADMIN_CODE;
module.exports.register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      batch,
      department,
      company,
      position,
      skills,
      linkedin,
      bio,
      adminCode,
    } = req.body;

    if (!role) {
      return res.status(404).json({ message: "Kindly provide your role!!" });
    }
    if (role === "admin") {
      if (adminCode !== admin_code) {
        return res.status(401).json({ message: "You are not Authorised!" });
      }
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already registered" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role,
      batch,
      department,
      company,
      position,
      skills,
      linkedin,
      bio,
    });

    const result = await newUser.save();
    console.log(result);

    const token = jwt.sign({ id: result._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "7d",
    });
    res.json({ token, userId: result._id, role });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Server Error. Refresh or try again later!!" });
    console.log("Error registering user", err);
  }
};

module.exports.login = async (req, res) => {
  try {
    const {email, password, role, adminCode } = req.body;

    if (!role) {
      return res.status(404).json({ message: "Kindly provide your role!!" });
    }
    if (role === "admin") {
      if (adminCode !== admin_code) {
        return res.status(401).json({ message: "You are not Authorised!" });
      }
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    const isMatched = await bcrypt.compare(password, user.password);
    if (!isMatched)
      return res.status(400).json({ message: "Invalid Credentials" });

    const token = jwt.sign({ id: user._id}, process.env.JWT_SECRET_KEY, {
      expiresIn: "7d",
    });
    res.json({ token, userId: user._id, role });
    
  } catch (err) {
    res.status(500).json({ message: "server error" });
    console.log("Error Logging user", err);
  }
};

module.exports.updateProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found!!" });
    }
    const {profilePic, company, position, skills, linkedin, bio} = req.body;
    const result = await User.updateOne({_id: userId}, {$set: {profilePic, company, position, skills, linkedin, bio}});
    res.json({message: "User Updated Successfully!!"});
    console.log(result);
  } catch (err) {
    res.status(500).json({ message: "server error" });
    console.log("Error Updating user profile", err);
  }
};

module.exports.getuserProfile = async (req, res) => {
  const { userId} = req.params;
  try {
    const result = await User.findById(userId);
    if (!result) {
      return res.status(404).json({ message: "user not found" });
    }
    res.json(result);
  } catch (err) {
    res.status(500).json({message: "server error"});
    console.log("Error fetching user profile", err);
  }
};

module.exports.deleteUserProfile = async (req, res) => {
  const { userId} = req.params;
  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    await User.findByIdAndDelete(userId);
    res.json(user);
  } catch (err) {
    res.status(500).json({message: "server error"});
    console.log("Error deleting user profile", err);
  }
};

module.exports.getAllUsers = async (req, res) => {
  try{
    const users = await User.find({});
    res.json(users);
  }catch(err){
    res.status(500).json({message: "server error"});
    console.log("Error fetching all users", err);
  }
}
