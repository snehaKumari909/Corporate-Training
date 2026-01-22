const Enrollment = require("../models/Enrollment");

/**
 * ==========================
 * TRAINEE → REQUEST ENROLLMENT
 * ==========================
 */
exports.enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;

    const exists = await Enrollment.findOne({
      user: req.user._id,
      course: courseId,
    });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Enrollment already requested",
      });
    }

    const enrollment = await Enrollment.create({
      user: req.user._id,
      course: courseId,
      status: "pending", // 👈 trainer must approve
    });

    res.status(201).json({
      success: true,
      message: "Enrollment request sent",
      enrollment,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * ==========================
 * TRAINEE → VIEW MY ENROLLMENTS
 * ==========================
 */
exports.getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      user: req.user._id,
    }).populate("course");

    res.json({ success: true, enrollments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * ==========================
 * TRAINER → VIEW PENDING REQUESTS
 * ==========================
 */
exports.getPendingEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      status: "pending",
    })
      .populate("user", "name email")
      .populate("course", "title");

    res.json({ success: true, enrollments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * ==========================
 * TRAINER → APPROVE ENROLLMENT
 * ==========================
 */
exports.approveEnrollment = async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: "Enrollment not found",
      });
    }

    enrollment.status = "approved";
    await enrollment.save();

    res.json({
      success: true,
      message: "Enrollment approved successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
