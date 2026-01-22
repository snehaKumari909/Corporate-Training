const express = require("express");
const router = express.Router();

const {
  getBatchCompletionRate,
  getTopPerformers,
  getPendingAssignments,
  getProgressOverTime,
  getSkillProficiency,
} = require("../controllers/analyticsController");

const { protect, adminOrTrainerOnly } = require("../middleware/authMiddleware");

// Admin / Trainer
router.get(
  "/admin/batch-completion/:batchId",
  protect,
  adminOrTrainerOnly,
  getBatchCompletionRate
);

router.get(
  "/admin/top-performers",
  protect,
  adminOrTrainerOnly,
  getTopPerformers
);

router.get(
  "/admin/pending/:traineeId",
  protect,
  adminOrTrainerOnly,
  getPendingAssignments
);

// Trainee
router.get("/trainee/progress/:traineeId", protect, getProgressOverTime);
router.get("/trainee/skills/:traineeId", protect, getSkillProficiency);

module.exports = router;
