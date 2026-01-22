const Submission = require("../models/Submission");
const Quiz = require("../models/Quiz");
const Enrollment = require("../models/Enrollment"); // course/batch enrollment
const Course = require("../models/Course");
// ================================
// ADMIN / TRAINER ANALYTICS
// ================================

// Batch Completion Rate
exports.getBatchCompletionRate = async (req, res) => {
  try {
    const { batchId } = req.params;

    const totalTrainees = await Enrollment.countDocuments({ batchId });

    const completedTrainees = await Submission.distinct("traineeId", {
      batchId,
    });

    const rate =
      totalTrainees === 0
        ? 0
        : ((completedTrainees.length / totalTrainees) * 100).toFixed(2);

    res.json({ success: true, completionRate: rate });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Top Performers
exports.getTopPerformers = async (req, res) => {
  try {
    const data = await Submission.aggregate([
      {
        $group: {
          _id: "$traineeId",
          avgScore: { $avg: "$score" },
        },
      },
      { $sort: { avgScore: -1 } },
      { $limit: 5 },
    ]);

    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Pending Assignments (quizzes not attempted)
exports.getPendingAssignments = async (req, res) => {
  try {
    const { traineeId } = req.params;

    const attemptedQuizIds = await Submission.find({ traineeId }).distinct(
      "quizId"
    );

    const pendingQuizzes = await Quiz.find({
      _id: { $nin: attemptedQuizIds },
      isPublished: true,
    });

    res.json({ success: true, pendingQuizzes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ================================
// TRAINEE ANALYTICS
// ================================

// Progress Over Time
exports.getProgressOverTime = async (req, res) => {
  try {
    const { traineeId } = req.params;

    const progress = await Submission.find({ traineeId })
      .sort("createdAt")
      .select("score createdAt");

    res.json({ success: true, progress });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Skill Proficiency
exports.getSkillProficiency = async (req, res) => {
  try {
    const { traineeId } = req.params;

    const data = await Submission.aggregate([
      {
        $lookup: {
          from: "quizzes",
          localField: "quizId",
          foreignField: "_id",
          as: "quiz",
        },
      },
      { $unwind: "$quiz" },
      {
        $group: {
          _id: "$quiz.courseId",
          avgScore: { $avg: "$score" },
        },
      },
    ]);

    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Batch completion rate
exports.getBatchCompletionRate = async (req, res) => {
  try {
    const { courseId } = req.params;

    const totalEnrolled = await Course.findById(courseId)
      .select("enrolledStudents");

    const completed = await Submission.distinct("traineeId", {
      courseId,
    });

    const completionRate =
      (completed.length / totalEnrolled.enrolledStudents.length) * 100;

    res.json({
      success: true,
      totalStudents: totalEnrolled.enrolledStudents.length,
      completed: completed.length,
      completionRate: Math.round(completionRate),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};