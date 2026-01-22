const Quiz = require("../models/Quiz");
const Submission = require("../models/Submission");
const Enrollment = require("../models/Enrollment");



// ==========================
// CREATE QUIZ (Trainer)
// ==========================
exports.createQuiz = async (req, res) => {
  try {
const { title, courseId, questions } = req.body;
const trainerId = req.user._id;
    if (!title || !trainerId || !courseId || !questions?.length) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const quiz = await Quiz.create({
      title,
      trainerId,
      courseId,
      questions,
      isPublished: false // draft by default
    });

    res.status(201).json({
      success: true,
      message: "Quiz created as draft",
      quiz
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// ==========================
// PUBLISH QUIZ (Trainer)
// ==========================
exports.publishQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    quiz.isPublished = true;
    await quiz.save();

    res.json({
      success: true,
      message: "Quiz published successfully"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// ==========================
// GET QUIZ BY ID
// ==========================
exports.getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    res.json({ success: true, quiz });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// ==========================
// AUTO-FETCH QUIZZES (Trainee)
// ==========================
exports.getTraineeQuizzes = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      user: req.user._id,
    }).select("course");

    const courseIds = enrollments.map(e => e.course);

    const quizzes = await Quiz.find({
      courseId: { $in: courseIds },
      isPublished: true,
    }).select("title courseId");

    res.json({
      success: true,
      quizzes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================
// SUBMIT QUIZ (Trainee)
// ==========================
exports.submitQuiz = async (req, res) => {
  try {
    const { traineeId, answers } = req.body;
    const quizId = req.params.id;

    // check quiz exists
    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    // prevent multiple attempts
    const existingSubmission = await Submission.findOne({
      quizId,
      traineeId,
    });

    if (existingSubmission) {
      return res
        .status(400)
        .json({ message: "Quiz already attempted" });
    }

    // auto-evaluate
    let score = 0;
    quiz.questions.forEach((q, index) => {
      if (answers[index] === q.correctAnswer) score++;
    });

    // save submission
    const submission = await Submission.create({
      quizId,
      traineeId,
      answers,
      score,
    });

    res.status(201).json({
      success: true,
      score,
      submission,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ==========================
// GET QUIZ SCORES (Trainer)
// ==========================
exports.getQuizScores = async (req, res) => {
  try {
    const submissions = await Submission.find({
      quizId: req.params.id
    }).populate("traineeId", "name email");

    res.json({
      success: true,
      submissions
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==========================
// GET QUIZZES CREATED BY TRAINER
// ==========================
exports.getTrainerQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find({
      trainerId: req.user._id
    }).select("title courseId isPublished createdAt");

    res.json({
      success: true,
      quizzes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
