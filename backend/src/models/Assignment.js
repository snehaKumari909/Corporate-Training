const express = require("express");
const multer = require("multer");
const Assignment = require("../models/Assignment");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const newAssignment = new Assignment({
      title: "Assignment",
      description: "Student submission",
      file: req.file.filename,
      submittedAt: new Date(),
    });

    await newAssignment.save();

    res.json({ message: "Uploaded successfully", file: req.file.filename });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
