const express = require("express");
const router = express.Router();

const {
  createQuiz,
  getQuizById,
  submitQuiz,
  getQuizScores,
  getTrainerQuizzes,
  getTraineeQuizzes,
} = require("../controllers/quizController");

const { protect, adminOrTrainerOnly } = require("../middleware/authMiddleware");

// ==========================
// Trainer creates quiz
// ==========================
router.post("/create", protect, adminOrTrainerOnly, createQuiz);

// ==========================
// Trainee auto-fetch quizzes
// ==========================
router.get("/trainee", protect, getTraineeQuizzes);

// ==========================
// Trainer gets their quizzes
// ==========================
router.get("/trainer", protect, adminOrTrainerOnly, getTrainerQuizzes);

// ==========================
// Trainer views quiz scores
// ==========================
router.get("/scores/:id", protect, adminOrTrainerOnly, getQuizScores);

// ==========================
// Trainee submit quiz  ✅ MOVE THIS UP
// ==========================
router.post("/submit/:id", protect, submitQuiz);

// ==========================
// Get quiz by ID  ⚠️ KEEP LAST ALWAYS
// ==========================
router.get("/:id", protect, getQuizById);

module.exports = router;
