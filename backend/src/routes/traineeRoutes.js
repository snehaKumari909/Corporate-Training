// src/routes/traineeRoutes.js
const express = require("express");
const router = express.Router();
const traineeController = require("../controllers/traineeController");
const { protect } = require("../middleware/authMiddleware"); // ✅ Import the function
const upload = require("../middleware/uploadMiddleware");

// ----------------------
// TRAINEE ROUTES
// ----------------------

// Courses
router.get("/courses", protect, traineeController.getEnrolledCourses);

// Assignments
router.get("/assignments", protect, traineeController.getAssignments);
router.post(
  "/assignments/upload",
  protect,
  upload.single("file"),
  traineeController.uploadAssignment
);

// Certificates
router.get("/certificates", protect, traineeController.getCertificates);

// Notifications
router.get("/notifications", protect, traineeController.getNotifications);

// Profile
router.get("/profile", protect, traineeController.getProfile);
router.put("/profile", protect, traineeController.updateProfile);

module.exports = router;
