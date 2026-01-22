const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    quizId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quiz",
      required: true,
    },
    traineeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    answers: [Number], // selected option index
    score: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

// ❗ Prevent multiple attempts
submissionSchema.index({ quizId: 1, traineeId: 1 }, { unique: true });

module.exports = mongoose.model("Submission", submissionSchema);
