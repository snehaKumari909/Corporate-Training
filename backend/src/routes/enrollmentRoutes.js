const express = require("express");
const router = express.Router();

const {
  enrollCourse,
  getMyEnrollments,
  getPendingEnrollments,
  approveEnrollment,
} = require("../controllers/enrollmentController");

const {
  protect,
  adminOrTrainerOnly,
} = require("../middleware/authMiddleware");

/**
 * ==========================
 * TRAINEE ROUTES
 * ==========================
 */

// Trainee requests enrollment
router.post("/enroll", protect, enrollCourse);

// Trainee views their enrollments
router.get("/my", protect, getMyEnrollments);

/**
 * ==========================
 * TRAINER ROUTES
 * ==========================
 */

// Trainer views pending enrollment requests
router.get(
  "/pending",
  protect,
  adminOrTrainerOnly,
  getPendingEnrollments
);

// Trainer approves enrollment
router.put(
  "/approve/:id",
  protect,
  adminOrTrainerOnly,
  approveEnrollment
);

module.exports = router;
