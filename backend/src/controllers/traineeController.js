// src/controllers/traineeController.js
const Enrollment = require("../models/Enrollment");
const Assignment = require("../models/Assignment");
const Certificate = require("../models/Certificate");
const Notification = require("../models/Notification");
const User = require("../models/User");

// ----------------------
// GET ENROLLED COURSES
// ----------------------
exports.getEnrolledCourses = async (req, res) => {
  try {
    const courses = await Enrollment.find({ user: req.user._id }).populate("course");
    res.json({ courses });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ----------------------
// GET ASSIGNMENTS
// ----------------------
exports.getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find({ user: req.user._id }).populate("course");
    res.json({ assignments });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ----------------------
// UPLOAD ASSIGNMENT
// ----------------------
exports.uploadAssignment = async (req, res) => {
  try {
    const { courseId, title, description } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "File is required" });
    }

    const assignment = await Assignment.create({
      user: req.user._id,
      course: courseId,
      title,
      description,
      file: req.file.path,
      submittedAt: new Date(),
    });

    res.status(201).json({ message: "Assignment uploaded", assignment });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ----------------------
// GET CERTIFICATES
// ----------------------
exports.getCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.find({ user: req.user._id }).populate("course");
    res.json({ certificates });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ----------------------
// GET NOTIFICATIONS
// ----------------------
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user._id });
    res.json({ notifications });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ----------------------
// GET TRAINEE PROFILE
// ----------------------
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ----------------------
// UPDATE TRAINEE PROFILE
// ----------------------
exports.updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { name, email },
      { new: true }
    ).select("-password");

    res.json({ message: "Profile updated", updatedUser });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
