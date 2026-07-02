const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["student", "alumni", "admin"],
      required: true,
    },

    profilePic: {
      type: String,
      default: "",
    },

    batch: {
      type: Number,
    },

    department: {
      type: String,
    },

    company: {
      type: String,
    },

    position: {
      type: String,
    },

    skills: [
      {
        type: String,
      },
    ],

    linkedin: {
      type: String,
    },
    
    bio: {
      type: String,
    },

    isApproved: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
