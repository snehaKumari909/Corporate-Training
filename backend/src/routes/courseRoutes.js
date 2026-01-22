const express = require("express");
const router = express.Router();

const { protect, adminOrTrainerOnly } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const courseController = require("../controllers/courseController");

// Create Course
router.post("/create", protect, adminOrTrainerOnly, courseController.createCourse);

// Get all courses
router.get("/", protect, courseController.getAllCourses);

// Get course by ID
router.get("/:id", protect, courseController.getCourseById);

// Delete course
router.delete("/:id", protect, adminOrTrainerOnly, courseController.deleteCourse);

// Upload course content
router.post(
  "/:id/upload",
  protect,
  adminOrTrainerOnly,
  upload.single("file"),
  courseController.uploadContent
);

// Update course
router.patch("/:id", protect, adminOrTrainerOnly, courseController.updateCourse);

module.exports = router;
